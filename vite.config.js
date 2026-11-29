import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { analyzeFloorPlanWithGemini } from "./src/services/geminiFloorPlanExtractor.js";

function geminiFloorPlanApiPlugin() {
  return {
    name: "gemini-floorplan-api",
    configureServer(server) {
      server.middlewares.use("/api/analyze-floorplan", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Method Not Allowed" }));
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });

        req.on("end", async () => {
          try {
            const payload = JSON.parse(body || "{}");
            const result = await analyzeFloorPlanWithGemini({
              base64Image: payload.base64Image,
              mimeType: payload.mimeType || "image/png",
              wallSpecs: payload.wallSpecs || [],
              model: payload.model || "gemini-3.8-flash",
              apiKey: payload.apiKey,
            });

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result));
          } catch (error) {
            console.error("[Gemini FloorPlan API Error]:", error);
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                error: error?.message || "Failed to analyze floor plan with Gemini Vision.",
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/2D-TO-3D-WIFI-PLANNER/" : "/",
  plugins: [react(), geminiFloorPlanApiPlugin()],
  server: {
    port: 5173,
  },
}));
