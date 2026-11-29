# Enterprise 2D-to-3D Floor Plan & Wi-Fi Planner

Convert 2D architectural floor plans into interactive multi-story 3D buildings with automatic custom wall specification detection, real-time COST-231 Multi-Wall-and-Floor Wi-Fi RF heatmaps, and 360° indoor walk-throughs.

## Live Demo (GitHub Pages)
https://dipak8959.github.io/2D-TO-3D-WIFI-PLANNER/

## Key Features
- **Instant 2D-to-3D Conversion (Zero API Key Local CV + Optional Gemini Vision):** Automatically detects walls, doorways, windows, and maps wall thickness & perimeter geometry to custom wall specs (Concrete, Reinforced Core, Drywall, Glass).
- **Multi-Floor Blueprint Sheet Cropper:** Upload full multi-view architectural sheets, draw resizable boxes around any number of floors, reorder stories, and build stacked/exploded 3D buildings.
- **Real-Time Multi-Wall & Inter-Floor RF Engine (2.4 / 5 / 6 GHz):** Models EIRP, antenna gain, directional beam patterns, doorway/window openings, and floor slab attenuation.
- **Live Cursor RF Signal & Link Budget Probe:** Hover anywhere in 2D or 3D to inspect RSSI (dBm), SNR, estimated PHY speed, and penetrated walls.
- **1-Click Auto-Optimize AP Placement & RF Advisor:** 3-stage Min-Max optimizer eliminates shadow pockets and diagnoses AP count/speed upgrades.
- **Inside Room 360° Virtual Walk-Through:** Walk through rooms at eye level with a live "Signal Where You Stand" HUD.

## Local Development
```bash
npm install
npm run dev
```
