import express from 'express';
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv'
dotenv.config();

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY // make sure you set this
});

router.get("/ai-api", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Best software course in 2026",
    });

    res.json({
      message: response.text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;