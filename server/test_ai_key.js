const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// Override env key with the one user provided just to be 100% sure in this isolated test
const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyD08FuDWe44xRFFKMvupRENaImnDXfp17Q";

async function testSimple() {
    console.log("--- Testing Simple Generation ---");
    console.log("Using Key:", API_KEY.substring(0, 10) + "...");
    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const result = await model.generateContent("Hello, are you working?");
        const response = await result.response;
        console.log("Success! Response:", response.text());
    } catch (error) {
        console.error("Simple Generation Failed:");
        console.error(error);
    }
}

async function testChat() {
    console.log("\n--- Testing Chat Session ---");
    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Emulate the frontend's history (message 0 is omitted)
        const history = []; // Empty history for first message

        const chat = model.startChat({
            history: history,
        });

        const result = await chat.sendMessage("Draft NDA");
        const response = await result.response;
        console.log("Chat Success! Response:", response.text());
    } catch (error) {
        console.error("Chat Failed:");
        console.error(error.message);
        if (error.response) console.error(JSON.stringify(error.response, null, 2));
    }
}

async function run() {
    await testSimple();
    await testChat();
}

run();
