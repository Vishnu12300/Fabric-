import { ai } from "../lib/gemini";
import { Type } from "@google/genai";

export interface PredictionResult {
  label: string;
  confidence: number;
  description: string;
}

export async function predictFabricDefect(imageBuffer: string, mimeType: string): Promise<PredictionResult> {
  try {
    // Remove base64 prefix if present
    const base64Data = imageBuffer.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: "Analyze this fabric image for defects. Classify it as one of: 'stain', 'hole', 'broken_yarn', 'not_fabric', or 'no_defect'. Return JSON with 'label', 'confidence' (0-1), and 'description'.",
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            label: { type: Type.STRING, description: "The defect label" },
            confidence: { type: Type.NUMBER, description: "Confidence score" },
            description: { type: Type.STRING, description: "Brief explanation" },
          },
          required: ["label", "confidence", "description"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No response from AI model");
    }

    return JSON.parse(response.text) as PredictionResult;
  } catch (error) {
    console.error("Prediction service error:", error);
    throw error;
  }
}
