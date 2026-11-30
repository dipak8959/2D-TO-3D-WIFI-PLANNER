import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  AppWindow,
  Box,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Columns2,
  CopyPlus,
  DoorOpen,
  Flame,
  Info,
  KeyRound,
  Layers,
  Loader2,
  Map as MapIcon,
  MousePointerClick,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Redo2,
  Ruler,
  ScanLine,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
  Wand2,
  Wifi,
  X,
} from "lucide-react";
import {
  DEFAULT_CUSTOM_WALL_SPECS,
  ENTERPRISE_AP_CATALOG,
  FLOOR_SLAB_SPECS,
  SAMPLE_FLOOR_PLANS,
  renderArchitecturalFloorPlanPng,
} from "./services/sampleFloorPlans.js";
import {
  analyzeAndRecommendApPlan,
  computeRfHeatmap,
  optimizeAccessPointPlacements,
} from "./services/rfPropagationEngine.js";
import { extractFloorPlanWithLocalCV } from "./services/localCvFloorPlanExtractor.js";
import FloorPlan2DEditor from "./components/FloorPlan2DEditor.jsx";
import FloorPlan3DViewer from "./components/FloorPlan3DViewer.jsx";
import RfAdvisorModal from "./components/RfAdvisorModal.jsx";
import BlueprintSheetCropperModal from "./components/BlueprintSheetCropperModal.jsx";

const QUICK_SPEC_LABELS = {
  ext_concrete: "Exterior Concrete",
  core_reinforced: "Reinforced Core",
  int_drywall: "Interior Drywall",
  int_glass: "Glass Partition",
};

const getQuickSpecLabel = (spec) =>
  QUICK_SPEC_LABELS[spec.specId] || spec.name;

export default function App() {
  // Custom Wall Specifications Catalog (editable by user)
  const [wallSpecs, setWallSpecs] = useState(DEFAULT_CUSTOM_WALL_SPECS);
  const [showAddSpecModal, setShowAddSpecModal] = useState(false);
  const [newSpecForm, setNewSpecForm] = useState({
    name: "Fire-Rated Brick Wall",
    thicknessM: 0.22,
    heightM: 3.1,
    loss24: 10,
    loss5: 16,
    loss6: 20,
    color: "#a855f7",
  });

  // Multi-Story Building State
  const initialPlan = SAMPLE_FLOOR_PLANS.tech_hq;
  const [floors, setFloors] = useState([
    {
      id: "floor_1",
      name: "Floor 1",
      floorPlanDataUrl: "",
      floorPlanMimeType: "image/png",
      walls: initialPlan.walls,
      rooms: initialPlan.rooms,
      accessPoints: initialPlan.recommendedAccessPoints,
      widthMeters: initialPlan.estimatedWidthMeters,
      heightMeters: initialPlan.estimatedHeightMeters,
      scaleReasoning: initialPlan.scaleReasoning,
    },
  ]);
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);
  const [slabSpecId, setSlabSpecId] = useState("slab_concrete");
  const [enableInterFloorRf, setEnableInterFloorRf] = useState(true);

  const safeFloorIndex = Math.min(activeFloorIndex, Math.max(0, floors.length - 1));
  const activeFloor = floors[safeFloorIndex] || floors[0];

  const updateActiveFloorField = (field, valueOrUpdater) => {
    setFloors((prev) =>
      prev.map((f, idx) =>
        idx === safeFloorIndex
          ? {
              ...f,
              [field]:
                typeof valueOrUpdater === "function"
                  ? valueOrUpdater(f[field])
                  : valueOrUpdater,
            }
          : f
      )
    );
  };

  // Convenience accessors & setters mapped to the active floor
  const floorPlanDataUrl = activeFloor.floorPlanDataUrl;
  const floorPlanMimeType = activeFloor.floorPlanMimeType;
  const walls = activeFloor.walls;
  const rooms = activeFloor.rooms;
  const accessPoints = activeFloor.accessPoints;
  const widthMeters = activeFloor.widthMeters;
  const heightMeters = activeFloor.heightMeters;
  const scaleReasoning = activeFloor.scaleReasoning;

  const setFloorPlanDataUrl = (v) => updateActiveFloorField("floorPlanDataUrl", v);
  const setFloorPlanMimeType = (v) => updateActiveFloorField("floorPlanMimeType", v);
  const setWalls = (v) => updateActiveFloorField("walls", v);
  const setRooms = (v) => updateActiveFloorField("rooms", v);
  const setAccessPoints = (v) => updateActiveFloorField("accessPoints", v);
  const setWidthMeters = (v) => updateActiveFloorField("widthMeters", v);
  const setHeightMeters = (v) => updateActiveFloorField("heightMeters", v);
  const setScaleReasoning = (v) => updateActiveFloorField("scaleReasoning", v);

  // Selection & Editor Tool State
  const [selectedWallId, setSelectedWallId] = useState(null);
  const [selectedApId, setSelectedApId] = useState(null);
  const [sidebarTab, setSidebarTab] = useState("inspector"); // "inspector" | "aps" | "catalog"
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTool, setActiveTool] = useState("select"); // "select" | "draw_wall" | "add_ap"
  const [defaultDrawSpecId, setDefaultDrawSpecId] = useState("int_drywall");
  const [viewMode, setViewMode] = useState("split"); // "split" | "2d" | "3d"
  const [splitRatio, setSplitRatio] = useState(0.5);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  // Undo / Redo History
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const floorsRef = useRef(floors);
  floorsRef.current = floors;
  const lastUndoAtRef = useRef(0);

  // Wi-Fi RF Simulation State
  const [rfBand, setRfBand] = useState("5GHz");
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [advisorReport, setAdvisorReport] = useState(null);
  const [pendingSheetUpload, setPendingSheetUpload] = useState(null);

  // Gemini Vision API & Header Popovers
  const [geminiModel, setGeminiModel] = useState("gemini-3.8-flash");
  const [apiKey, setApiKey] = useState("");
  const [showAiPopover, setShowAiPopover] = useState(false);
  const [showScalePopover, setShowScalePopover] = useState(false);
  const [showAddFloorPopover, setShowAddFloorPopover] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);

  const fileInputRef = useRef(null);
  const aiPopoverRef = useRef(null);
  const scalePopoverRef = useRef(null);
  const addFloorPopoverRef = useRef(null);
  const splitContainerRef = useRef(null);

  const cloneFloorsSnapshot = (src) =>
    src.map((f) => ({
      ...f,
      walls: f.walls.map((w) => ({ ...w })),
      rooms: (f.rooms || []).map((r) => ({ ...r })),
      accessPoints: f.accessPoints.map((ap) => ({ ...ap })),
    }));

  const recordUndoSnapshot = (force = true) => {
    const now = Date.now();
    if (!force && now - lastUndoAtRef.current < 450) return;
    lastUndoAtRef.current = now;
    const snapshot = cloneFloorsSnapshot(floorsRef.current);
    setUndoStack((prev) => [...prev.slice(-29), snapshot]);
    setRedoStack([]);
  };

  const handleUndo = () => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const target = prev[prev.length - 1];
      setRedoStack((rPrev) => [...rPrev.slice(-29), cloneFloorsSnapshot(floorsRef.current)]);
      setFloors(target);
      setActiveFloorIndex((idx) => Math.max(0, Math.min(idx, target.length - 1)));
      setSelectedWallId(null);
      setSelectedApId(null);
      return prev.slice(0, -1);
    });
  };

  const handleRedo = () => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const target = prev[prev.length - 1];
      setUndoStack((uPrev) => [...uPrev.slice(-29), cloneFloorsSnapshot(floorsRef.current)]);
      setFloors(target);
      setActiveFloorIndex((idx) => Math.max(0, Math.min(idx, target.length - 1)));
      setSelectedWallId(null);
      setSelectedApId(null);
      return prev.slice(0, -1);
    });
  };

  useEffect(() => {
    const pngUrl = renderArchitecturalFloorPlanPng(initialPlan);
    setFloors((prev) =>
      prev.map((f, i) => (i === 0 ? { ...f, floorPlanDataUrl: pngUrl } : f))
    );
  }, []);

  // Auto-dismiss transient info/success toast messages
  useEffect(() => {
    if (!statusBanner) return;
    if (statusBanner.type !== "info" && statusBanner.type !== "success") return;
    const timer = setTimeout(() => {
      setStatusBanner(null);
    }, 3800);
    return () => clearTimeout(timer);
  }, [statusBanner]);

  // Close popovers on outside click
  useEffect(() => {
    if (!showAiPopover && !showScalePopover && !showAddFloorPopover) return;
    const handleOutsideClick = (event) => {
      if (showAiPopover && aiPopoverRef.current && !aiPopoverRef.current.contains(event.target)) {
        setShowAiPopover(false);
      }
      if (showScalePopover && scalePopoverRef.current && !scalePopoverRef.current.contains(event.target)) {
        setShowScalePopover(false);
      }
      if (showAddFloorPopover && addFloorPopoverRef.current && !addFloorPopoverRef.current.contains(event.target)) {
        setShowAddFloorPopover(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showAiPopover, showScalePopover, showAddFloorPopover]);

  // Draggable split pane handler
  useEffect(() => {
    if (!isDraggingSplit) return;
    const handlePointerMove = (e) => {
      const container = splitContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const next = Math.max(0.25, Math.min(0.75, (e.clientX - rect.left) / rect.width));
      setSplitRatio(next);
    };
    const handlePointerUp = () => setIsDraggingSplit(false);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDraggingSplit]);

  // Global keyboard shortcuts (tools, delete, escape, undo/redo)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        e.target?.isContentEditable
      ) {
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (mod || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === "v") {
        setActiveTool("select");
      } else if (key === "w") {
        setActiveTool("draw_wall");
      } else if (key === "a") {
        setActiveTool("add_ap");
      } else if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedWallId) {
          e.preventDefault();
          handleDeleteWall(selectedWallId);
        } else if (selectedApId) {
          e.preventDefault();
          handleDeleteAp(selectedApId);
        }
      } else if (e.key === "Escape") {
        setSelectedWallId(null);
        setSelectedApId(null);
        setActiveTool("select");
        setShowAiPopover(false);
        setShowScalePopover(false);
        setShowAddFloorPopover(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedWallId, selectedApId]);

  const activeSlabSpec = useMemo(
    () =>
      FLOOR_SLAB_SPECS.find((s) => s.slabId === slabSpecId) ||
      FLOOR_SLAB_SPECS[1],
    [slabSpecId]
  );
  const slabAttenuationDb = activeSlabSpec.attenuationDb[rfBand] ?? 20;

  // Compute live RF heatmaps for EVERY floor (including inter-floor bleed when enabled)
  const floorsWithHeatmaps = useMemo(() => {
    return floors.map((f, idx) => {
      const otherFloorsForThis = enableInterFloorRf
        ? floors
            .map((of, oIdx) => ({
              floorIndex: oIdx,
              name: of.name,
              elevationM: oIdx * 3.4,
              accessPoints: of.accessPoints,
            }))
            .filter((of) => of.floorIndex !== idx)
        : [];

      const { heatmapDataUrl: fHeatUrl, stats: fStats } = computeRfHeatmap({
        walls: f.walls,
        wallSpecs,
        accessPoints: f.accessPoints,
        otherFloors: otherFloorsForThis,
        currentFloorIndex: idx,
        currentElevationM: idx * 3.4,
        slabAttenuationDb,
        apCatalog: ENTERPRISE_AP_CATALOG,
        band: rfBand,
        widthMeters: f.widthMeters,
        heightMeters: f.heightMeters,
        gridResolution: idx === safeFloorIndex ? 96 : 64,
      });

      return {
        ...f,
        floorIndex: idx,
        elevationM: idx * 3.4,
        heatmapDataUrl: fHeatUrl,
        stats: fStats,
      };
    });
  }, [
    floors,
    wallSpecs,
    rfBand,
    safeFloorIndex,
    enableInterFloorRf,
    slabAttenuationDb,
  ]);

  const activeFloorComputed = floorsWithHeatmaps[safeFloorIndex] || floorsWithHeatmaps[0];
  const heatmapDataUrl = activeFloorComputed?.heatmapDataUrl || "";
  const stats = activeFloorComputed?.stats || {
    excellentPercent: 0,
    goodPercent: 0,
    fairPercent: 0,
    deadZonePercent: 0,
    avgRssiDbm: -100,
    minRssiDbm: -100,
    avgPhyMbps: 0,
  };

  const otherFloorsForActive = useMemo(() => {
    if (!enableInterFloorRf || floors.length <= 1) return [];
    return floors
      .map((f, idx) => ({
        floorIndex: idx,
        name: f.name,
        elevationM: idx * 3.4,
        accessPoints: f.accessPoints,
      }))
      .filter((f) => f.floorIndex !== safeFloorIndex);
  }, [floors, safeFloorIndex, enableInterFloorRf]);

  // Clicking a wall automatically focuses/shows the Wall Inspector tab
  const handleSelectWall = (wallId) => {
    setSelectedWallId(wallId);
    if (wallId) {
      setSelectedApId(null);
      setSidebarTab("inspector");
    }
  };

  // Clicking an AP focuses/expands it in the Access Points tab
  const handleSelectAp = (apId) => {
    setSelectedApId(apId);
    if (apId) {
      setSelectedWallId(null);
      setSidebarTab("aps");
    }
  };

  // Multi-Story Floor Management Handlers
  const handleDuplicateFloor = () => {
    recordUndoSnapshot(true);
    const nextNum = floors.length + 1;
    // Stagger APs slightly on duplicated floor to demonstrate 3D multi-story checkerboard layout
    const staggeredAps = activeFloor.accessPoints.map((ap, i) => ({
      ...ap,
      id: `ap_f${nextNum}_${Date.now()}_${i}`,
      name: `F${nextNum}-AP${i + 1}`,
      x: Math.max(120, Math.min(880, ap.x + (i % 2 === 0 ? 70 : -70))),
      y: Math.max(120, Math.min(880, ap.y + (i % 2 === 0 ? -50 : 50))),
    }));
    const newFloor = {
      ...activeFloor,
      id: `floor_${Date.now()}`,
      name: `Floor ${nextNum}`,
      walls: activeFloor.walls.map((w, i) => ({
        ...w,
        id: `f${nextNum}_${w.id}_${i}`,
      })),
      rooms: activeFloor.rooms.map((r) => ({ ...r })),
      accessPoints: staggeredAps,
    };
    setFloors((prev) => [...prev, newFloor]);
    setActiveFloorIndex(floors.length);
    setSelectedWallId(null);
    setSelectedApId(null);
    setStatusBanner({
      type: "success",
      text: `Added ${newFloor.name} (duplicated from ${activeFloor.name}). Use Stacked / Exploded View in 3D to inspect all ${nextNum} stories.`,
    });
  };

  const handleAddBlankFloor = () => {
    recordUndoSnapshot(true);
    const nextNum = floors.length + 1;
    const newFloor = {
      id: `floor_${Date.now()}`,
      name: `Floor ${nextNum}`,
      floorPlanDataUrl: "",
      floorPlanMimeType: "image/png",
      walls: [
        { id: `f${nextNum}_n`, x1: 70, y1: 80, x2: 930, y2: 80, specId: "ext_concrete", confidence: 1, hasDoor: false, reason: "Perimeter" },
        { id: `f${nextNum}_e`, x1: 930, y1: 80, x2: 930, y2: 920, specId: "ext_concrete", confidence: 1, hasDoor: false, reason: "Perimeter" },
        { id: `f${nextNum}_s`, x1: 70, y1: 920, x2: 930, y2: 920, specId: "ext_concrete", confidence: 1, hasDoor: false, reason: "Perimeter" },
        { id: `f${nextNum}_w`, x1: 70, y1: 80, x2: 70, y2: 920, specId: "ext_concrete", confidence: 1, hasDoor: false, reason: "Perimeter" },
      ],
      rooms: [],
      accessPoints: [],
      widthMeters: activeFloor.widthMeters,
      heightMeters: activeFloor.heightMeters,
      scaleReasoning: "Blank floor ready for uploading a 2D floor plan or drawing walls.",
    };
    setFloors((prev) => [...prev, newFloor]);
    setActiveFloorIndex(floors.length);
    setSelectedWallId(null);
    setSelectedApId(null);
    setStatusBanner({
      type: "info",
      text: `Created blank ${newFloor.name}. Upload a 2D floor plan image for this story or place APs (inter-floor signal bleed from Floor ${nextNum - 1} is already visible).`,
    });
  };

  const handleDeleteFloor = (idxToDelete) => {
    if (floors.length <= 1) return;
    recordUndoSnapshot(true);
    setFloors((prev) =>
      prev
        .filter((_, idx) => idx !== idxToDelete)
        .map((f, idx) => ({ ...f, name: `Floor ${idx + 1}` }))
    );
    setActiveFloorIndex((prev) => Math.max(0, Math.min(prev, floors.length - 2)));
    setSelectedWallId(null);
    setSelectedApId(null);
  };

  const selectedWall = useMemo(
    () => walls.find((w) => w.id === selectedWallId) || null,
    [walls, selectedWallId]
  );

  const lowConfidenceWalls = useMemo(
    () => walls.filter((w) => (w.confidence ?? 1) < 0.75),
    [walls]
  );
  const lowConfidenceWallsCount = lowConfidenceWalls.length;

  const needsRfAttention =
    stats.goodPercent < 98 ||
    stats.minRssiDbm < -58 ||
    accessPoints.length < 3;

  const handleUpdateWall = (wallId, patch) => {
    const isDiscrete =
      patch.specId !== undefined ||
      patch.hasDoor !== undefined ||
      patch.hasWindow !== undefined;
    recordUndoSnapshot(isDiscrete);
    setWalls((prev) =>
      prev.map((w) =>
        w.id === wallId
          ? {
              ...w,
              ...patch,
              confidence: patch.specId ? 1.0 : w.confidence,
              reason: patch.specId
                ? "Verified & corrected by user"
                : w.reason,
            }
          : w
      )
    );
  };

  const handleDeleteWall = (wallId) => {
    recordUndoSnapshot(true);
    setWalls((prev) => prev.filter((w) => w.id !== wallId));
    if (selectedWallId === wallId) setSelectedWallId(null);
  };

  const handleAddWall = (newWall) => {
    recordUndoSnapshot(true);
    setWalls((prev) => [...prev, newWall]);
    handleSelectWall(newWall.id);
    setActiveTool("select");
  };

  const handleUpdateAp = (apId, patch) => {
    recordUndoSnapshot(patch.sku !== undefined);
    setAccessPoints((prev) =>
      prev.map((ap) => (ap.id === apId ? { ...ap, ...patch } : ap))
    );
  };

  const handleAddAp = (newAp) => {
    recordUndoSnapshot(true);
    setAccessPoints((prev) => [...prev, newAp]);
    handleSelectAp(newAp.id);
    setActiveTool("select");
  };

  const handleDeleteAp = (apId) => {
    recordUndoSnapshot(true);
    setAccessPoints((prev) => prev.filter((ap) => ap.id !== apId));
    if (selectedApId === apId) setSelectedApId(null);
  };

  const handleAutoOptimizeAps = () => {
    recordUndoSnapshot(true);
    const prevGood = stats.goodPercent;
    const prevAvg = stats.avgRssiDbm;

    const optimized = optimizeAccessPointPlacements({
      walls,
      wallSpecs,
      accessPoints,
      apCatalog: ENTERPRISE_AP_CATALOG,
      band: rfBand,
      widthMeters,
      heightMeters,
    });

    const nextResult = computeRfHeatmap({
      walls,
      wallSpecs,
      accessPoints: optimized,
      apCatalog: ENTERPRISE_AP_CATALOG,
      band: rfBand,
      widthMeters,
      heightMeters,
      gridResolution: 96,
    });

    setAccessPoints(optimized);
    setStatusBanner({
      type: "success",
      text: `Auto-Optimized ${optimized.length} APs for ${rfBand}: Good Coverage (≥ -65 dBm) ${prevGood}% → ${nextResult.stats.goodPercent}% • Avg Signal ${prevAvg} dBm → ${nextResult.stats.avgRssiDbm} dBm • Dead Zones ${nextResult.stats.deadZonePercent}%`,
    });
  };

  const handleOpenRfAdvisor = () => {
    const report = analyzeAndRecommendApPlan({
      walls,
      wallSpecs,
      accessPoints,
      apCatalog: ENTERPRISE_AP_CATALOG,
      band: rfBand,
      widthMeters,
      heightMeters,
    });
    setAdvisorReport(report);
  };

  const handleApplyAdvisorPlan = (plan) => {
    recordUndoSnapshot(true);
    setAccessPoints(plan.accessPoints);
    setAdvisorReport(null);
    setStatusBanner({
      type: "success",
      text: `Applied "${plan.title}": ${plan.accessPoints.length} APs deployed • Good Coverage: ${plan.stats.goodPercent}% • Worst Spot: ${plan.stats.minRssiDbm} dBm • Avg PHY Speed: ~${plan.stats.avgPhyMbps} Mbps`,
    });
  };

  const runLocalCvExtraction = async (dataUrl, label = "Current Floor Plan") => {
    setIsAnalyzing(true);
    setStatusBanner({
      type: "loading",
      text: `Running Local Browser CV Wall & Thickness Detector on "${label}" (No API Key required)...`,
    });
    try {
      const data = await extractFloorPlanWithLocalCV(dataUrl, wallSpecs);
      setWalls(data.walls || []);
      setRooms(data.rooms || []);
      if (data.recommendedAccessPoints?.length > 0) {
        setAccessPoints(data.recommendedAccessPoints);
      }
      if (data.estimatedWidthMeters) setWidthMeters(data.estimatedWidthMeters);
      if (data.estimatedHeightMeters)
        setHeightMeters(data.estimatedHeightMeters);
      if (data.scaleReasoning) setScaleReasoning(data.scaleReasoning);
      handleSelectWall(data.walls?.[0]?.id || null);

      setStatusBanner({
        type: "success",
        text: `Local CV Auto-Detector extracted ${data.walls?.length || 0} wall segments from "${label}", assigned Custom Wall Specs by stroke thickness & perimeter hull, and extruded to 3D.`,
      });
    } catch (err) {
      setStatusBanner({
        type: "error",
        text: `Local CV extraction error: ${err.message}`,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setPendingSheetUpload({
        dataUrl,
        mimeType: file.type || "image/png",
        fileName: file.name,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleUseWholeUploadedImage = async () => {
    if (!pendingSheetUpload) return;
    const { dataUrl, mimeType, fileName } = pendingSheetUpload;
    setPendingSheetUpload(null);
    setFloorPlanDataUrl(dataUrl);
    setFloorPlanMimeType(mimeType);
    await runLocalCvExtraction(dataUrl, fileName);
  };

  const handleBuildMultiStoryFromCrops = async (croppedFloors) => {
    setPendingSheetUpload(null);
    setIsAnalyzing(true);
    setStatusBanner({
      type: "loading",
      text: `Extracting walls & specs for ${croppedFloors.length} cropped floor plan(s) to build Multi-Story 3D...`,
    });

    try {
      const extractedFloors = await Promise.all(
        croppedFloors.map(async (cf, idx) => {
          const data = await extractFloorPlanWithLocalCV(cf.dataUrl, wallSpecs);
          return {
            id: `floor_crop_${Date.now()}_${idx}`,
            name: cf.name || `Floor ${idx + 1}`,
            floorPlanDataUrl: cf.dataUrl,
            floorPlanMimeType: "image/png",
            walls: (data.walls || []).map((w, wi) => ({
              ...w,
              id: `f${idx + 1}_${w.id || wi}`,
            })),
            rooms: data.rooms || [],
            accessPoints: (data.recommendedAccessPoints || []).map((ap, ai) => ({
              ...ap,
              id: `ap_f${idx + 1}_${Date.now()}_${ai}`,
              name: `F${idx + 1}-AP${ai + 1}`,
            })),
            widthMeters: data.estimatedWidthMeters || 24,
            heightMeters: data.estimatedHeightMeters || 18,
            scaleReasoning: data.scaleReasoning,
          };
        })
      );

      setFloors(extractedFloors);
      setActiveFloorIndex(0);
      handleSelectWall(extractedFloors[0]?.walls?.[0]?.id || null);
      setStatusBanner({
        type: "success",
        text: `Built a ${extractedFloors.length}-Story 3D Building from your blueprint sheet. Switch between Floor tabs above or use Stacked / Exploded View in 3D.`,
      });
    } catch (err) {
      setStatusBanner({
        type: "error",
        text: `Multi-floor sheet extraction error: ${err.message}`,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunGeminiVision = async () => {
    if (!floorPlanDataUrl) return;
    setShowAiPopover(false);
    setIsAnalyzing(true);
    setStatusBanner({
      type: "loading",
      text: `Calling Gemini Vision (${geminiModel}) with Structured Output Schema & ${wallSpecs.length} Custom Wall Specs...`,
    });

    try {
      const base64Image = floorPlanDataUrl.includes(",")
        ? floorPlanDataUrl.split(",")[1]
        : floorPlanDataUrl;

      const response = await fetch("/api/analyze-floorplan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          base64Image,
          mimeType: floorPlanMimeType,
          wallSpecs,
          model: geminiModel,
          apiKey: apiKey.trim() || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gemini API request failed");
      }

      setWalls(data.walls || []);
      setRooms(data.rooms || []);
      if (data.recommendedAccessPoints?.length > 0) {
        setAccessPoints(
          data.recommendedAccessPoints.map((ap, i) => ({
            ...ap,
            sku: ap.sku || (i === 0 ? "NW-400" : "NW-200"),
            azimuthDeg: 0,
          }))
        );
      }
      if (data.estimatedWidthMeters) setWidthMeters(data.estimatedWidthMeters);
      if (data.estimatedHeightMeters)
        setHeightMeters(data.estimatedHeightMeters);
      if (data.scaleReasoning) setScaleReasoning(data.scaleReasoning);
      handleSelectWall(data.walls?.[0]?.id || null);

      setStatusBanner({
        type: "success",
        text: `Gemini Vision (${geminiModel}) extracted ${data.walls?.length || 0} wall segments, matched them to your Custom Wall Specs, and placed ${data.recommendedAccessPoints?.length || 0} Wi-Fi APs.`,
      });
    } catch (err) {
      setStatusBanner({
        type: "error",
        text: `${err.message} (Open AI Vision Scan in the header to configure your GEMINI_API_KEY, or use local Auto-Detect.)`,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCreateCustomSpec = (e) => {
    e.preventDefault();
    const specId = `custom_${Date.now()}`;
    const created = {
      specId,
      name: newSpecForm.name,
      thicknessM: Number(newSpecForm.thicknessM) || 0.18,
      heightM: Number(newSpecForm.heightM) || 3.0,
      attenuationDb: {
        "2.4GHz": Number(newSpecForm.loss24) || 8,
        "5GHz": Number(newSpecForm.loss5) || 12,
        "6GHz": Number(newSpecForm.loss6) || 15,
      },
      color: newSpecForm.color || "#a855f7",
      opacity3D: 0.92,
      visualCues: "Custom enterprise wall specification added by user.",
    };
    setWallSpecs((prev) => [...prev, created]);
    setDefaultDrawSpecId(specId);
    setShowAddSpecModal(false);
  };

  return (
    <div className="app-shell">
      {/* TOP ENTERPRISE HEADER */}
      <header className="app-header">
        <div className="app-brand">
          <div className="app-brand-mark" aria-hidden="true">
            <Box size={16} strokeWidth={2.2} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <div className="app-brand-title">2D &rarr; 3D Wi-Fi Planner</div>
            <div className="popover-anchor" ref={scalePopoverRef}>
              <button
                type="button"
                onClick={() => setShowScalePopover((prev) => !prev)}
                className={`scale-pill tabular-nums ${showScalePopover ? "active" : ""}`}
                title="Calibrate building width and height in meters"
              >
                <Ruler size={11} />
                <span>
                  {widthMeters}m &times; {heightMeters}m
                </span>
              </button>

              {showScalePopover && (
                <div
                  className="popover-panel popover-panel-left"
                  role="dialog"
                  aria-label="Floor plan dimensions"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#f8fafc" }}>
                      Calibrate Floor Scale
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setShowScalePopover(false)}
                      aria-label="Close scale calibration"
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <label className="field-label">
                      <span>Width (m)</span>
                      <input
                        type="number"
                        min="5"
                        max="150"
                        step="1"
                        value={widthMeters}
                        onChange={(e) => {
                          const val = Math.max(5, Math.min(150, Number(e.target.value) || 24));
                          setWidthMeters(val);
                        }}
                        className="input input-sm tabular-nums"
                      />
                    </label>
                    <label className="field-label">
                      <span>Depth (m)</span>
                      <input
                        type="number"
                        min="5"
                        max="150"
                        step="1"
                        value={heightMeters}
                        onChange={(e) => {
                          const val = Math.max(5, Math.min(150, Number(e.target.value) || 18));
                          setHeightMeters(val);
                        }}
                        className="input input-sm tabular-nums"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="header-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-success"
            title="Upload a 2D floor plan image or multi-story blueprint sheet"
          >
            <Upload size={14} />
            <span>Upload Floor Plan</span>
          </button>

          <button
            type="button"
            onClick={() =>
              floorPlanDataUrl &&
              runLocalCvExtraction(floorPlanDataUrl, "Floor Plan")
            }
            disabled={isAnalyzing}
            className="btn btn-secondary"
            title="Runs 100% in browser using adaptive thresholding & line-thickness scanning without any API key"
          >
            <ScanLine size={14} />
            <span>Auto-Detect</span>
          </button>

          {/* AI Vision Scan Dropdown / Popover */}
          <div className="popover-anchor" ref={aiPopoverRef}>
            <button
              type="button"
              onClick={() => setShowAiPopover((prev) => !prev)}
              className={`btn ${
                showAiPopover || isAnalyzing
                  ? "btn-accent-subtle"
                  : "btn-secondary"
              }`}
              aria-expanded={showAiPopover}
              aria-haspopup="dialog"
              title="Optional Gemini Vision AI floor plan scan settings"
            >
              {isAnalyzing ? (
                <Loader2 size={14} className="spin" />
              ) : (
                <Sparkles size={14} />
              )}
              <span>AI Vision Scan</span>
              {apiKey.trim() && (
                <span
                  className="badge-dot badge-dot-success"
                  title="API Key configured"
                />
              )}
              <ChevronDown
                size={13}
                style={{
                  transform: showAiPopover ? "rotate(180deg)" : "none",
                  transition: "transform 140ms ease",
                  opacity: 0.75,
                }}
              />
            </button>

            {showAiPopover && (
              <div
                className="popover-panel"
                role="dialog"
                aria-label="Gemini Vision Scan configuration"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#f8fafc",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Sparkles size={13} color="#38bdf8" />
                      Gemini Vision Scan
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "#94a3b8",
                        marginTop: 2,
                        lineHeight: 1.35,
                      }}
                    >
                      Optional cloud AI extraction mapped to your{" "}
                      {wallSpecs.length} custom wall specs.
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setShowAiPopover(false)}
                    aria-label="Close AI Vision Scan popover"
                  >
                    <X size={14} />
                  </button>
                </div>

                <label className="field-label">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <KeyRound size={11} />
                    Gemini API Key (optional)
                  </span>
                  <input
                    type="password"
                    placeholder="GEMINI_API_KEY"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="input"
                  />
                </label>

                <label className="field-label">
                  <span>Vision Model</span>
                  <select
                    value={geminiModel}
                    onChange={(e) => setGeminiModel(e.target.value)}
                    className="select"
                  >
                    <option value="gemini-3.8-flash">
                      gemini-3.8-flash (Fast)
                    </option>
                    <option value="gemini-4-argon">
                      gemini-4-argon (Reasoning)
                    </option>
                    <option value="gemini-4-carbon">
                      gemini-4-carbon (Max Accuracy)
                    </option>
                  </select>
                </label>

                <button
                  type="button"
                  onClick={handleRunGeminiVision}
                  disabled={isAnalyzing || !floorPlanDataUrl}
                  className="btn btn-primary"
                  style={{ width: "100%", height: 34 }}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={14} className="spin" />
                      <span>Analyzing Floor Plan...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} />
                      <span>Gemini Vision Scan</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="header-divider" />

          {/* View Mode Segmented Control */}
          <div className="segmented" role="group" aria-label="Viewport layout">
            {[
              { id: "split", label: "Split", Icon: Columns2 },
              { id: "2d", label: "2D", Icon: MapIcon },
              { id: "3d", label: "3D", Icon: Box },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewMode(id)}
                className={`segmented-item ${viewMode === id ? "active" : ""}`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* MULTI-STORY BUILDING FLOOR MANAGER BAR (Shown when building has 2+ stories) */}
      {floors.length > 1 && (
        <div className="stories-bar">
          <div className="stories-left">
            <span className="stories-label">
              <Building2 size={13} />
              <span>Stories ({floors.length})</span>
            </span>

            <div className="stories-list">
              {floorsWithHeatmaps.map((f, idx) => {
                const isActive = idx === safeFloorIndex;
                return (
                  <div
                    key={f.id}
                    className={`floor-pill ${isActive ? "active" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFloorIndex(idx);
                        setSelectedWallId(null);
                        setSelectedApId(null);
                      }}
                      className="floor-pill-btn"
                    >
                      <span>{f.name}</span>
                      <span className="floor-pill-meta">
                        {f.accessPoints.length} AP &middot; {f.stats.goodPercent}%
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteFloor(idx)}
                      title={`Delete ${f.name}`}
                      aria-label={`Delete ${f.name}`}
                      className="floor-pill-del"
                    >
                      <X size={11} />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleDuplicateFloor}
              className="btn btn-xs btn-success-subtle"
              title="Duplicate active floor as the next story above"
            >
              <CopyPlus size={12} />
              <span>Duplicate</span>
            </button>

            <button
              type="button"
              onClick={handleAddBlankFloor}
              className="btn btn-xs btn-secondary"
              title="Add a blank upper story ready to upload a new 2D floor plan"
            >
              <Plus size={12} />
              <span>Blank Floor</span>
            </button>
          </div>

          {/* Inter-Floor Slab Material & Bleed Controls */}
          <div className="stories-right">
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11.5,
                color: "#94a3b8",
                whiteSpace: "nowrap",
              }}
            >
              <Layers size={12} />
              <span>Slab:</span>
              <select
                value={slabSpecId}
                onChange={(e) => setSlabSpecId(e.target.value)}
                className="select select-sm tabular-nums"
                style={{ color: "#e2e8f0", fontWeight: 500 }}
              >
                {FLOOR_SLAB_SPECS.map((s) => (
                  <option key={s.slabId} value={s.slabId}>
                    {s.name} (-{s.attenuationDb[rfBand]} dB)
                  </option>
                ))}
              </select>
            </label>

            <label
              className="checkbox-pill"
              title="Simulate 3D vertical Wi-Fi signal attenuation across floor slabs"
            >
              <input
                type="checkbox"
                checked={enableInterFloorRf}
                onChange={(e) => setEnableInterFloorRf(e.target.checked)}
              />
              <span>Inter-Floor RF Bleed</span>
            </label>
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE */}
      <div className="workspace-body">
        {/* LEFT SIDEBAR: TABBED WALL INSPECTOR, ACCESS POINTS, WALL CATALOG */}
        <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
          <div className="sidebar-tabs-wrap">
            <div className="sidebar-tabs" role="tablist" aria-label="Inspector sections">
              <button
                type="button"
                role="tab"
                aria-selected={sidebarTab === "inspector"}
                onClick={() => setSidebarTab("inspector")}
                className={`sidebar-tab ${
                  sidebarTab === "inspector" ? "active" : ""
                }`}
              >
                <span>Wall Inspector</span>
                {selectedWall && <span className="badge-dot" />}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={sidebarTab === "aps"}
                onClick={() => setSidebarTab("aps")}
                className={`sidebar-tab ${sidebarTab === "aps" ? "active" : ""}`}
              >
                <span>Access Points</span>
                <span className="sidebar-tab-badge">{accessPoints.length}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={sidebarTab === "catalog"}
                onClick={() => setSidebarTab("catalog")}
                className={`sidebar-tab ${
                  sidebarTab === "catalog" ? "active" : ""
                }`}
              >
                <span>Wall Catalog</span>
                <span className="sidebar-tab-badge">{wallSpecs.length}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              className="icon-btn sidebar-collapse-btn"
              title="Collapse inspector sidebar"
              aria-label="Collapse inspector sidebar"
            >
              <PanelLeftClose size={15} />
            </button>
          </div>

          <div className="sidebar-content">
            {/* TAB 1: WALL INSPECTOR */}
            {sidebarTab === "inspector" && (
              <>
                <div className="panel-header">
                  <span className="panel-title">Selected Wall</span>
                  {selectedWall && (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#38bdf8",
                        background: "rgba(56, 189, 248, 0.12)",
                        border: "1px solid rgba(56, 189, 248, 0.28)",
                        padding: "2px 7px",
                        borderRadius: 5,
                      }}
                    >
                      {selectedWall.id}
                    </span>
                  )}
                </div>

                {selectedWall ? (
                  <>
                    <div className="card">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 11.5,
                        }}
                      >
                        <span style={{ color: "#94a3b8" }}>
                          Detection Confidence
                        </span>
                        <span
                          className="tabular-nums"
                          style={{
                            fontWeight: 700,
                            fontSize: 11.5,
                            padding: "1px 7px",
                            borderRadius: 999,
                            background:
                              (selectedWall.confidence ?? 1) < 0.75
                                ? "rgba(245, 158, 11, 0.16)"
                                : "rgba(16, 185, 129, 0.16)",
                            color:
                              (selectedWall.confidence ?? 1) < 0.75
                                ? "#fbbf24"
                                : "#34d399",
                          }}
                        >
                          {Math.round((selectedWall.confidence ?? 1) * 100)}%
                        </span>
                      </div>
                      {selectedWall.reason && (
                        <div
                          style={{
                            fontSize: 11.5,
                            color: "#cbd5e1",
                            lineHeight: 1.45,
                          }}
                        >
                          {selectedWall.reason}
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        color: "#64748b",
                        marginTop: 2,
                      }}
                    >
                      Wall Material ({rfBand} Attenuation)
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {wallSpecs.map((spec) => {
                        const active = selectedWall.specId === spec.specId;
                        return (
                          <button
                            key={spec.specId}
                            type="button"
                            onClick={() =>
                              handleUpdateWall(selectedWall.id, {
                                specId: spec.specId,
                              })
                            }
                            className={`spec-choice ${active ? "active" : ""}`}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 9,
                                minWidth: 0,
                              }}
                            >
                              <span
                                style={{
                                  width: 11,
                                  height: 11,
                                  borderRadius: 3,
                                  background: spec.color,
                                  flexShrink: 0,
                                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.2)",
                                }}
                              />
                              <div style={{ minWidth: 0 }}>
                                <div
                                  style={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: active ? "#f8fafc" : "#e2e8f0",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {spec.name}
                                </div>
                                <div
                                  className="tabular-nums"
                                  style={{ fontSize: 10.5, color: "#94a3b8" }}
                                >
                                  {spec.thicknessM}m thick &times; {spec.heightM}m high
                                </div>
                              </div>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                                flexShrink: 0,
                              }}
                            >
                              <span
                                className="tabular-nums"
                                style={{
                                  fontSize: 11,
                                  fontWeight: 600,
                                  color: "#fbbf24",
                                }}
                              >
                                -{spec.attenuationDb[rfBand]} dB
                              </span>
                              {active && <Check size={13} color="#38bdf8" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className="card"
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "9px 11px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <label className="checkbox-pill">
                          <input
                            type="checkbox"
                            checked={Boolean(selectedWall.hasDoor)}
                            onChange={(e) =>
                              handleUpdateWall(selectedWall.id, {
                                hasDoor: e.target.checked,
                                hasWindow: e.target.checked
                                  ? false
                                  : selectedWall.hasWindow,
                              })
                            }
                          />
                          <DoorOpen size={13} color="#94a3b8" />
                          <span>Doorway</span>
                        </label>

                        <label className="checkbox-pill">
                          <input
                            type="checkbox"
                            checked={Boolean(selectedWall.hasWindow)}
                            onChange={(e) =>
                              handleUpdateWall(selectedWall.id, {
                                hasWindow: e.target.checked,
                                hasDoor: e.target.checked
                                  ? false
                                  : selectedWall.hasDoor,
                              })
                            }
                          />
                          <AppWindow size={13} color="#38bdf8" />
                          <span>Window</span>
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteWall(selectedWall.id)}
                        className="btn btn-xs btn-danger-subtle"
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="empty-state">
                    <MousePointerClick size={22} color="#64748b" />
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: "#cbd5e1" }}>
                      No wall selected
                    </div>
                    <div style={{ fontSize: 11.5, lineHeight: 1.45 }}>
                      Click any wall segment in the 2D or 3D viewport to inspect
                      its RF attenuation or assign a different wall material.
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: ACCESS POINTS MANAGER */}
            {sidebarTab === "aps" && (
              <>
                <div className="panel-header">
                  <span className="panel-title">
                    Wi-Fi Access Points ({accessPoints.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTool("add_ap")}
                    className="btn btn-xs btn-success"
                    title="Place a new Wi-Fi Access Point (A)"
                  >
                    <Plus size={12} />
                    <span>Place AP</span>
                  </button>
                </div>

                {accessPoints.length === 0 ? (
                  <div className="empty-state">
                    <Wifi size={22} color="#64748b" />
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: "#cbd5e1" }}>
                      No APs on {activeFloor.name}
                    </div>
                    <div style={{ fontSize: 11.5, lineHeight: 1.45 }}>
                      Click &ldquo;Place AP&rdquo; and click on the 2D floor plan
                      to deploy an enterprise access point.
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {accessPoints.map((ap) => {
                      const skuProfile =
                        ENTERPRISE_AP_CATALOG.find((s) => s.sku === ap.sku) ||
                        ENTERPRISE_AP_CATALOG[2];
                      const radioSpec = skuProfile.radios[rfBand];
                      const isDirectional =
                        skuProfile.pattern?.type === "directional";
                      const isExpanded = ap.id === selectedApId;

                      return (
                        <div
                          key={ap.id}
                          className={`card ${isExpanded ? "ap-card-selected" : ""}`}
                        >
                          <div
                            className="ap-card-row"
                            onClick={() =>
                              setSelectedApId((prev) =>
                                prev === ap.id ? null : ap.id
                              )
                            }
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedApId((prev) =>
                                  prev === ap.id ? null : ap.id
                                );
                              }
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 7,
                                minWidth: 0,
                              }}
                            >
                              {isExpanded ? (
                                <ChevronDown size={13} color="#38bdf8" style={{ flexShrink: 0 }} />
                              ) : (
                                <ChevronRight size={13} color="#64748b" style={{ flexShrink: 0 }} />
                              )}
                              <Wifi size={13} color="#10b981" style={{ flexShrink: 0 }} />
                              <strong
                                style={{
                                  color: "#f8fafc",
                                  fontSize: 12,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {ap.name}
                              </strong>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                                flexShrink: 0,
                              }}
                            >
                              {!isExpanded && (
                                <span
                                  className="tabular-nums"
                                  style={{ fontSize: 10.5, color: "#94a3b8" }}
                                >
                                  {skuProfile.sku} &middot; {ap.txPowerDbm ?? 20} dBm
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteAp(ap.id);
                                }}
                                className="icon-btn icon-btn-danger"
                                title={`Remove ${ap.name}`}
                                aria-label={`Remove ${ap.name}`}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <>
                              {/* AP SKU Selector */}
                              <select
                                value={ap.sku || "NW-400"}
                                onChange={(e) => {
                                  const nextSku = e.target.value;
                                  const nextProfile = ENTERPRISE_AP_CATALOG.find(
                                    (s) => s.sku === nextSku
                                  );
                                  handleUpdateAp(ap.id, {
                                    sku: nextSku,
                                    txPowerDbm:
                                      nextProfile?.radios?.[rfBand]?.defaultTxDbm ??
                                      20,
                                  });
                                }}
                                className="select select-sm"
                                style={{
                                  width: "100%",
                                  color: "#38bdf8",
                                  fontWeight: 500,
                                }}
                              >
                                {ENTERPRISE_AP_CATALOG.map((sku) => (
                                  <option key={sku.sku} value={sku.sku}>
                                    {sku.name}
                                  </option>
                                ))}
                              </select>

                              {/* TX Power + Antenna Gain + EIRP */}
                              <div
                                className="tabular-nums"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  fontSize: 11,
                                  color: "#94a3b8",
                                  gap: 6,
                                }}
                              >
                                <label
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 5,
                                  }}
                                >
                                  <span>TX:</span>
                                  <input
                                    type="number"
                                    min="8"
                                    max={radioSpec?.maxTxDbm || 25}
                                    value={ap.txPowerDbm ?? 20}
                                    onChange={(e) =>
                                      handleUpdateAp(ap.id, {
                                        txPowerDbm: Number(e.target.value) || 18,
                                      })
                                    }
                                    className="input input-sm input-num"
                                    style={{
                                      width: 48,
                                      color: "#34d399",
                                      fontWeight: 600,
                                    }}
                                  />
                                  <span>dBm</span>
                                </label>

                                <span>
                                  Gain{" "}
                                  <strong style={{ color: "#e2e8f0" }}>
                                    +{radioSpec?.gainDbi} dBi
                                  </strong>
                                </span>

                                <span style={{ color: "#fbbf24" }}>
                                  EIRP{" "}
                                  <strong>
                                    +
                                    {(ap.txPowerDbm ?? 20) +
                                      (radioSpec?.gainDbi ?? 4.5)}
                                  </strong>
                                </span>
                              </div>

                              {/* Directional Azimuth Slider if NB-60D is selected */}
                              {isDirectional && (
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    paddingTop: 2,
                                    fontSize: 11,
                                  }}
                                >
                                  <span
                                    className="tabular-nums"
                                    style={{ color: "#38bdf8", whiteSpace: "nowrap" }}
                                  >
                                    Beam ({ap.azimuthDeg ?? 0}&deg;)
                                  </span>
                                  <input
                                    type="range"
                                    min="0"
                                    max="359"
                                    value={ap.azimuthDeg ?? 0}
                                    onChange={(e) =>
                                      handleUpdateAp(ap.id, {
                                        azimuthDeg: Number(e.target.value),
                                      })
                                    }
                                    style={{
                                      flex: 1,
                                      accentColor: "#38bdf8",
                                    }}
                                  />
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* TAB 3: CUSTOM WALL SPECIFICATIONS CATALOG */}
            {sidebarTab === "catalog" && (
              <>
                <div className="panel-header">
                  <span className="panel-title">
                    Wall Specifications ({wallSpecs.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAddSpecModal((prev) => !prev)}
                    className={`btn btn-xs ${
                      showAddSpecModal ? "btn-secondary" : "btn-accent-subtle"
                    }`}
                  >
                    {showAddSpecModal ? (
                      <>
                        <X size={11} />
                        <span>Cancel</span>
                      </>
                    ) : (
                      <>
                        <Plus size={12} />
                        <span>New Spec</span>
                      </>
                    )}
                  </button>
                </div>

                {showAddSpecModal && (
                  <form
                    onSubmit={handleCreateCustomSpec}
                    className="card"
                    style={{
                      background: "#131c2e",
                      borderColor: "rgba(56, 189, 248, 0.35)",
                    }}
                  >
                    <label className="field-label">
                      <span>Specification Name</span>
                      <input
                        type="text"
                        placeholder="Wall Spec Name"
                        value={newSpecForm.name}
                        onChange={(e) =>
                          setNewSpecForm({
                            ...newSpecForm,
                            name: e.target.value,
                          })
                        }
                        className="input input-sm"
                        required
                      />
                    </label>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: 6,
                      }}
                    >
                      <label className="field-label">
                        <span>Thick (m)</span>
                        <input
                          type="number"
                          step="0.02"
                          value={newSpecForm.thicknessM}
                          onChange={(e) =>
                            setNewSpecForm({
                              ...newSpecForm,
                              thicknessM: e.target.value,
                            })
                          }
                          className="input input-sm tabular-nums"
                        />
                      </label>
                      <label className="field-label">
                        <span>Height (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={newSpecForm.heightM}
                          onChange={(e) =>
                            setNewSpecForm({
                              ...newSpecForm,
                              heightM: e.target.value,
                            })
                          }
                          className="input input-sm tabular-nums"
                        />
                      </label>
                      <label className="field-label">
                        <span>5GHz dB</span>
                        <input
                          type="number"
                          step="1"
                          value={newSpecForm.loss5}
                          onChange={(e) =>
                            setNewSpecForm({
                              ...newSpecForm,
                              loss5: e.target.value,
                            })
                          }
                          className="input input-sm tabular-nums"
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-sm"
                      style={{ width: "100%" }}
                    >
                      Save Custom Wall Spec
                    </button>
                  </form>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {wallSpecs.map((spec, idx) => {
                    const usageCount = walls.filter(
                      (w) => w.specId === spec.specId
                    ).length;
                    return (
                      <div key={spec.specId} className="card">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 7,
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#f8fafc",
                              minWidth: 0,
                            }}
                          >
                            <span
                              style={{
                                width: 10,
                                height: 10,
                                borderRadius: 2,
                                background: spec.color,
                                flexShrink: 0,
                              }}
                            />
                            <span
                              style={{
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {spec.name}
                            </span>
                          </span>
                          <span
                            className="tabular-nums"
                            style={{
                              fontSize: 10.5,
                              color: "#94a3b8",
                              background: "#162033",
                              padding: "1px 6px",
                              borderRadius: 999,
                              flexShrink: 0,
                            }}
                          >
                            {usageCount} {usageCount === 1 ? "wall" : "walls"}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            fontSize: 11,
                            color: "#94a3b8",
                          }}
                        >
                          <label
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            <span>{rfBand} Loss:</span>
                            <input
                              type="number"
                              step="0.5"
                              value={spec.attenuationDb[rfBand]}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setWallSpecs((prev) =>
                                  prev.map((s, i) =>
                                    i === idx
                                      ? {
                                          ...s,
                                          attenuationDb: {
                                            ...s.attenuationDb,
                                            [rfBand]: val,
                                          },
                                        }
                                      : s
                                  )
                                );
                              }}
                              className="input input-sm input-num"
                              style={{
                                width: 50,
                                color: "#fbbf24",
                                fontWeight: 600,
                              }}
                            />
                            <span>dB</span>
                          </label>

                          <label
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            <span>Height:</span>
                            <input
                              type="number"
                              step="0.1"
                              value={spec.heightM}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 2.5;
                                setWallSpecs((prev) =>
                                  prev.map((s, i) =>
                                    i === idx ? { ...s, heightM: val } : s
                                  )
                                );
                              }}
                              className="input input-sm input-num"
                              style={{
                                width: 48,
                                color: "#38bdf8",
                                fontWeight: 600,
                              }}
                            />
                            <span>m</span>
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </aside>

        {/* CENTER / RIGHT: RF TOOLBAR + QUICK WALL BAR (WHEN SIDEBAR COLLAPSED) + 2D/3D VIEWPORTS */}
        <main className="workspace-main">
          {/* RF & CANVAS SUB-TOOLBAR */}
          <div className="rf-toolbar">
            <div className="rf-toolbar-group">
              {sidebarCollapsed && (
                <>
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed(false)}
                    className="btn btn-sm btn-secondary"
                    title="Expand inspector sidebar"
                  >
                    <PanelLeftOpen size={13} />
                    <span>Inspector</span>
                  </button>
                  <div className="header-divider" />
                </>
              )}

              {/* Progressive Multi-Story Control when only 1 floor exists */}
              {floors.length === 1 && (
                <>
                  <div className="popover-anchor" ref={addFloorPopoverRef}>
                    <button
                      type="button"
                      onClick={() => setShowAddFloorPopover((prev) => !prev)}
                      className={`btn btn-sm ${
                        showAddFloorPopover ? "btn-accent-subtle" : "btn-secondary"
                      }`}
                      title="Add upper stories to simulate a multi-story building"
                    >
                      <Building2 size={12} />
                      <span>Floor 1</span>
                      <Plus size={11} />
                    </button>

                    {showAddFloorPopover && (
                      <div
                        className="popover-panel popover-panel-left"
                        role="dialog"
                        aria-label="Add floor options"
                        style={{ width: 220, padding: 8, gap: 6 }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddFloorPopover(false);
                            handleDuplicateFloor();
                          }}
                          className="btn btn-sm btn-success-subtle"
                          style={{ justifyContent: "flex-start" }}
                        >
                          <CopyPlus size={13} />
                          <span>Duplicate as Floor 2</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddFloorPopover(false);
                            handleAddBlankFloor();
                          }}
                          className="btn btn-sm btn-secondary"
                          style={{ justifyContent: "flex-start" }}
                        >
                          <Plus size={13} />
                          <span>Add Blank Floor 2</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="header-divider" />
                </>
              )}

              {/* Undo / Redo */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={undoStack.length === 0}
                  className="icon-btn"
                  title="Undo (Ctrl+Z)"
                  aria-label="Undo"
                >
                  <Undo2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoStack.length === 0}
                  className="icon-btn"
                  title="Redo (Ctrl+Y)"
                  aria-label="Redo"
                >
                  <Redo2 size={14} />
                </button>
              </div>

              <div className="header-divider" />

              {/* Frequency Band Switcher */}
              <div className="segmented" role="group" aria-label="Wi-Fi RF Band">
                {["2.4GHz", "5GHz", "6GHz"].map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setRfBand(band)}
                    className={`segmented-item tabular-nums ${
                      rfBand === band ? "active-success" : ""
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowHeatmap((prev) => !prev)}
                className={`btn btn-sm ${
                  showHeatmap ? "btn-success-subtle" : "btn-secondary"
                }`}
                aria-pressed={showHeatmap}
                title="Toggle live RF propagation heatmap overlay"
              >
                <Flame size={12} />
                <span>Heatmap</span>
              </button>

              <div className="header-divider" />

              {/* RF Optimization & Advisor */}
              <button
                type="button"
                onClick={handleAutoOptimizeAps}
                className="btn btn-sm btn-accent-subtle"
                title="Auto-Optimize AP placement for maximum floor coverage and signal strength"
              >
                <Wand2 size={12} />
                <span>Optimize</span>
              </button>

              <button
                type="button"
                onClick={handleOpenRfAdvisor}
                className={`btn btn-sm ${
                  needsRfAttention ? "btn-warn-subtle" : "btn-secondary"
                }`}
                title={
                  needsRfAttention
                    ? "Coverage or signal strength can be improved — open RF Advisor for AP sizing & placement recommendations"
                    : "Open RF Advisor to evaluate AP count and speed targets"
                }
              >
                {needsRfAttention ? (
                  <AlertTriangle size={12} />
                ) : (
                  <Activity size={12} />
                )}
                <span>RF Advisor</span>
              </button>

              {lowConfidenceWallsCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const firstFlagged = lowConfidenceWalls[0];
                    if (firstFlagged) {
                      setSidebarCollapsed(false);
                      handleSelectWall(firstFlagged.id);
                    }
                  }}
                  className="btn btn-xs btn-warn-subtle"
                  title="Jump to first low-confidence wall in Wall Inspector"
                >
                  <AlertTriangle size={11} />
                  <span className="tabular-nums">{lowConfidenceWallsCount} flagged</span>
                </button>
              )}
            </div>

            {/* Compact Coverage Meter with Hover Breakdown */}
            <div className="coverage-meter-wrap" tabIndex={0}>
              <div className="coverage-meter" aria-label="Floor Wi-Fi coverage summary">
                <div className="coverage-bar" aria-hidden="true">
                  <div
                    style={{
                      width: `${stats.goodPercent}%`,
                      background: "#10b981",
                    }}
                  />
                  <div
                    style={{
                      width: `${stats.fairPercent}%`,
                      background: "#f59e0b",
                    }}
                  />
                  <div
                    style={{
                      width: `${stats.deadZonePercent}%`,
                      background: "#ef4444",
                    }}
                  />
                </div>
                <span className="kpi-val tabular-nums" style={{ color: "#34d399" }}>
                  {stats.goodPercent}% Good
                </span>
              </div>

              <div className="coverage-popover tabular-nums">
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#f8fafc",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{rfBand} Coverage Breakdown</span>
                  <span style={{ color: "#38bdf8" }}>{stats.avgRssiDbm} dBm avg</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="kpi-pill">
                      <span className="kpi-dot" style={{ background: "#10b981" }} />
                      Good (&ge; -65 dBm)
                    </span>
                    <strong style={{ color: "#34d399" }}>{stats.goodPercent}%</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="kpi-pill">
                      <span className="kpi-dot" style={{ background: "#f59e0b" }} />
                      Fair (-65 to -75 dBm)
                    </span>
                    <strong style={{ color: "#fbbf24" }}>{stats.fairPercent}%</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="kpi-pill">
                      <span className="kpi-dot" style={{ background: "#ef4444" }} />
                      Weak (&lt; -75 dBm)
                    </span>
                    <strong style={{ color: "#f87171" }}>{stats.deadZonePercent}%</strong>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: "1px solid #1f2937",
                    paddingTop: 7,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 10.5,
                    color: "#94a3b8",
                  }}
                >
                  <span>-85 dBm</span>
                  <div
                    style={{
                      flex: 1,
                      height: 6,
                      margin: "0 8px",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, #b91c1c, #f97316, #facc15, #10b981)",
                    }}
                  />
                  <span>-40 dBm</span>
                </div>
              </div>
            </div>
          </div>

          {/* SLIM QUICK WALL TYPE SWITCHER BAR (Shown only when sidebar is collapsed) */}
          {selectedWall && sidebarCollapsed && (
            <div className="wall-quick-bar">
              <div className="wall-quick-specs">
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: "#38bdf8",
                    background: "rgba(56, 189, 248, 0.12)",
                    border: "1px solid rgba(56, 189, 248, 0.25)",
                    padding: "2px 7px",
                    borderRadius: 4,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {selectedWall.id}
                </span>

                {wallSpecs.map((spec) => {
                  const isCurrent = selectedWall.specId === spec.specId;
                  return (
                    <button
                      key={spec.specId}
                      type="button"
                      onClick={() =>
                        handleUpdateWall(selectedWall.id, {
                          specId: spec.specId,
                        })
                      }
                      title={`${spec.name} (${spec.thicknessM}m × ${spec.heightM}m, -${spec.attenuationDb[rfBand]} dB @ ${rfBand})`}
                      className={`wall-chip ${isCurrent ? "active" : ""}`}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 2,
                          background: spec.color,
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                      <span className="wall-chip-label">
                        {getQuickSpecLabel(spec)}
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ color: "#fbbf24", fontSize: 10 }}
                      >
                        -{spec.attenuationDb[rfBand]}dB
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexShrink: 0,
                }}
              >
                <label className="checkbox-pill" style={{ fontSize: 11 }}>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedWall.hasDoor)}
                    onChange={(e) =>
                      handleUpdateWall(selectedWall.id, {
                        hasDoor: e.target.checked,
                        hasWindow: e.target.checked
                          ? false
                          : selectedWall.hasWindow,
                      })
                    }
                  />
                  <span>Door</span>
                </label>

                <label className="checkbox-pill" style={{ fontSize: 11 }}>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedWall.hasWindow)}
                    onChange={(e) =>
                      handleUpdateWall(selectedWall.id, {
                        hasWindow: e.target.checked,
                        hasDoor: e.target.checked
                          ? false
                          : selectedWall.hasDoor,
                      })
                    }
                  />
                  <span>Window</span>
                </label>

                <button
                  type="button"
                  onClick={() => handleDeleteWall(selectedWall.id)}
                  className="icon-btn icon-btn-danger"
                  title="Delete selected wall"
                  aria-label="Delete selected wall"
                >
                  <Trash2 size={13} />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedWallId(null)}
                  className="icon-btn"
                  title="Deselect wall"
                  aria-label="Deselect wall"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          )}

          {/* 2D AND/OR 3D VIEWPORT */}
          <div
            ref={splitContainerRef}
            style={{ flex: 1, display: "flex", minHeight: 0, overflow: "hidden" }}
          >
            {(viewMode === "split" || viewMode === "2d") && (
              <div
                style={{
                  flex: viewMode === "split" ? `0 0 ${splitRatio * 100}%` : 1,
                  minWidth: 0,
                  height: "100%",
                  position: "relative",
                }}
              >
                <FloorPlan2DEditor
                  walls={walls}
                  wallSpecs={wallSpecs}
                  accessPoints={accessPoints}
                  otherFloors={otherFloorsForActive}
                  currentFloorIndex={safeFloorIndex}
                  currentElevationM={safeFloorIndex * 3.4}
                  slabAttenuationDb={slabAttenuationDb}
                  apCatalog={ENTERPRISE_AP_CATALOG}
                  rfBand={rfBand}
                  widthMeters={widthMeters}
                  heightMeters={heightMeters}
                  rooms={rooms}
                  floorPlanDataUrl={floorPlanDataUrl}
                  heatmapDataUrl={heatmapDataUrl}
                  showHeatmap={showHeatmap}
                  selectedWallId={selectedWallId}
                  onSelectWall={handleSelectWall}
                  selectedApId={selectedApId}
                  onSelectAp={handleSelectAp}
                  onUpdateWall={handleUpdateWall}
                  onAddWall={handleAddWall}
                  onUpdateAp={handleUpdateAp}
                  onAddAp={handleAddAp}
                  onDeleteAp={handleDeleteAp}
                  activeTool={activeTool}
                  onSelectTool={setActiveTool}
                  defaultDrawSpecId={defaultDrawSpecId}
                />
              </div>
            )}

            {viewMode === "split" && (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize 2D and 3D panes"
                title="Drag to resize panes · Double-click to reset 50/50"
                className={`split-resizer ${isDraggingSplit ? "dragging" : ""}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  setIsDraggingSplit(true);
                }}
                onDoubleClick={() => setSplitRatio(0.5)}
              />
            )}

            {(viewMode === "split" || viewMode === "3d") && (
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: "100%",
                  position: "relative",
                }}
              >
                <FloorPlan3DViewer
                  floors={floorsWithHeatmaps}
                  activeFloorIndex={safeFloorIndex}
                  otherFloors={otherFloorsForActive}
                  slabAttenuationDb={slabAttenuationDb}
                  walls={walls}
                  wallSpecs={wallSpecs}
                  accessPoints={accessPoints}
                  apCatalog={ENTERPRISE_AP_CATALOG}
                  rfBand={rfBand}
                  rooms={rooms}
                  floorPlanDataUrl={floorPlanDataUrl}
                  heatmapDataUrl={heatmapDataUrl}
                  showHeatmap={showHeatmap}
                  widthMeters={widthMeters}
                  heightMeters={heightMeters}
                  selectedWallId={selectedWallId}
                  onSelectWall={handleSelectWall}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* FLOATING TOAST NOTIFICATIONS */}
      {statusBanner && (
        <div className="toast-container" role="status" aria-live="polite">
          <div className={`toast-card toast-${statusBanner.type || "info"}`}>
            {statusBanner.type === "loading" ? (
              <Loader2 size={15} color="#38bdf8" className="spin" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : statusBanner.type === "success" ? (
              <CheckCircle2 size={15} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : statusBanner.type === "error" ? (
              <AlertCircle size={15} color="#f87171" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Info size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <span style={{ flex: 1 }}>{statusBanner.text}</span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="icon-btn"
              style={{ width: 20, height: 20, flexShrink: 0 }}
              title="Dismiss notification"
              aria-label="Dismiss notification"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {/* AI RF COVERAGE & SPEED ADVISOR MODAL */}
      <RfAdvisorModal
        report={advisorReport}
        rfBand={rfBand}
        currentApCount={accessPoints.length}
        onApplyPlan={handleApplyAdvisorPlan}
        onClose={() => setAdvisorReport(null)}
      />

      {/* MULTI-FLOOR BLUEPRINT SHEET CROPPER MODAL */}
      {pendingSheetUpload && (
        <BlueprintSheetCropperModal
          sheetDataUrl={pendingSheetUpload.dataUrl}
          sheetFileName={pendingSheetUpload.fileName}
          onConfirmCrops={handleBuildMultiStoryFromCrops}
          onUseWholeImage={handleUseWholeUploadedImage}
          onClose={() => setPendingSheetUpload(null)}
        />
      )}
    </div>
  );
}
