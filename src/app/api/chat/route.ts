import { NextResponse } from "next/server";
import { model, emotionalSupportSystemPrompt } from "@/lib/ai/gemini";
import { adaptTone } from "@/lib/ai/personality";

export async function POST(req: Request) {
    try {
        const { messages, userProfile } = await req.json();

        const lastMessage = messages[messages.length - 1];
        const content = lastMessage.content.toLowerCase();

        // Safety Layer
        const safetyKeywords = ["suicide", "kill myself", "die"];
        if (safetyKeywords.some(keyword => content.includes(keyword))) {
            return NextResponse.json({
                text: "I'm really sorry you're feeling this way. It's important to talk to a professional who can help. Please consider reaching out to a crisis hotline or a mental health professional immediately. You are not alone."
            });
        }

        const toneAdjustedPrompt = adaptTone(userProfile, lastMessage.content);
        const systemText = `You are a compassionate AI assistant designed for mental health support. Respond with empathy, care, and emotional understanding. Never give harmful advice.`;

        const apiKey = process.env.GEMINI_API_KEY;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey || '',
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: `${systemText}\n\nUser: ${toneAdjustedPrompt}` }]
                    }
                ],
                generationConfig: {
                    temperature: 0.7,
                    topP: 0.8,
                    topK: 40,
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Gemini API Error");
        }

        const text = data.candidates[0].content.parts[0].text;

        return NextResponse.json({ text });
    } catch (error: any) {
        console.error("Detailed Chat API Error:", error);
        return NextResponse.json({
            error: "Failed to generate response",
            message: error.message,
            details: error.errorDetails || error.statusText || "No additional details available"
        }, { status: 500 });
    }
}
