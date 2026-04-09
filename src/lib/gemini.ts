import { GoogleGenAI } from "@google/genai";

// Initialize Gemini AI on the frontend as per system guidelines
// The API key is injected by the platform and made available via Vite's define
export const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "" 
});
