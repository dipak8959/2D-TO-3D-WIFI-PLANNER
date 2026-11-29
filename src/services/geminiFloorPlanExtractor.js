import { GoogleGenAI } from "@google/genai";
import { snapAndCleanWallGraph } from "./localCvFloorPlanExtractor.js";

export { snapAndCleanWallGraph };

/**
 * JSON Schema for Gemini Vision Structured Output (`response_format`).
 * Coordinates are normalized to 0-1000 where (0,0) is top-left and (1000,1000) is bottom-right.
 */
export const FLOOR_PLAN_EXTRACTION_SCHEMA = {
  type: "object",
  properties: {
    estimatedWidthMeters: {
      type: "number",
      description:
        "Estimated real-world width of the floor plan in meters based on standard door widths (~0.9m), room labels, or dimension annotations.",
    },
    estimatedHeightMeters: {
      type: "number",
      description:
        "Estimated real-world height/depth of the floor plan in meters.",
    },
    scaleReasoning: {
      type: "string",
      description:
        "Brief explanation of how the physical scale (width/height in meters) was estimated.",
    },
    walls: {
      type: "array",
      description:
        "All wall segments detected in the 2D floor plan. Break continuous polylines at corners and junctions into individual straight line segments.",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "Unique identifier for the wall segment (e.g. w_1, w_2).",
          },
          x1: {
            type: "integer",
            description: "Start X coordinate normalized to 0-1000 (0 = left edge, 1000 = right edge).",
          },
          y1: {
            type: "integer",
            description: "Start Y coordinate normalized to 0-1000 (0 = top edge, 1000 = bottom edge).",
          },
          x2: {
            type: "integer",
            description: "End X coordinate normalized to 0-1000.",
          },
          y2: {
            type: "integer",
            description: "End Y coordinate normalized to 0-1000.",
          },
          specId: {
            type: "string",
            description:
              "The ID of the matching Custom Wall Specification from the provided catalog.",
          },
          confidence: {
            type: "number",
            description:
              "Confidence score from 0.0 to 1.0 for this wall's classification and placement.",
          },
          hasDoor: {
            type: "boolean",
            description:
              "True ONLY if a doorway swing arc or door opening is explicitly visible on this wall segment in the image.",
          },
          hasWindow: {
            type: "boolean",
            description:
              "True ONLY if a window symbol or glazing break is explicitly visible on this wall segment in the image.",
          },
          reason: {
            type: "string",
            description:
              "Short explanation of why this custom wall spec was selected (e.g. 'Outer perimeter thick wall -> Exterior Concrete', 'Glass storefront facing corridor').",
          },
        },
        required: [
          "id",
          "x1",
          "y1",
          "x2",
          "y2",
          "specId",
          "confidence",
          "hasDoor",
          "reason",
        ],
      },
    },
    rooms: {
      type: "array",
      description: "Detected rooms or zones with their center coordinates.",
      items: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Room label or inferred room name (e.g. 'Conference Room', 'Open Office', 'Server Room').",
          },
          x: {
            type: "integer",
            description: "Center X coordinate normalized to 0-1000.",
          },
          y: {
            type: "integer",
            description: "Center Y coordinate normalized to 0-1000.",
          },
          roomType: {
            type: "string",
            description: "Category of room: office, meeting, core, corridor, utility, reception.",
          },
        },
        required: ["name", "x", "y", "roomType"],
      },
    },
    recommendedAccessPoints: {
      type: "array",
      description:
        "Recommended Wi-Fi Access Point placements for optimal 5GHz/6GHz enterprise coverage.",
      items: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Label for the AP (e.g. 'AP-1 (Open Office)', 'AP-2 (Conference)').",
          },
          x: {
            type: "integer",
            description: "X coordinate normalized to 0-1000.",
          },
          y: {
            type: "integer",
            description: "Y coordinate normalized to 0-1000.",
          },
          reason: {
            type: "string",
            description: "Why this AP placement provides good RF coverage.",
          },
        },
        required: ["name", "x", "y", "reason"],
      },
    },
  },
  required: [
    "estimatedWidthMeters",
    "estimatedHeightMeters",
    "scaleReasoning",
    "walls",
    "rooms",
    "recommendedAccessPoints",
  ],
};

/**
 * Calls Gemini Vision via the official `@google/genai` Interactions API
 * to detect 2D floor plan walls, apply the customer's Custom Wall Specs,
 * and suggest optimal Wi-Fi Access Point placements.
 */
export async function analyzeFloorPlanWithGemini({
  base64Image,
  mimeType = "image/png",
  wallSpecs,
  model = "gemini-3.8-flash",
  apiKey,
}) {
  const resolvedApiKey = apiKey || process.env.GEMINI_API_KEY;
  if (!resolvedApiKey) {
    throw new Error(
      "Missing Gemini API Key. Provide GEMINI_API_KEY in environment or enter it in the top bar."
    );
  }

  const client = new GoogleGenAI({ apiKey: resolvedApiKey });

  const catalogDescription = wallSpecs
    .map(
      (s) =>
        `- specId: "${s.specId}" | Name: "${s.name}" | Thickness: ${s.thicknessM}m | Height: ${s.heightM}m | RF Loss (5GHz): ${s.attenuationDb["5GHz"]} dB | Visual cues: ${s.visualCues || "Standard architectural line"}`
    )
    .join("\n");

  const prompt = `You are an expert Enterprise RF & Architectural Floor Plan AI.
Analyze the provided 2D floor plan image and convert it into a structured 2D/3D wall graph for Wi-Fi signal propagation modeling.

### Customer's Custom Wall Specifications Catalog:
${catalogDescription}

### Instructions:
1. **Coordinate System**: All coordinates (x1, y1, x2, y2, x, y) MUST be normalized integers from 0 to 1000, where (0, 0) is the top-left corner of the image and (1000, 1000) is the bottom-right corner of the image.
2. **Trace Every Wall Segment Accurately**:
   - Trace the outer building perimeter walls, interior room partition walls, glass conference room walls, and any reinforced core/stair/elevator/server room walls.
   - Split walls at corners or T-junctions so every entry is a straight line segment from (x1, y1) to (x2, y2).
   - Ensure connected walls share exact corner coordinates (x, y).
3. **Auto-Identify and Apply Custom Wall Specs (\`specId\`)**:
   - Match each wall segment to the best \`specId\` from the Customer's Custom Wall Specifications Catalog above.
   - Use line thickness, fill pattern (solid dark/thick outer lines vs. thin interior lines vs. double/dashed glass lines), and room labels (e.g., Elevator, Stairwell, Server Room, Restroom, Conference Room) to pick the right \`specId\`.
   - Set \`hasDoor: true\` if a doorway swing arc or opening is present along that wall segment.
   - Provide a realistic \`confidence\` score (0.0 to 1.0) and a concise \`reason\`.
4. **Rooms & Scale Calibration**:
   - Extract visible room labels and their center coordinates (x, y).
   - Estimate the real-world width and height of the floor plan in meters using dimension labels or standard door widths (~0.9m).
5. **Wi-Fi Access Point Placement**:
   - Suggest 2 to 4 Wi-Fi Access Point positions (x, y) to achieve strong 5GHz/6GHz coverage across high-density work areas while avoiding placing APs directly inside thick concrete elevator/stair cores.`;

  const interaction = await client.interactions.create({
    model,
    input: [
      { type: "text", text: prompt },
      {
        type: "image",
        data: base64Image,
        mime_type: mimeType,
      },
    ],
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: FLOOR_PLAN_EXTRACTION_SCHEMA,
    },
  });

  const rawJsonText = interaction.output_text;
  if (!rawJsonText) {
    throw new Error("Gemini returned an empty response.");
  }

  const parsed = JSON.parse(rawJsonText);
  return snapAndCleanWallGraph(parsed, wallSpecs);
}
