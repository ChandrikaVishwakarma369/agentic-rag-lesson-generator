const { GoogleGenAI } = require('@google/genai');
const { DEFAULT_GEMINI_MODEL } = require('../config/constants');

async function generateStructuredJson(prompt, model = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL) {
  const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : null;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not loaded in environment variables.');
  }

  // Proper SDK Initialization
  const ai = new GoogleGenAI({ apiKey: apiKey });

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      temperature: 0.2,
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new Error('Empty response received from Gemini API');
  }

  try {
    return JSON.parse(rawText);
  } catch {
    const cleaned = rawText.replace(/```json\n?|```/g, '').trim();
    return JSON.parse(cleaned);
  }
}

module.exports = { generateStructuredJson };