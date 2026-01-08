const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const summarizeWithLLM = async (content) => {
    // ✅ Always validate input first
    if (!content || content.trim().length < 50) {
        return "Content is too short to generate a meaningful summary.";
    }

    if (!process.env.GEMINI_API_KEY) {
        return `[MOCK SUMMARY] ${content.substring(0, 80)}...`;
    }

    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        const model = genAI.getGenerativeModel({
            model: "models/gemini-1.5-flash"
        });

        const prompt = `
Summarize the following article in at most 3 short sentences.

ARTICLE:
${content}
`;

        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error.message);

        // ✅ CRITICAL: graceful fallback
        return "AI summary could not be generated at this time.";
    }
};

module.exports = { summarizeWithLLM };
