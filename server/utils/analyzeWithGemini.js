const { GoogleGenAI } = require("@google/genai");

const analyzeTextWithGemini = async (text) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not defined");
  }

  // Initialize the GenAI client
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const prompt = `
  Analyze the following text and provide a JSON response summarizing the user's mental state.
  The JSON must have the following exact structure:
  {
    "emotion": "a single word describing the primary emotion",
    "keywords": ["an array", "of 2-4", "key concept keywords"],
    "summary": "A 1-sentence summary of the user's experience based on the text"
  }
  
  Only respond with the valid JSON object and nothing else. Do not use Markdown formatting for the JSON.

  Text to analyze: "${text}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const parsedData = JSON.parse(response.text);
    return parsedData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze the text. Please try again later.");
  }
};

module.exports = analyzeTextWithGemini;
