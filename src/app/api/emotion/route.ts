import { NextResponse } from "next/server";

// Using a simplified mock for emotion detection for now
// In production, this would call HuggingFace or a similar service
export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        // Mock logic for demo
        const emotions = [
            { label: "joy", score: 0.1 },
            { label: "sadness", score: 0.4 },
            { label: "anger", score: 0.05 },
            { label: "anxiety", score: 0.35 },
            { label: "surprise", score: 0.1 },
        ];

        // Detect keywords for burnout
        const burnoutKeywords = ["tired", "exhausted", "give up", "nothing matters", "burnt out"];
        const isBurnoutDetected = burnoutKeywords.some(word => text.toLowerCase().includes(word));

        return NextResponse.json({
            emotions,
            moodScore: 45, // 0-100
            stressLevel: "moderate",
            burnoutDetected: isBurnoutDetected
        });
    } catch (error) {
        return NextResponse.json({ error: "Failed to analyze emotion" }, { status: 500 });
    }
}
