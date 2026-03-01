const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

const chat = async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ message: "Gemini API Key is not configured." });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        // Use gemini-1.5-flash for broader compatibility and speed
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        console.log("Starting chat with key:", process.env.GEMINI_API_KEY ? "Present" : "Missing");
        console.log("Message:", message);

        const chatSession = model.startChat({
            history: history || [],
            generationConfig: {
                maxOutputTokens: 2048,
            },
        });

        const result = await chatSession.sendMessage(message);
        const response = await result.response;
        const text = response.text();

        res.json({ text });
    } catch (error) {
        const errorLogPath = path.join(__dirname, '..', '..', 'ai_error.log');
        const errorMessage = `
---
Timestamp: ${new Date().toISOString()}
Error Type: ${error.constructor.name}
Error Message: ${error.message}
Error Details: ${JSON.stringify(error, null, 2)}
---
`;
        fs.appendFile(errorLogPath, errorMessage, (err) => {
            if (err) {
                console.error("Failed to write to error log:", err);
            }
        });

        console.error("AI Chat Error Details:", JSON.stringify(error, null, 2));
        if (error.response) {
            console.error("API Response Error:", error.response);
        }
        res.status(500).json({ message: "Failed to generate response. Check server logs." });
    }
};

module.exports = { chat };
