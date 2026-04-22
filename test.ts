import * as dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI, Type } from "@google/genai";
import fs from "fs";

async function test() {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const base64Image = "data:image/jpeg;base64," + fs.readFileSync("test_pill.jpg", "base64");
    console.log("Calling identifyPill with gemini-2.0-flash-lite...");
    
    const prompt = `Identify the pill or medicine in this image.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: {
        parts: [
          { text: prompt },
          { inlineData: { mimeType: "image/jpeg", data: base64Image.split(",")[1] || base64Image } }
        ]
      }
    });

    console.log("Success:", response.text);
  } catch (error) {
    console.error("Error:", error);
  }
}

test();
