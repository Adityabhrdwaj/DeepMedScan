import * as dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

async function test() {
  const modelsToTest = [
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-2.5-flash",
    "gemini-2.0-flash-lite-preview-02-05",
    "gemini-2.0-pro-exp-02-05",
    "gemini-exp-1206",
    "gemini-2.5-pro"
  ];
  
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = "Just reply 'ok'";

  for (const model of modelsToTest) {
    try {
      console.log(`Testing ${model}...`);
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt
      });
      console.log(`SUCCESS: ${model} works!`);
      break; // stop when we find a working one
    } catch (error: any) {
      console.log(`Failed for ${model}:`, error.status || error.message);
    }
  }
}

test();
