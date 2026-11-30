import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Eye,
  Layers,
  MapPin,
  Orbit,
  Radio,
  Square,
  UnfoldVertical,
  Wifi,
} from "lucide-react";
import { probeRfAtPoint } from "../services/rfPropagationEngine.js";
import { ENTERPRISE_AP_CATALOG } from "../services/sampleFloorPlans.js";
import RfCursorTooltip from "./RfCursorTooltip.jsx";

/**
 * Interactive 3D Extruded Floor Plan & Wi-Fi RF Coverage Viewer (Three.js)
 * - Supports Orbit (Bird's Eye) mode AND First-Person Walk-Through ("Inside Room 360°") mode
 * - In Walk-Through mode: drag to look 360°, WASD/Arrows or click floor to walk, room quick-jump pills,
 *   and live "Standing Here" Wi-Fi Signal HUD
 * - Raycasts cursor against the 3D floor to show a live RF Signal Probe Tooltip in Orbit mode
 * - Supports clicking any 3D wall to select & re-assign its Custom Wall Spec
 */
export default function FloorPlan3DViewer({
  floors = [],
  activeFloorIndex = 0,
  otherFloors = [],
  slabAttenuationDb = 20,
  walls,
  wallSpecs,
  accessPoints,
  apCatalog = ENTERPRISE_AP_CATALOG,
  rfBand = "5GHz",
  rooms = [],
  floorPlanDataUrl,
  heatmapDataUrl,
  showHeatmap,
  widthMeters = 28,
  heightMeters = 18,
  selectedWallId,
  onSelectWall,
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const wallMeshesRef = useRef([]);
  const floorMeshRef = useRef(null);
  const probeRingRef = useRef(null);
  const probeRaysGroupRef = useRef(null);
  const ceilingMeshRef = useRef(null);

  const [cameraMode, setCameraMode] = useState("orbit"); // "orbit" | "walk"
  const cameraModeRef = useRef(cameraMode);
  cameraModeRef.current = cameraMode;

  const [storyViewMode, setStoryViewMode] = useState("stacked"); // "stacked" | "exploded" | "active"
  const storyViewModeRef = useRef(storyViewMode);
  storyViewModeRef.current = storyViewMode;

  const storyStepM = storyViewMode === "exploded" ? 6.8 : 3.4;
  const activeFloorBaseY =
    storyViewMode === "active" ? 0 : activeFloorIndex * storyStepM;

  const [cursorProbe, setCursorProbe] = useState(null);
  const [standingProbe, setStandingProbe] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Keep latest props in refs for raycasting & animation loop
  const latestPropsRef = useRef({
    walls,
    wallSpecs,
    accessPoints,
    otherFloors,
    activeFloorIndex,
    activeFloorBaseY,
    slabAttenuationDb,
    apCatalog,
    rfBand,
    widthMeters,
    heightMeters,
    onSelectWall,
  });
    const storyStep = storyViewModeRef.current === "exploded" ? 6.8 : 3.4;
    latestPropsRef.current = {
      walls,
      wallSpecs,
      accessPoints,
      otherFloors,
      activeFloorIndex,
      activeFloorBaseY,
      storyStepM: storyStep,
      storyViewMode,
      slabAttenuationDb,
      apCatalog,
      rfBand,
      widthMeters,
      heightMeters,
      onSelectWall,
    };

  // Camera state for both Orbit and First-Person Walk-Through modes
  const cameraStateRef = useRef({
    // Orbit parameters
    theta: 0.45,
    phi: 0.85,
    radius: 26,
    target: new THREE.Vector3(0, 0, 0),
    // First-person parameters (human eye height = 1.65m)
    fpPos: new THREE.Vector3(-4.5, 1.65, -3.5),
    fpTargetPos: null, // For smooth click-to-walk / room-jump glide
    fpYaw: -0.75, // radians, 0 looks toward -Z
    fpPitch: -0.05, // radians, clamped [-1.25, 1.25]
    // Pointer & keyboard state
    isDragging: false,
    isPanning: false,
    lastX: 0,
    lastY: 0,
    pointerDownPos: { x: 0, y: 0 },
    keys: new Set(),
    lastStandingProbeTime: 0,
  });

  // Helper to update camera transform for current mode
  const applyCameraTransform = () => {
    const camera = cameraRef.current;
    if (!camera) return;
    const st = cameraStateRef.current;

    if (cameraModeRef.current === "walk") {
      if (camera.fov !== 68) {
        camera.fov = 68;
        camera.updateProjectionMatrix();
      }
      camera.position.copy(st.fpPos);
      const lookDir = new THREE.Vector3(
        -Math.sin(st.fpYaw) * Math.cos(st.fpPitch),
        Math.sin(st.fpPitch),
        -Math.cos(st.fpYaw) * Math.cos(st.fpPitch)
      );
      camera.lookAt(
        st.fpPos.x + lookDir.x,
        st.fpPos.y + lookDir.y,
        st.fpPos.z + lookDir.z
      );
    } else {
      if (camera.fov !== 45) {
        camera.fov = 45;
        camera.updateProjectionMatrix();
      }
      const x =
        st.target.x + st.radius * Math.sin(st.phi) * Math.sin(st.theta);
      const y = st.target.y + st.radius * Math.cos(st.phi);
      const z =
        st.target.z + st.radius * Math.sin(st.phi) * Math.cos(st.theta);
      camera.position.set(x, Math.max(2, y), z);
      camera.lookAt(st.target);
    }
  };

  // Compute live RF signal at the person's standing position in Walk-Through mode
  const refreshStandingSignal = () => {
    if (cameraModeRef.current !== "walk") return;
    const st = cameraStateRef.current;
    const p = latestPropsRef.current;
    const normX = Math.max(
      0,
      Math.min(1000, (st.fpPos.x / p.widthMeters) * 1000 + 500)
    );
    const normY = Math.max(
      0,
      Math.min(1000, (st.fpPos.z / p.heightMeters) * 1000 + 500)
    );
    const probe = probeRfAtPoint({
      normX,
      normY,
      walls: p.walls,
      wallSpecs: p.wallSpecs,
      accessPoints: p.accessPoints,
      otherFloors: p.otherFloors,
      currentFloorIndex: p.activeFloorIndex,
      currentElevationM: p.activeFloorIndex * 3.4,
      slabAttenuationDb: p.slabAttenuationDb,
      apCatalog: p.apCatalog,
      band: p.rfBand,
      widthMeters: p.widthMeters,
      heightMeters: p.heightMeters,
    });
    setStandingProbe(probe);
  };

  // Teleport smoothly to a room in Walk-Through mode
  const jumpToRoom = (room) => {
    const p = latestPropsRef.current;
    const wx = ((room.x - 500) / 1000) * p.widthMeters;
    const wz = ((room.y - 500) / 1000) * p.heightMeters;
    cameraStateRef.current.fpTargetPos = new THREE.Vector3(
      wx,
      p.activeFloorBaseY + 1.65,
      wz
    );
    // Point gaze toward center of building from that room
    cameraStateRef.current.fpYaw = Math.atan2(wx, wz);
    cameraStateRef.current.fpPitch = -0.04;
  };

  // Keep orbit target & walk-through eye height synced when switching floors or story view mode
  useEffect(() => {
    const st = cameraStateRef.current;
    st.target.y = activeFloorBaseY;
    st.fpPos.y = activeFloorBaseY + 1.65;
    if (st.fpTargetPos) st.fpTargetPos.y = activeFloorBaseY + 1.65;
    applyCameraTransform();
    if (cameraMode === "walk") {
      refreshStandingSignal();
    }
  }, [activeFloorBaseY, activeFloorIndex, storyViewMode]);

  // Switch between Orbit and First-Person Walk-Through
  useEffect(() => {
    if (ceilingMeshRef.current) {
      ceilingMeshRef.current.visible = cameraMode === "walk";
    }
    if (cameraMode === "walk") {
      setCursorProbe(null);
      if (probeRingRef.current) probeRingRef.current.visible = false;
      if (probeRaysGroupRef.current) {
        while (probeRaysGroupRef.current.children.length > 0) {
          const child = probeRaysGroupRef.current.children[0];
          probeRaysGroupRef.current.remove(child);
          if (child.geometry) child.geometry.dispose();
          if (child.material) child.material.dispose();
        }
      }
      const p = latestPropsRef.current;
      const firstRoom =
        rooms.find((r) => r.roomType !== "core") || rooms[0];
      if (firstRoom && !cameraStateRef.current.hasEnteredWalk) {
        const wx = ((firstRoom.x - 500) / 1000) * p.widthMeters;
        const wz = ((firstRoom.y - 500) / 1000) * p.heightMeters;
        cameraStateRef.current.fpPos.set(wx, p.activeFloorBaseY + 1.65, wz);
        cameraStateRef.current.fpYaw = Math.atan2(wx, wz);
        cameraStateRef.current.fpPitch = -0.04;
        cameraStateRef.current.hasEnteredWalk = true;
      } else {
        cameraStateRef.current.fpPos.y = p.activeFloorBaseY + 1.65;
      }
      applyCameraTransform();
      refreshStandingSignal();
    } else {
      cameraStateRef.current.fpTargetPos = null;
      setStandingProbe(null);
      applyCameraTransform();
    }
  }, [cameraMode]);

  // Refresh standing signal HUD whenever walls/APs/band change while in Walk-Through mode
  useEffect(() => {
    if (cameraMode === "walk") {
      refreshStandingSignal();
    }
  }, [walls, wallSpecs, accessPoints, rfBand, widthMeters, heightMeters, cameraMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b101b");
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      200
    );
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.88);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.75);
    dirLight.position.set(16, 28, 18);
    dirLight.castShadow = false;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    fillLight.position.set(-18, 15, -14);
    scene.add(fillLight);

    const gridHelper = new THREE.GridHelper(60, 60, 0x1e293b, 0x1e293b);
    gridHelper.position.y = -0.04;
    scene.add(gridHelper);

    // 3D Cursor Probe Ring on Floor
    const probeRingGeo = new THREE.RingGeometry(0.25, 0.42, 32);
    probeRingGeo.rotateX(-Math.PI / 2);
    const probeRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
    });
    const probeRing = new THREE.Mesh(probeRingGeo, probeRingMat);
    probeRing.position.y = 0.08;
    probeRing.visible = false;
    scene.add(probeRing);
    probeRingRef.current = probeRing;

    // 3D Live Signal Connection Lines Group
    const probeRaysGroup = new THREE.Group();
    probeRaysGroup.name = "probeRaysGroup";
    scene.add(probeRaysGroup);
    probeRaysGroupRef.current = probeRaysGroup;

    const clearProbeRays = () => {
      if (!probeRaysGroupRef.current) return;
      while (probeRaysGroupRef.current.children.length > 0) {
        const child = probeRaysGroupRef.current.children[0];
        probeRaysGroupRef.current.remove(child);
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      }
    };

    const contentGroup = new THREE.Group();
    contentGroup.name = "floorPlanContent";
    scene.add(contentGroup);

    applyCameraTransform();

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerDown = (e) => {
      const st = cameraStateRef.current;
      st.isDragging = true;
      st.isPanning = e.button === 2 || e.shiftKey;
      st.lastX = e.clientX;
      st.lastY = e.clientY;
      st.pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const st = cameraStateRef.current;
      const rect = renderer.domElement.getBoundingClientRect();
      const insideCanvas =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (st.isDragging) {
        setCursorProbe(null);
        if (probeRingRef.current) probeRingRef.current.visible = false;
        clearProbeRays();
        const dx = e.clientX - st.lastX;
        const dy = e.clientY - st.lastY;
        st.lastX = e.clientX;
        st.lastY = e.clientY;

        if (cameraModeRef.current === "walk") {
          // 360° first-person look around
          st.fpYaw += dx * 0.0045;
          st.fpPitch = Math.max(-1.25, Math.min(1.25, st.fpPitch + dy * 0.0045));
        } else if (st.isPanning) {
          const panSpeed = st.radius * 0.0015;
          st.target.x -= dx * Math.cos(st.theta) * panSpeed;
          st.target.z += dx * Math.sin(st.theta) * panSpeed;
          st.target.z -= dy * Math.cos(st.theta) * panSpeed;
          st.target.x -= dy * Math.sin(st.theta) * panSpeed;
        } else {
          st.theta -= dx * 0.007;
          st.phi = Math.max(0.18, Math.min(1.42, st.phi - dy * 0.007));
        }
        applyCameraTransform();
        return;
      }

      // In Orbit mode, raycast floor to show floating cursor RF probe tooltip
      if (cameraModeRef.current === "orbit" && insideCanvas && floorMeshRef.current) {
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObject(floorMeshRef.current, false);
        if (hits.length > 0) {
          const pt = hits[0].point;
          const p = latestPropsRef.current;
          const normX = Math.max(
            0,
            Math.min(1000, (pt.x / p.widthMeters) * 1000 + 500)
          );
          const normY = Math.max(
            0,
            Math.min(1000, (pt.z / p.heightMeters) * 1000 + 500)
          );

          const probe = probeRfAtPoint({
            normX,
            normY,
            walls: p.walls,
            wallSpecs: p.wallSpecs,
            accessPoints: p.accessPoints,
            otherFloors: p.otherFloors,
            currentFloorIndex: p.activeFloorIndex,
            currentElevationM: p.activeFloorIndex * 3.4,
            slabAttenuationDb: p.slabAttenuationDb,
            apCatalog: p.apCatalog,
            band: p.rfBand,
            widthMeters: p.widthMeters,
            heightMeters: p.heightMeters,
          });

          if (probe) {
            if (probeRingRef.current) {
              probeRingRef.current.position.set(
                pt.x,
                p.activeFloorBaseY + 0.07,
                pt.z
              );
              probeRingRef.current.material.color.set(probe.qualityColor);
              probeRingRef.current.visible = true;
            }
            clearProbeRays();
            if (probeRaysGroupRef.current && probe.servingCount > 0) {
              const targetVec = new THREE.Vector3(
                pt.x,
                p.activeFloorBaseY + 0.08,
                pt.z
              );
              (probe.servingLinks || []).forEach((link, linkIdx) => {
                if (
                  p.storyViewMode === "active" &&
                  link.fromOtherFloor
                ) {
                  return;
                }
                const apWorldX = ((link.ap.x - 500) / 1000) * p.widthMeters;
                const apWorldZ = ((link.ap.y - 500) / 1000) * p.heightMeters;
                const floorBaseY =
                  p.storyViewMode === "active"
                    ? 0
                    : link.floorIndex * (p.storyStepM || 3.4);
                const apWorldY = floorBaseY + 2.75;
                const lineGeo = new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(apWorldX, apWorldY, apWorldZ),
                  targetVec,
                ]);
                const isPrimary = linkIdx === 0;
                const lineMat = new THREE.LineBasicMaterial({
                  color: isPrimary
                    ? new THREE.Color(probe.qualityColor)
                    : new THREE.Color(0x38bdf8),
                  transparent: true,
                  opacity: isPrimary ? 0.95 : 0.45,
                });
                const lineObj = new THREE.Line(lineGeo, lineMat);
                probeRaysGroupRef.current.add(lineObj);
              });
            }
            setCursorProbe({
              probe,
              screenX: e.clientX,
              screenY: e.clientY,
            });
            return;
          }
        }
      }

      if (probeRingRef.current) probeRingRef.current.visible = false;
      clearProbeRays();
      setCursorProbe(null);
    };

    const onPointerUp = (e) => {
      const st = cameraStateRef.current;
      st.isDragging = false;
      const moveDist = Math.hypot(
        e.clientX - st.pointerDownPos.x,
        e.clientY - st.pointerDownPos.y
      );
      if (moveDist < 5 && e.button === 0) {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);

        // In Walk-Through mode: click floor to smoothly walk/glide to that spot!
        if (cameraModeRef.current === "walk" && floorMeshRef.current) {
          const floorHits = raycaster.intersectObject(floorMeshRef.current, false);
          if (floorHits.length > 0) {
            const pt = floorHits[0].point;
            st.fpTargetPos = new THREE.Vector3(
              pt.x,
              latestPropsRef.current.activeFloorBaseY + 1.65,
              pt.z
            );
            return;
          }
        }

        const hits = raycaster.intersectObjects(wallMeshesRef.current, false);
        if (hits.length > 0 && hits[0].object.userData?.wallId) {
          latestPropsRef.current.onSelectWall?.(hits[0].object.userData.wallId);
        }
      }
    };

    const onPointerLeave = () => {
      if (probeRingRef.current) probeRingRef.current.visible = false;
      clearProbeRays();
      setCursorProbe(null);
    };

    const onWheel = (e) => {
      e.preventDefault();
      const st = cameraStateRef.current;
      if (cameraModeRef.current === "walk") {
        // Scroll forward/backward along horizontal gaze direction
        const step = e.deltaY > 0 ? -0.9 : 0.9;
        st.fpTargetPos = null;
        const p = latestPropsRef.current;
        const halfW = p.widthMeters / 2 - 0.5;
        const halfH = p.heightMeters / 2 - 0.5;
        st.fpPos.x = Math.max(
          -halfW,
          Math.min(halfW, st.fpPos.x - Math.sin(st.fpYaw) * step)
        );
        st.fpPos.z = Math.max(
          -halfH,
          Math.min(halfH, st.fpPos.z - Math.cos(st.fpYaw) * step)
        );
        applyCameraTransform();
        refreshStandingSignal();
      } else {
        st.radius = Math.max(8, Math.min(65, st.radius + e.deltaY * 0.02));
        applyCameraTransform();
      }
    };

    const onKeyDown = (e) => {
      if (cameraModeRef.current !== "walk") return;
      if (
        e.target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (
        ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(
          key
        )
      ) {
        cameraStateRef.current.keys.add(key);
        cameraStateRef.current.fpTargetPos = null;
      }
    };

    const onKeyUp = (e) => {
      cameraStateRef.current.keys.delete(e.key.toLowerCase());
    };

    const onContextMenu = (e) => e.preventDefault();

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    domEl.addEventListener("wheel", onWheel, { passive: false });
    domEl.addEventListener("contextmenu", onContextMenu);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => handleResize())
        : null;
    if (resizeObserver) resizeObserver.observe(container);

    let animId;
    let lastTime = performance.now();
    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (cameraModeRef.current === "walk") {
        const st = cameraStateRef.current;
        const p = latestPropsRef.current;
        const halfW = p.widthMeters / 2 - 0.5;
        const halfH = p.heightMeters / 2 - 0.5;
        let moved = false;

        // Keyboard WASD / Arrow movement
        const speed = 4.2 * dt;
        const fwdX = -Math.sin(st.fpYaw);
        const fwdZ = -Math.cos(st.fpYaw);
        const rightX = Math.cos(st.fpYaw);
        const rightZ = -Math.sin(st.fpYaw);

        if (st.keys.has("w") || st.keys.has("arrowup")) {
          st.fpPos.x += fwdX * speed;
          st.fpPos.z += fwdZ * speed;
          moved = true;
        }
        if (st.keys.has("s") || st.keys.has("arrowdown")) {
          st.fpPos.x -= fwdX * speed;
          st.fpPos.z -= fwdZ * speed;
          moved = true;
        }
        if (st.keys.has("d") || st.keys.has("arrowright")) {
          st.fpPos.x += rightX * speed;
          st.fpPos.z += rightZ * speed;
          moved = true;
        }
        if (st.keys.has("a") || st.keys.has("arrowleft")) {
          st.fpPos.x -= rightX * speed;
          st.fpPos.z -= rightZ * speed;
          moved = true;
        }

        // Smooth click-to-walk / room-teleport glide
        if (st.fpTargetPos) {
          const dist = st.fpPos.distanceTo(st.fpTargetPos);
          if (dist < 0.08) {
            st.fpPos.copy(st.fpTargetPos);
            st.fpTargetPos = null;
          } else {
            st.fpPos.lerp(st.fpTargetPos, Math.min(1, dt * 6));
          }
          moved = true;
        }

        if (moved) {
          st.fpPos.x = Math.max(-halfW, Math.min(halfW, st.fpPos.x));
          st.fpPos.z = Math.max(-halfH, Math.min(halfH, st.fpPos.z));
          applyCameraTransform();
          if (now - st.lastStandingProbeTime > 80) {
            st.lastStandingProbeTime = now;
            refreshStandingSignal();
          }
        }
      }

      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      domEl.removeEventListener("wheel", onWheel);
      domEl.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("resize", handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      renderer.dispose();
    };
  }, []);

  // Rebuild 3D geometry whenever floors, walls, specs, APs, heatmap, or story view mode change
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const contentGroup = scene.getObjectByName("floorPlanContent");
    if (!contentGroup) return;

    while (contentGroup.children.length > 0) {
      const child = contentGroup.children[0];
      contentGroup.remove(child);
    }
    wallMeshesRef.current = [];
    floorMeshRef.current = null;
    ceilingMeshRef.current = null;

    const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));
    const textureLoader = new THREE.TextureLoader();

    const floorsList =
      floors && floors.length > 0
        ? floors
        : [
            {
              id: "floor_0",
              name: "Floor 1",
              walls,
              accessPoints,
              rooms,
              floorPlanDataUrl,
              heatmapDataUrl,
              widthMeters,
              heightMeters,
            },
          ];

    floorsList.forEach((f, idx) => {
      const isActiveFloor = idx === activeFloorIndex;
      if (storyViewMode === "active" && !isActiveFloor) return;

      const fW = f.widthMeters || widthMeters;
      const fH = f.heightMeters || heightMeters;
      const fWalls = isActiveFloor ? walls : f.walls || [];
      const fAps = isActiveFloor ? accessPoints : f.accessPoints || [];
      const fPlanUrl = isActiveFloor ? floorPlanDataUrl : f.floorPlanDataUrl;
      const fHeatUrl = isActiveFloor ? heatmapDataUrl : f.heatmapDataUrl;
      const yOffset = storyViewMode === "active" ? 0 : idx * storyStepM;

      const floorGroup = new THREE.Group();
      floorGroup.position.y = yOffset;
      contentGroup.add(floorGroup);

      // 0. Architectural Floor Slab Edge (gives multi-story floors realistic slab thickness)
      if (floorsList.length > 1) {
        const slabGeo = new THREE.BoxGeometry(fW + 0.2, 0.14, fH + 0.2);
        const slabMat = new THREE.MeshStandardMaterial({
          color: isActiveFloor ? 0x334155 : 0x1e293b,
          roughness: 0.8,
          transparent: !isActiveFloor && storyViewMode === "stacked",
          opacity: !isActiveFloor && storyViewMode === "stacked" ? 0.55 : 0.95,
        });
        const slabMesh = new THREE.Mesh(slabGeo, slabMat);
        slabMesh.position.y = -0.08;
        floorGroup.add(slabMesh);
      }

      // 1. Base Floor Plane (2D Floor Plan Image)
      const floorGeo = new THREE.PlaneGeometry(fW, fH);
      floorGeo.rotateX(-Math.PI / 2);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.85,
        metalness: 0.05,
        transparent: !isActiveFloor && storyViewMode === "stacked",
        opacity: !isActiveFloor && storyViewMode === "stacked" ? 0.72 : 1.0,
      });
      if (fPlanUrl) {
        textureLoader.load(fPlanUrl, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          floorMat.map = tex;
          floorMat.needsUpdate = true;
        });
      }
      const floorMesh = new THREE.Mesh(floorGeo, floorMat);
      floorMesh.receiveShadow = false;
      floorGroup.add(floorMesh);
      if (isActiveFloor) {
        floorMeshRef.current = floorMesh;
      }

      // 1b. Subtle Indoor Ceiling Plane (only on active floor in First-Person Walk-Through mode)
      if (isActiveFloor) {
        const ceilGeo = new THREE.PlaneGeometry(fW, fH);
        ceilGeo.rotateX(Math.PI / 2);
        const ceilMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.9,
          transparent: true,
          opacity: 0.55,
          side: THREE.FrontSide,
        });
        const ceilMesh = new THREE.Mesh(ceilGeo, ceilMat);
        ceilMesh.position.y = 3.22;
        ceilMesh.visible = cameraModeRef.current === "walk";
        floorGroup.add(ceilMesh);
        ceilingMeshRef.current = ceilMesh;
      }

      // 2. Elevated RF Heatmap Plane (just above floor)
      if (showHeatmap && fHeatUrl) {
        const heatGeo = new THREE.PlaneGeometry(fW, fH);
        heatGeo.rotateX(-Math.PI / 2);
        const heatMat = new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: isActiveFloor ? 0.82 : 0.65,
          depthWrite: false,
        });
        textureLoader.load(fHeatUrl, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          heatMat.map = tex;
          heatMat.needsUpdate = true;
        });
        const heatMesh = new THREE.Mesh(heatGeo, heatMat);
        heatMesh.position.y = 0.03;
        floorGroup.add(heatMesh);
      }

      const toWorldX = (nx) => ((nx - 500) / 1000) * fW;
      const toWorldZ = (ny) => ((ny - 500) / 1000) * fH;

      // 3. Extrude 3D Walls with Custom Wall Specs
      fWalls.forEach((w) => {
        const spec = specMap.get(w.specId) || wallSpecs[0];
        const thickness = spec?.thicknessM || 0.15;
        const height = spec?.heightM || 3.0;
        const isSelected = isActiveFloor && w.id === selectedWallId;
        const isLowConf = isActiveFloor && (w.confidence ?? 1) < 0.75;

        const x1 = toWorldX(w.x1);
        const z1 = toWorldZ(w.y1);
        const x2 = toWorldX(w.x2);
        const z2 = toWorldZ(w.y2);

        const length = Math.hypot(x2 - x1, z2 - z1);
        if (length < 0.05) return;

        const angle = Math.atan2(z2 - z1, x2 - x1);
        const midX = (x1 + x2) / 2;
        const midZ = (z1 + z2) / 2;

        const baseColor = isSelected
          ? "#facc15"
          : isLowConf
          ? "#f97316"
          : spec?.color || "#64748b";

        const rawOpacity = isSelected ? 0.98 : spec?.opacity3D ?? 0.92;
        const opacity =
          !isActiveFloor && storyViewMode === "stacked"
            ? rawOpacity * 0.45
            : rawOpacity;

        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(baseColor),
          roughness: opacity < 0.6 ? 0.15 : 0.55,
          metalness: opacity < 0.6 ? 0.2 : 0.1,
          transparent: opacity < 0.99,
          opacity,
        });

        const addWallPart = (
          partLength,
          partHeight,
          centerOffsetAlongWall,
          centerY
        ) => {
          if (partLength <= 0.05) return;
          const geo = new THREE.BoxGeometry(partLength, partHeight, thickness);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.castShadow = false;
          mesh.receiveShadow = false;

          const offsetX = Math.cos(angle) * centerOffsetAlongWall;
          const offsetZ = Math.sin(angle) * centerOffsetAlongWall;

          mesh.position.set(midX + offsetX, centerY, midZ + offsetZ);
          mesh.rotation.y = -angle;
          mesh.userData = { wallId: w.id, floorIndex: idx };

          const edgesGeo = new THREE.EdgesGeometry(geo);
          const edgesMat = new THREE.LineBasicMaterial({
            color: isSelected ? 0xfef08a : 0x0f172a,
            transparent: true,
            opacity: isSelected ? 1.0 : isActiveFloor ? 0.45 : 0.2,
          });
          const wireframe = new THREE.LineSegments(edgesGeo, edgesMat);
          mesh.add(wireframe);

          floorGroup.add(mesh);
          if (isActiveFloor) {
            wallMeshesRef.current.push(mesh);
          }
        };

        const doorWidth = 1.05;
        const doorHeight = Math.min(2.15, height * 0.72);
        const winWidth = 1.35;
        const winSillY = 0.95;
        const winTopY = Math.min(2.2, height * 0.75);

        if (w.hasDoor && length > doorWidth + 0.4) {
          const dPos = Math.max(0.2, Math.min(0.8, w.doorPos ?? 0.5));
          const doorCenter = (dPos - 0.5) * length;
          const leftLen = Math.max(0.1, length * dPos - doorWidth / 2);
          const rightLen = Math.max(0.1, length * (1 - dPos) - doorWidth / 2);
          addWallPart(leftLen, height, -length / 2 + leftLen / 2, height / 2);
          addWallPart(rightLen, height, length / 2 - rightLen / 2, height / 2);
          const lintelHeight = height - doorHeight;
          if (lintelHeight > 0.1) {
            addWallPart(
              doorWidth,
              lintelHeight,
              doorCenter,
              doorHeight + lintelHeight / 2
            );
          }
        } else if (w.hasWindow && length > winWidth + 0.4) {
          const wPos = Math.max(0.2, Math.min(0.8, w.windowPos ?? 0.5));
          const winCenter = (wPos - 0.5) * length;
          const leftLen = Math.max(0.1, length * wPos - winWidth / 2);
          const rightLen = Math.max(0.1, length * (1 - wPos) - winWidth / 2);
          // Left & right piers
          addWallPart(leftLen, height, -length / 2 + leftLen / 2, height / 2);
          addWallPart(rightLen, height, length / 2 - rightLen / 2, height / 2);
          // Bottom sill wall
          addWallPart(winWidth, winSillY, winCenter, winSillY / 2);
          // Top header wall
          const topH = height - winTopY;
          if (topH > 0.1) {
            addWallPart(winWidth, topH, winCenter, winTopY + topH / 2);
          }
          // Translucent glass window pane inside cutout
          const paneH = Math.max(0.2, winTopY - winSillY);
          const paneGeo = new THREE.BoxGeometry(winWidth, paneH, Math.min(0.05, thickness));
          const paneMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.36,
            roughness: 0.1,
            metalness: 0.25,
          });
          const paneMesh = new THREE.Mesh(paneGeo, paneMat);
          paneMesh.position.set(
            midX + Math.cos(angle) * winCenter,
            winSillY + paneH / 2,
            midZ + Math.sin(angle) * winCenter
          );
          paneMesh.rotation.y = -angle;
          floorGroup.add(paneMesh);
        } else {
          addWallPart(length, height, 0, height / 2);
        }
      });

      // 4. Render 3D Wi-Fi Access Points
      fAps.forEach((ap) => {
        const wx = toWorldX(ap.x);
        const wz = toWorldZ(ap.y);
        const mountY = 2.75;

        const apGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.14, 24);
        const apMat = new THREE.MeshStandardMaterial({
          color: isActiveFloor ? 0x10b981 : 0x38bdf8,
          emissive: isActiveFloor ? 0x059669 : 0x0284c7,
          emissiveIntensity: 0.7,
          roughness: 0.2,
        });
        const apMesh = new THREE.Mesh(apGeo, apMat);
        apMesh.position.set(wx, mountY, wz);
        floorGroup.add(apMesh);

        const beamGeo = new THREE.CylinderGeometry(0.03, 0.03, mountY, 8);
        const beamMat = new THREE.MeshBasicMaterial({
          color: isActiveFloor ? 0x34d399 : 0x38bdf8,
          transparent: true,
          opacity: isActiveFloor ? 0.5 : 0.25,
        });
        const beamMesh = new THREE.Mesh(beamGeo, beamMat);
        beamMesh.position.set(wx, mountY / 2, wz);
        floorGroup.add(beamMesh);

        const ringGeo = new THREE.RingGeometry(0.45, 0.62, 32);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: isActiveFloor ? 0x10b981 : 0x38bdf8,
          side: THREE.DoubleSide,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.set(wx, 0.06, wz);
        floorGroup.add(ringMesh);
      });
    });
  }, [
    floors,
    activeFloorIndex,
    storyViewMode,
    storyStepM,
    walls,
    wallSpecs,
    accessPoints,
    rooms,
    floorPlanDataUrl,
    heatmapDataUrl,
    showHeatmap,
    widthMeters,
    heightMeters,
    selectedWallId,
  ]);

  const storyOptions = [
    { id: "stacked", label: `Stacked (${floors?.length || 1}F)`, Icon: Layers },
    { id: "exploded", label: "Exploded", Icon: UnfoldVertical },
    { id: "active", label: `Floor ${activeFloorIndex + 1} Only`, Icon: Square },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0b101b" }}>
      <div
        ref={mountRef}
        style={{
          width: "100%",
          height: "100%",
          cursor: cameraMode === "walk" ? "grab" : "crosshair",
        }}
      />

      {/* Top-Right 3D Camera Mode & Multi-Story View Switcher */}
      <div
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 6,
        }}
      >
        {/* Camera Mode Segmented Pill */}
        <div style={glassPillStyle}>
          <button
            onClick={() => setCameraMode("orbit")}
            onMouseEnter={() => setHoveredBtn("cam-orbit")}
            onMouseLeave={() => setHoveredBtn(null)}
            style={getModeBtnStyle({
              isActive: cameraMode === "orbit",
              isHovered: hoveredBtn === "cam-orbit",
              activeBg: "#0284c7",
            })}
            title="Bird's-Eye Orbit Overview"
          >
            <Orbit size={13} strokeWidth={2.1} />
            <span>Orbit</span>
          </button>
          <button
            onClick={() => setCameraMode("walk")}
            onMouseEnter={() => setHoveredBtn("cam-walk")}
            onMouseLeave={() => setHoveredBtn(null)}
            style={getModeBtnStyle({
              isActive: cameraMode === "walk",
              isHovered: hoveredBtn === "cam-walk",
              activeBg: "#059669",
            })}
            title="First-Person 360° Walk-Through"
          >
            <Eye size={13} strokeWidth={2.1} />
            <span>Inside Room 360°</span>
          </button>
        </div>

        {/* Multi-Story Stack Mode Switcher (shown when building has 2+ floors) */}
        {floors && floors.length > 1 && (
          <div style={glassPillStyle}>
            {storyOptions.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setStoryViewMode(id)}
                onMouseEnter={() => setHoveredBtn(`story-${id}`)}
                onMouseLeave={() => setHoveredBtn(null)}
                style={getModeBtnStyle({
                  isActive: storyViewMode === id,
                  isHovered: hoveredBtn === `story-${id}`,
                  activeBg: "#6366f1",
                  compact: true,
                })}
              >
                <Icon size={12} strokeWidth={2.1} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Top-Left Room Quick-Teleport Pills in Walk-Through Mode */}
      {cameraMode === "walk" && rooms && rooms.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            right: 268,
            zIndex: 20,
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            pointerEvents: "auto",
          }}
        >
          {rooms.map((r, i) => {
            const isRoomHovered = hoveredBtn === `room-${i}`;
            return (
              <button
                key={i}
                onClick={() => jumpToRoom(r)}
                onMouseEnter={() => setHoveredBtn(`room-${i}`)}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: isRoomHovered
                    ? "rgba(30, 41, 59, 0.94)"
                    : "rgba(15, 23, 42, 0.88)",
                  backdropFilter: "blur(10px)",
                  border: isRoomHovered
                    ? "1px solid rgba(56, 189, 248, 0.45)"
                    : "1px solid rgba(148, 163, 184, 0.2)",
                  color: isRoomHovered ? "#f8fafc" : "#e2e8f0",
                  padding: "4px 9px",
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.28)",
                  transition: "background 120ms ease, border-color 120ms ease",
                }}
                title={`Teleport inside ${r.name}`}
              >
                <MapPin size={11.5} strokeWidth={2.2} color="#38bdf8" />
                <span>{r.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Live "Standing Here" Wi-Fi Signal HUD in Walk-Through Mode */}
      {cameraMode === "walk" && standingProbe && (
        <div
          style={{
            position: "absolute",
            bottom: 44,
            right: 12,
            zIndex: 20,
            background: "rgba(15, 23, 42, 0.92)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            borderTop: `2.5px solid ${standingProbe.qualityColor}`,
            borderRadius: 10,
            padding: "9px 12px",
            color: "#f8fafc",
            fontSize: 11,
            fontVariantNumeric: "tabular-nums",
            minWidth: 224,
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.45)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontSize: 9.5,
              color: "#94a3b8",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            <Radio size={11} strokeWidth={2.2} />
            <span>Live Standing Signal</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              marginTop: 4,
            }}
          >
            <strong
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: standingProbe.qualityColor,
                letterSpacing: "-0.02em",
              }}
            >
              {standingProbe.rssiDbm} dBm
            </strong>
            <span
              style={{
                background: standingProbe.qualityColor,
                color: "#0b101b",
                padding: "2px 8px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 10,
                letterSpacing: "0.02em",
              }}
            >
              {standingProbe.qualityLabel}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginTop: 6,
              paddingTop: 6,
              borderTop: "1px solid rgba(148, 163, 184, 0.14)",
              color: standingProbe.servingCount === 0 ? "#f87171" : "#38bdf8",
              fontWeight: 600,
              fontSize: 11,
            }}
          >
            <Wifi size={11.5} strokeWidth={2.2} />
            {standingProbe.servingCount === 0 ? (
              <span>No Serving AP (&lt; -75 dBm)</span>
            ) : (
              <>
                <span>{standingProbe.servingAp?.name}</span>
                <span style={{ color: "#64748b" }}>·</span>
                <span style={{ color: "#cbd5e1", fontWeight: 500 }}>
                  {standingProbe.skuProfile?.sku}
                </span>
                {standingProbe.secondaryLinks?.length > 0 && (
                  <span style={{ color: "#34d399", fontSize: 10, marginLeft: "auto" }}>
                    (+{standingProbe.secondaryLinks.length} backup)
                  </span>
                )}
              </>
            )}
          </div>
          <div style={{ color: "#94a3b8", fontSize: 10.5, marginTop: 3 }}>
            PHY{" "}
            <strong style={{ color: "#e2e8f0", fontWeight: 600 }}>
              {standingProbe.servingCount === 0
                ? "0 Mbps"
                : `~${standingProbe.estimatedPhyMbps} Mbps`}
            </strong>
            <span style={{ margin: "0 5px", opacity: 0.5 }}>·</span>
            Dist <strong style={{ color: "#e2e8f0", fontWeight: 600 }}>{standingProbe.distance3dMeters}m</strong>
          </div>
        </div>
      )}

      {/* Live Floating Cursor RF Probe Tooltip in Orbit Mode */}
      {cameraMode === "orbit" && cursorProbe && (
        <RfCursorTooltip
          probe={cursorProbe.probe}
          screenX={cursorProbe.screenX}
          screenY={cursorProbe.screenY}
        />
      )}

      {/* Slim Bottom Controls Helper Pill */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 12,
          background: "rgba(15, 23, 42, 0.84)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          borderRadius: 999,
          padding: "4px 12px",
          fontSize: 11,
          color: "#94a3b8",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.28)",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          gap: 6,
          maxWidth: "calc(100% - 24px)",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        {cameraMode === "walk" ? (
          <>
            <span style={{ color: "#e2e8f0", fontWeight: 600 }}>360° Walk</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Drag to Look</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>WASD / Arrows to Move</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Click Floor to Glide</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Scroll to Step</span>
          </>
        ) : (
          <>
            <span style={{ color: "#e2e8f0", fontWeight: 600 }}>3D Orbit</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Hover floor for RF Probe</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Left-drag Orbit</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Right-drag Pan</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>Click wall to edit</span>
          </>
        )}
      </div>
    </div>
  );
}

const glassPillStyle = {
  display: "flex",
  alignItems: "center",
  background: "rgba(15, 23, 42, 0.88)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  borderRadius: 10,
  padding: 3,
  gap: 3,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
};

function getModeBtnStyle({ isActive, isHovered, activeBg, compact = false }) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    border: "none",
    background: isActive
      ? activeBg
      : isHovered
      ? "rgba(148, 163, 184, 0.14)"
      : "transparent",
    color: isActive ? "#ffffff" : isHovered ? "#e2e8f0" : "#94a3b8",
    padding: compact ? "4px 9px" : "5px 10px",
    borderRadius: 7,
    fontSize: compact ? 11 : 11.5,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 120ms ease, color 120ms ease",
    whiteSpace: "nowrap",
  };
}
