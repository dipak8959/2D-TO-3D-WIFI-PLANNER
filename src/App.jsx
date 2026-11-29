import React, { useEffect, useMemo, useRef, useState } from "react";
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
  const [selectedWallId, setSelectedWallId] = useState("w_mdf_right");
  const [activeTool, setActiveTool] = useState("select"); // "select" | "draw_wall" | "add_ap"
  const [defaultDrawSpecId, setDefaultDrawSpecId] = useState("int_drywall");
  const [viewMode, setViewMode] = useState("split"); // "split" | "2d" | "3d"

  // Wi-Fi RF Simulation State
  const [rfBand, setRfBand] = useState("5GHz");
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [advisorReport, setAdvisorReport] = useState(null);
  const [pendingSheetUpload, setPendingSheetUpload] = useState(null);

  // Gemini Vision API State
  const [geminiModel, setGeminiModel] = useState("gemini-3.8-flash");
  const [apiKey, setApiKey] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusBanner, setStatusBanner] = useState({
    type: "info",
    text: "Move your cursor anywhere over the 2D or 3D floor plan to inspect live RSSI (dBm), SNR, Serving AP, and Multi-Wall Link Budget!",
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    const pngUrl = renderArchitecturalFloorPlanPng(initialPlan);
    setFloors((prev) =>
      prev.map((f, i) => (i === 0 ? { ...f, floorPlanDataUrl: pngUrl } : f))
    );
  }, []);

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

  // Multi-Story Floor Management Handlers
  const handleDuplicateFloor = () => {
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
    setStatusBanner({
      type: "success",
      text: `Added ${newFloor.name} (duplicated from ${activeFloor.name})! Use Stacked / Exploded View in the 3D pane to inspect all ${nextNum} stories.`,
    });
  };

  const handleAddBlankFloor = () => {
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
    setStatusBanner({
      type: "info",
      text: `Created blank ${newFloor.name}. Upload a 2D floor plan image for this story or place APs (inter-floor signal bleed from Floor ${nextNum - 1} is already visible!).`,
    });
  };

  const handleDeleteFloor = (idxToDelete) => {
    if (floors.length <= 1) return;
    setFloors((prev) =>
      prev
        .filter((_, idx) => idx !== idxToDelete)
        .map((f, idx) => ({ ...f, name: `Floor ${idx + 1}` }))
    );
    setActiveFloorIndex((prev) => Math.max(0, Math.min(prev, floors.length - 2)));
    setSelectedWallId(null);
  };

  const selectedWall = useMemo(
    () => walls.find((w) => w.id === selectedWallId) || null,
    [walls, selectedWallId]
  );

  const lowConfidenceWallsCount = useMemo(
    () => walls.filter((w) => (w.confidence ?? 1) < 0.75).length,
    [walls]
  );

  const handleUpdateWall = (wallId, patch) => {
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
    setWalls((prev) => prev.filter((w) => w.id !== wallId));
    if (selectedWallId === wallId) setSelectedWallId(null);
  };

  const handleAddWall = (newWall) => {
    setWalls((prev) => [...prev, newWall]);
    setSelectedWallId(newWall.id);
    setActiveTool("select");
  };

  const handleUpdateAp = (apId, patch) => {
    setAccessPoints((prev) =>
      prev.map((ap) => (ap.id === apId ? { ...ap, ...patch } : ap))
    );
  };

  const handleAddAp = (newAp) => {
    setAccessPoints((prev) => [...prev, newAp]);
    setActiveTool("select");
  };

  const handleDeleteAp = (apId) => {
    setAccessPoints((prev) => prev.filter((ap) => ap.id !== apId));
  };

  const handleAutoOptimizeAps = () => {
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
      text: `Auto-Optimized ${optimized.length} APs for ${rfBand}: Good Coverage (≥ -65 dBm) ${prevGood}% → ${nextResult.stats.goodPercent}% | Avg Signal: ${prevAvg} dBm → ${nextResult.stats.avgRssiDbm} dBm | Dead Zones: ${nextResult.stats.deadZonePercent}%`,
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
    setAccessPoints(plan.accessPoints);
    setAdvisorReport(null);
    setStatusBanner({
      type: "success",
      text: `Applied "${plan.title}": ${plan.accessPoints.length} APs deployed • Good Coverage: ${plan.stats.goodPercent}% • Worst Spot: ${plan.stats.minRssiDbm} dBm • Avg PHY Speed: ~${plan.stats.avgPhyMbps} Mbps!`,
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
      setSelectedWallId(data.walls?.[0]?.id || null);

      setStatusBanner({
        type: "success",
        text: `Local CV Auto-Detector extracted ${data.walls?.length || 0} wall segments from "${label}", assigned Custom Wall Specs by stroke thickness & perimeter hull, and extruded to 3D (Zero API key used)!`,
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
      setSelectedWallId(extractedFloors[0]?.walls?.[0]?.id || null);
      setStatusBanner({
        type: "success",
        text: `Built a ${extractedFloors.length}-Story 3D Building from your blueprint sheet! Switch between Floor tabs above or use Stacked / Exploded View in 3D.`,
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
            sku: ap.sku || (i === 0 ? "AP5010" : "AP4000"),
            azimuthDeg: 0,
          }))
        );
      }
      if (data.estimatedWidthMeters) setWidthMeters(data.estimatedWidthMeters);
      if (data.estimatedHeightMeters)
        setHeightMeters(data.estimatedHeightMeters);
      if (data.scaleReasoning) setScaleReasoning(data.scaleReasoning);
      setSelectedWallId(data.walls?.[0]?.id || null);

      setStatusBanner({
        type: "success",
        text: `Gemini Vision (${geminiModel}) extracted ${data.walls?.length || 0} wall segments, matched them to your Custom Wall Specs, and placed ${data.recommendedAccessPoints?.length || 0} Wi-Fi APs!`,
      });
    } catch (err) {
      setStatusBanner({
        type: "error",
        text: `${err.message} (Tip: Enter your GEMINI_API_KEY in the top bar to run live Gemini Vision inference on any image, or test interactive editing on the loaded floor plan.)`,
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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100vw",
        height: "100vh",
        background: "#0b0f19",
        color: "#f8fafc",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* TOP ENTERPRISE HEADER */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 18px",
          background: "#111827",
          borderBottom: "1px solid #1e293b",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: "linear-gradient(135deg, #7c3aed, #0ea5e9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 15,
              color: "#ffffff",
            }}
          >
            3D
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: -0.2 }}>
              Enterprise 2D-to-3D Floor Plan & Wi-Fi Planner
            </div>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>
              Gemini Vision Wall Spec Extraction • Enterprise AP RF Profiles • Live Cursor Signal Probe
            </div>
          </div>
        </div>

        {/* Gemini Vision Controls */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              ...btnPrimaryStyle,
              background: "linear-gradient(135deg, #059669, #10b981)",
            }}
          >
            Upload Custom 2D Floor Plan
          </button>

          <button
            onClick={() =>
              floorPlanDataUrl &&
              runLocalCvExtraction(floorPlanDataUrl, "Floor Plan")
            }
            disabled={isAnalyzing}
            style={btnSecondaryStyle}
            title="Runs 100% in browser using adaptive thresholding & line-thickness scanning without any API key"
          >
            Auto-Detect Walls (No API Key)
          </button>

          <input
            type="password"
            placeholder="GEMINI_API_KEY (Optional AI Scan)"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            style={{
              background: "#0f172a",
              border: "1px solid #334155",
              color: "#f8fafc",
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              width: 215,
            }}
          />

          <select
            value={geminiModel}
            onChange={(e) => setGeminiModel(e.target.value)}
            style={selectStyle}
          >
            <option value="gemini-3.8-flash">gemini-3.8-flash (Fast)</option>
            <option value="gemini-4-argon">gemini-4-argon (Reasoning)</option>
            <option value="gemini-4-carbon">gemini-4-carbon (Max Accuracy)</option>
          </select>

          <button
            onClick={handleRunGeminiVision}
            disabled={isAnalyzing}
            style={{
              ...btnPrimaryStyle,
              opacity: isAnalyzing ? 0.65 : 1,
            }}
          >
            {isAnalyzing
              ? "Analyzing..."
              : "Gemini Vision Scan (API Key)"}
          </button>

          {/* View Mode Switcher */}
          <div
            style={{
              display: "flex",
              background: "#0f172a",
              padding: 3,
              borderRadius: 7,
              border: "1px solid #334155",
            }}
          >
            {[
              { id: "split", label: "Split 2D + 3D" },
              { id: "2d", label: "2D Editor" },
              { id: "3d", label: "3D View" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setViewMode(m.id)}
                style={{
                  border: "none",
                  background: viewMode === m.id ? "#2563eb" : "transparent",
                  color: viewMode === m.id ? "#ffffff" : "#94a3b8",
                  padding: "5px 10px",
                  borderRadius: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* STATUS BANNER */}
      {statusBanner && (
        <div
          style={{
            padding: "7px 18px",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background:
              statusBanner.type === "error"
                ? "rgba(185, 28, 28, 0.25)"
                : statusBanner.type === "success"
                ? "rgba(5, 150, 105, 0.25)"
                : "rgba(30, 58, 138, 0.35)",
            borderBottom: "1px solid #1e293b",
            color: "#e2e8f0",
          }}
        >
          <span>{statusBanner.text}</span>
          {lowConfidenceWallsCount > 0 && (
            <span
              style={{
                background: "#ea580c",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: 99,
                fontWeight: 700,
                fontSize: 11,
              }}
            >
              {lowConfidenceWallsCount} wall(s) flagged for review
            </span>
          )}
        </div>
      )}

      {/* MULTI-STORY BUILDING FLOOR MANAGER BAR */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 18px",
          background: "#0d1322",
          borderBottom: "1px solid #1e293b",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#94a3b8",
              marginRight: 4,
            }}
          >
            Building Stories ({floors.length}):
          </span>

          {floorsWithHeatmaps.map((f, idx) => {
            const isActive = idx === safeFloorIndex;
            return (
              <div
                key={f.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: isActive ? "#1d4ed8" : "#1e293b",
                  border: isActive ? "1px solid #60a5fa" : "1px solid #334155",
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => {
                    setActiveFloorIndex(idx);
                    setSelectedWallId(null);
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: isActive ? "#ffffff" : "#cbd5e1",
                    padding: "4px 10px",
                    fontSize: 11.5,
                    fontWeight: isActive ? 700 : 600,
                    cursor: "pointer",
                  }}
                >
                  {f.name}{" "}
                  <span style={{ opacity: 0.8, fontSize: 10.5 }}>
                    ({f.accessPoints.length} AP • {f.stats.goodPercent}%)
                  </span>
                </button>
                {floors.length > 1 && (
                  <button
                    onClick={() => handleDeleteFloor(idx)}
                    title={`Delete ${f.name}`}
                    style={{
                      background: "rgba(0,0,0,0.2)",
                      border: "none",
                      borderLeft: "1px solid rgba(255,255,255,0.12)",
                      color: "#fca5a5",
                      padding: "4px 6px",
                      fontSize: 11,
                      cursor: "pointer",
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}

          <button
            onClick={handleDuplicateFloor}
            style={{
              background: "#0f766e",
              border: "1px solid #14b8a6",
              color: "#ffffff",
              padding: "4px 9px",
              borderRadius: 6,
              fontSize: 11.5,
              fontWeight: 700,
              cursor: "pointer",
            }}
            title="Duplicate active floor as the next story above"
          >
            + Duplicate Floor
          </button>

          <button
            onClick={handleAddBlankFloor}
            style={{
              background: "#1e293b",
              border: "1px solid #475569",
              color: "#e2e8f0",
              padding: "4px 9px",
              borderRadius: 6,
              fontSize: 11.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
            title="Add a blank upper story ready to upload a new 2D floor plan"
          >
            + Blank Floor
          </button>
        </div>

        {/* Inter-Floor Slab Material & Bleed Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11.5 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, color: "#94a3b8" }}>
            <span>Floor Slab:</span>
            <select
              value={slabSpecId}
              onChange={(e) => setSlabSpecId(e.target.value)}
              style={{
                background: "#0f172a",
                border: "1px solid #334155",
                color: "#facc15",
                padding: "3px 7px",
                borderRadius: 5,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {FLOOR_SLAB_SPECS.map((s) => (
                <option key={s.slabId} value={s.slabId}>
                  {s.name} (-{s.attenuationDb[rfBand]} dB)
                </option>
              ))}
            </select>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              color: "#cbd5e1",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={enableInterFloorRf}
              onChange={(e) => setEnableInterFloorRf(e.target.checked)}
            />
            Inter-Floor 3D RF Bleed
          </label>
        </div>
      </div>

      {/* MAIN WORKSPACE */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* LEFT SIDEBAR: CUSTOM WALL SPECS & AP CATALOG */}
        <aside
          style={{
            width: 360,
            background: "#111827",
            borderRight: "1px solid #1e293b",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            padding: 14,
            gap: 14,
          }}
        >
          {/* 1. ACCESS POINTS MANAGER */}
          <div
            style={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                color: "#34d399",
                marginBottom: 8,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Wi-Fi Access Points ({accessPoints.length})</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={handleAutoOptimizeAps}
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                    border: "none",
                    color: "#fff",
                    padding: "3px 8px",
                    borderRadius: 5,
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                  title="Automatically reposition all APs for maximum floor coverage and signal strength"
                >
                  Auto-Optimize
                </button>
                <button
                  onClick={() => setActiveTool("add_ap")}
                  style={{
                    background: "#059669",
                    border: "none",
                    color: "#fff",
                    padding: "3px 8px",
                    borderRadius: 5,
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  + Place AP
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {accessPoints.map((ap) => {
                const skuProfile =
                  ENTERPRISE_AP_CATALOG.find((s) => s.sku === ap.sku) ||
                  ENTERPRISE_AP_CATALOG[2];
                const radioSpec = skuProfile.radios[rfBand];
                const isDirectional =
                  skuProfile.pattern?.type === "directional";

                return (
                  <div
                    key={ap.id}
                    style={{
                      background: "#111827",
                      border: "1px solid #1e293b",
                      padding: "8px 10px",
                      borderRadius: 7,
                      fontSize: 11,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <strong style={{ color: "#f8fafc", fontSize: 12 }}>
                        {ap.name}
                      </strong>
                      <button
                        onClick={() => handleDeleteAp(ap.id)}
                        style={{
                          background: "transparent",
                          border: "1px solid #475569",
                          color: "#94a3b8",
                          borderRadius: 4,
                          padding: "2px 6px",
                          fontSize: 10,
                          cursor: "pointer",
                        }}
                      >
                        Remove
                      </button>
                    </div>

                    {/* AP SKU Selector */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ color: "#94a3b8", width: 38 }}>Model:</span>
                      <select
                        value={ap.sku || "AP5010"}
                        onChange={(e) => {
                          const nextSku = e.target.value;
                          const nextProfile = ENTERPRISE_AP_CATALOG.find(
                            (s) => s.sku === nextSku
                          );
                          handleUpdateAp(ap.id, {
                            sku: nextSku,
                            txPowerDbm:
                              nextProfile?.radios?.[rfBand]?.defaultTxDbm ?? 20,
                          });
                        }}
                        style={{
                          flex: 1,
                          background: "#0f172a",
                          border: "1px solid #334155",
                          color: "#38bdf8",
                          padding: "4px 6px",
                          borderRadius: 5,
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      >
                        {ENTERPRISE_AP_CATALOG.map((sku) => (
                          <option key={sku.sku} value={sku.sku}>
                            {sku.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* TX Power + Antenna Gain summary */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        color: "#94a3b8",
                      }}
                    >
                      <label>
                        TX (dBm):{" "}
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
                          style={{
                            width: 44,
                            background: "#0f172a",
                            border: "1px solid #334155",
                            color: "#34d399",
                            borderRadius: 4,
                            padding: "2px 4px",
                            fontSize: 11,
                          }}
                        />
                      </label>
                      <span>
                        Gain: <strong>+{radioSpec?.gainDbi} dBi</strong>
                      </span>
                      <span style={{ color: "#facc15" }}>
                        EIRP:{" "}
                        <strong>
                          +{(ap.txPowerDbm ?? 20) + (radioSpec?.gainDbi ?? 4.5)}{" "}
                          dBm
                        </strong>
                      </span>
                    </div>

                    {/* Directional Azimuth Slider if AP5050D is selected */}
                    {isDirectional && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          paddingTop: 2,
                        }}
                      >
                        <span style={{ color: "#38bdf8" }}>
                          Beam Angle ({ap.azimuthDeg ?? 0}°):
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
                          style={{ flex: 1 }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. SELECTED WALL CORRECTION PANEL */}
          <div
            style={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                color: "#38bdf8",
                marginBottom: 8,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Selected Wall Inspector</span>
              {selectedWall && (
                <span style={{ color: "#94a3b8" }}>ID: {selectedWall.id}</span>
              )}
            </div>

            {selectedWall ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    fontSize: 12,
                    color: "#cbd5e1",
                    background: "#1e293b",
                    padding: "8px 10px",
                    borderRadius: 6,
                    lineHeight: 1.4,
                  }}
                >
                  <div>
                    <strong>AI Confidence:</strong>{" "}
                    <span
                      style={{
                        color:
                          (selectedWall.confidence ?? 1) < 0.75
                            ? "#fb923c"
                            : "#34d399",
                        fontWeight: 700,
                      }}
                    >
                      {Math.round((selectedWall.confidence ?? 1) * 100)}%
                    </span>
                  </div>
                  <div style={{ marginTop: 4, fontSize: 11, color: "#94a3b8" }}>
                    {selectedWall.reason}
                  </div>
                </div>

                <div style={{ fontSize: 12, fontWeight: 600 }}>
                  Assign / Correct Custom Wall Spec:
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {wallSpecs.map((spec) => {
                    const active = selectedWall.specId === spec.specId;
                    return (
                      <button
                        key={spec.specId}
                        onClick={() =>
                          handleUpdateWall(selectedWall.id, {
                            specId: spec.specId,
                          })
                        }
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "8px 10px",
                          borderRadius: 7,
                          border: active
                            ? `2px solid ${spec.color}`
                            : "1px solid #334155",
                          background: active
                            ? "rgba(56, 189, 248, 0.14)"
                            : "#111827",
                          color: "#f8fafc",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: 3,
                              background: spec.color,
                              display: "inline-block",
                            }}
                          />
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>
                              {spec.name}
                            </div>
                            <div style={{ fontSize: 10, color: "#94a3b8" }}>
                              {spec.thicknessM}m thick × {spec.heightM}m high
                            </div>
                          </div>
                        </div>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#facc15",
                          }}
                        >
                          -{spec.attenuationDb[rfBand]} dB
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 4,
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 11.5,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(selectedWall.hasDoor)}
                      onChange={(e) =>
                        handleUpdateWall(selectedWall.id, {
                          hasDoor: e.target.checked,
                          hasWindow: e.target.checked ? false : selectedWall.hasWindow,
                        })
                      }
                    />
                    Doorway
                  </label>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 11.5,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(selectedWall.hasWindow)}
                      onChange={(e) =>
                        handleUpdateWall(selectedWall.id, {
                          hasWindow: e.target.checked,
                          hasDoor: e.target.checked ? false : selectedWall.hasDoor,
                        })
                      }
                    />
                    Window
                  </label>
                  <button
                    onClick={() => handleDeleteWall(selectedWall.id)}
                    style={{
                      background: "rgba(239, 68, 68, 0.18)",
                      border: "1px solid #ef4444",
                      color: "#fca5a5",
                      padding: "4px 10px",
                      borderRadius: 5,
                      fontSize: 11,
                      cursor: "pointer",
                    }}
                  >
                    Delete Wall
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 12, color: "#94a3b8" }}>
                Click any wall segment in the 2D or 3D view to inspect Gemini's
                classification or override its Custom Wall Spec.
              </div>
            )}
          </div>

          {/* 3. CUSTOM WALL SPECIFICATIONS CATALOG */}
          <div
            style={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#cbd5e1",
                }}
              >
                Custom Wall Catalog ({wallSpecs.length})
              </span>
              <button
                onClick={() => setShowAddSpecModal(!showAddSpecModal)}
                style={{
                  background: "#1e293b",
                  border: "1px solid #475569",
                  color: "#38bdf8",
                  padding: "3px 8px",
                  borderRadius: 5,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                + New Spec
              </button>
            </div>

            {showAddSpecModal && (
              <form
                onSubmit={handleCreateCustomSpec}
                style={{
                  background: "#1e293b",
                  padding: 10,
                  borderRadius: 8,
                  marginBottom: 10,
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  fontSize: 12,
                }}
              >
                <input
                  type="text"
                  placeholder="Wall Spec Name"
                  value={newSpecForm.name}
                  onChange={(e) =>
                    setNewSpecForm({ ...newSpecForm, name: e.target.value })
                  }
                  style={inputSmallStyle}
                  required
                />
                <div style={{ display: "flex", gap: 6 }}>
                  <label style={{ flex: 1 }}>
                    Thick (m)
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
                      style={inputSmallStyle}
                    />
                  </label>
                  <label style={{ flex: 1 }}>
                    Height (m)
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
                      style={inputSmallStyle}
                    />
                  </label>
                  <label style={{ flex: 1 }}>
                    5GHz dB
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
                      style={inputSmallStyle}
                    />
                  </label>
                </div>
                <button type="submit" style={btnPrimaryStyle}>
                  Save Custom Wall Spec
                </button>
              </form>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {wallSpecs.map((spec, idx) => (
                <div
                  key={spec.specId}
                  style={{
                    background: "#111827",
                    border: "1px solid #1e293b",
                    borderRadius: 7,
                    padding: "8px 10px",
                    fontSize: 11,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 2,
                          background: spec.color,
                          display: "inline-block",
                        }}
                      />
                      {spec.name}
                    </span>
                    <span style={{ color: "#94a3b8" }}>
                      {walls.filter((w) => w.specId === spec.specId).length}{" "}
                      walls
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                      color: "#94a3b8",
                    }}
                  >
                    <label>
                      {rfBand} Loss (dB):{" "}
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
                        style={{
                          width: 46,
                          background: "#0f172a",
                          border: "1px solid #334155",
                          color: "#facc15",
                          borderRadius: 4,
                          padding: "2px 4px",
                          fontSize: 11,
                        }}
                      />
                    </label>
                    <label>
                      Height (m):{" "}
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
                        style={{
                          width: 44,
                          background: "#0f172a",
                          border: "1px solid #334155",
                          color: "#38bdf8",
                          borderRadius: 4,
                          padding: "2px 4px",
                          fontSize: 11,
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER / RIGHT: TOOLBAR + 2D/3D VIEWPORTS */}
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* SUB-TOOLBAR: 2D TOOLS & RF COVERAGE KPI METRICS */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 16px",
              background: "#0f172a",
              borderBottom: "1px solid #1e293b",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {[
                { id: "select", label: "Select / Probe Signal" },
                { id: "draw_wall", label: "+ Draw Wall" },
                { id: "add_ap", label: "+ Place Wi-Fi AP" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTool(t.id)}
                  style={{
                    background: activeTool === t.id ? "#0284c7" : "#1e293b",
                    color: activeTool === t.id ? "#ffffff" : "#cbd5e1",
                    border: "1px solid #334155",
                    padding: "5px 11px",
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {t.label}
                </button>
              ))}

              <button
                onClick={handleAutoOptimizeAps}
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                  color: "#ffffff",
                  border: "1px solid #6366f1",
                  padding: "5px 12px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 2px 10px rgba(124, 58, 237, 0.35)",
                }}
              >
                Auto-Optimize AP Placement
              </button>

              <button
                onClick={handleOpenRfAdvisor}
                style={{
                  background:
                    stats.goodPercent < 98 ||
                    stats.minRssiDbm < -58 ||
                    accessPoints.length < 3
                      ? "linear-gradient(135deg, #ea580c, #d97706)"
                      : "#1e293b",
                  color: "#ffffff",
                  border:
                    stats.goodPercent < 98 ||
                    stats.minRssiDbm < -58 ||
                    accessPoints.length < 3
                      ? "1px solid #fb923c"
                      : "1px solid #38bdf8",
                  padding: "5px 12px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {stats.goodPercent < 98 ||
                stats.minRssiDbm < -58 ||
                accessPoints.length < 3
                  ? "⚠ RF Advisor: Why Coverage/Speed Low?"
                  : "RF Advisor: How Many APs Needed?"}
              </button>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  marginLeft: 8,
                }}
              >
                <span style={{ fontSize: 12, color: "#94a3b8" }}>Band:</span>
                {["2.4GHz", "5GHz", "6GHz"].map((band) => (
                  <button
                    key={band}
                    onClick={() => setRfBand(band)}
                    style={{
                      background: rfBand === band ? "#059669" : "#1e293b",
                      color: "#fff",
                      border: "1px solid #334155",
                      padding: "4px 8px",
                      borderRadius: 5,
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {band}
                  </button>
                ))}
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  cursor: "pointer",
                  marginLeft: 6,
                }}
              >
                <input
                  type="checkbox"
                  checked={showHeatmap}
                  onChange={(e) => setShowHeatmap(e.target.checked)}
                />
                RF Heatmap
              </label>
            </div>

            {/* Live Enterprise Coverage KPIs */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 12 }}>
                <span style={{ color: "#94a3b8" }}>Good (≥ -65 dBm): </span>
                <strong style={{ color: "#34d399" }}>
                  {stats.goodPercent}%
                </strong>
              </div>
              <div style={{ fontSize: 12 }}>
                <span style={{ color: "#94a3b8" }}>Fair (-65 to -75): </span>
                <strong style={{ color: "#facc15" }}>
                  {stats.fairPercent}%
                </strong>
              </div>
              <div style={{ fontSize: 12 }}>
                <span style={{ color: "#94a3b8" }}>Weak (&lt; -75 dBm): </span>
                <strong style={{ color: "#f87171" }}>
                  {stats.deadZonePercent}%
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 11,
                  background: "#1e293b",
                  padding: "3px 8px",
                  borderRadius: 6,
                }}
              >
                <span>-85 dBm</span>
                <div
                  style={{
                    width: 65,
                    height: 8,
                    borderRadius: 4,
                    background:
                      "linear-gradient(90deg, #b91c1c, #f97316, #facc15, #10b981)",
                  }}
                />
                <span>-40 dBm</span>
              </div>
            </div>
          </div>

          {/* QUICK FLOATING WALL TYPE SWITCHER BAR WHEN A WALL IS SELECTED */}
          {selectedWall && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 16px",
                background: "rgba(30, 41, 59, 0.95)",
                borderBottom: "1px solid #38bdf8",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    background: "#38bdf8",
                    color: "#0b0f19",
                    fontWeight: 800,
                    fontSize: 11,
                    padding: "2px 7px",
                    borderRadius: 4,
                  }}
                >
                  SELECTED WALL: {selectedWall.id}
                </span>
                <span style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 600 }}>
                  Change Wall Type:
                </span>
                {wallSpecs.map((spec) => {
                  const isCurrent = selectedWall.specId === spec.specId;
                  return (
                    <button
                      key={spec.specId}
                      onClick={() =>
                        handleUpdateWall(selectedWall.id, {
                          specId: spec.specId,
                        })
                      }
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "4px 10px",
                        borderRadius: 6,
                        border: isCurrent
                          ? "2px solid #facc15"
                          : "1px solid #475569",
                        background: isCurrent ? "#0f172a" : "#1e293b",
                        color: "#f8fafc",
                        fontSize: 11.5,
                        fontWeight: isCurrent ? 700 : 500,
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 2,
                          background: spec.color,
                          display: "inline-block",
                        }}
                      />
                      <span>{spec.name}</span>
                      <span style={{ color: "#facc15", fontSize: 10.5 }}>
                        (-{spec.attenuationDb[rfBand]}dB)
                      </span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 11.5,
                    cursor: "pointer",
                    color: "#e2e8f0",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(selectedWall.hasDoor)}
                    onChange={(e) =>
                      handleUpdateWall(selectedWall.id, {
                        hasDoor: e.target.checked,
                        hasWindow: e.target.checked ? false : selectedWall.hasWindow,
                      })
                    }
                  />
                  Doorway
                </label>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 11.5,
                    cursor: "pointer",
                    color: "#38bdf8",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(selectedWall.hasWindow)}
                    onChange={(e) =>
                      handleUpdateWall(selectedWall.id, {
                        hasWindow: e.target.checked,
                        hasDoor: e.target.checked ? false : selectedWall.hasDoor,
                      })
                    }
                  />
                  Window
                </label>
                <button
                  onClick={() => handleDeleteWall(selectedWall.id)}
                  style={{
                    background: "rgba(239, 68, 68, 0.2)",
                    border: "1px solid #ef4444",
                    color: "#fca5a5",
                    padding: "3px 8px",
                    borderRadius: 5,
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* 2D AND/OR 3D VIEWPORT */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            {(viewMode === "split" || viewMode === "2d") && (
              <div
                style={{
                  flex: 1,
                  height: "100%",
                  borderRight:
                    viewMode === "split" ? "1px solid #1e293b" : "none",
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
                  onSelectWall={setSelectedWallId}
                  onUpdateWall={handleUpdateWall}
                  onAddWall={handleAddWall}
                  onUpdateAp={handleUpdateAp}
                  onAddAp={handleAddAp}
                  onDeleteAp={handleDeleteAp}
                  activeTool={activeTool}
                  defaultDrawSpecId={defaultDrawSpecId}
                />
              </div>
            )}

            {(viewMode === "split" || viewMode === "3d") && (
              <div style={{ flex: 1, height: "100%", position: "relative" }}>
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
                  onSelectWall={setSelectedWallId}
                />
              </div>
            )}
          </div>
        </main>
      </div>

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

const btnPrimaryStyle = {
  background: "linear-gradient(135deg, #2563eb, #0284c7)",
  border: "none",
  color: "#ffffff",
  padding: "6px 12px",
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  cursor: "pointer",
};

const btnSecondaryStyle = {
  background: "#1e293b",
  border: "1px solid #334155",
  color: "#e2e8f0",
  padding: "6px 12px",
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  cursor: "pointer",
};

const selectStyle = {
  background: "#0f172a",
  border: "1px solid #334155",
  color: "#f8fafc",
  padding: "6px 8px",
  borderRadius: 6,
  fontSize: 12,
};

const inputSmallStyle = {
  width: "100%",
  background: "#0f172a",
  border: "1px solid #334155",
  color: "#f8fafc",
  padding: "4px 6px",
  borderRadius: 4,
  fontSize: 11,
  marginTop: 2,
  boxSizing: "border-box",
};
