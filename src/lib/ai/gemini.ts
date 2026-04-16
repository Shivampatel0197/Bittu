import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({
    model: "gemini-pro",
    generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
    },
});

export const emotionalSupportSystemPrompt = "You are a compassionate AI assistant designed for mental health support. Respond with empathy, care, and emotional understanding. Never give harmful advice.";
