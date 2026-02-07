const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

async function aiService(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  })

  // ✅ CORRECT extraction
  const text =
    response?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    console.error(
      "RAW GEMINI RESPONSE:\n",
      JSON.stringify(response, null, 2)
    )
    throw new Error("Gemini returned no text")
  }

  return text
}

module.exports = aiService
