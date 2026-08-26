require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

async function run() {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY.trim() });
    const res = await ai.models.generateContent({
      model: 'gemini-3.6-flash', // yahan 3.6-flash kiya
      contents: 'Hello'
    });
    console.log('✅ SUCCESS! Output:', res.text);
  } catch (e) {
    console.log('FAILED ERROR:', e.message);
  }
}
run();