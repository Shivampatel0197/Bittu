import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { country, type } = await req.json();

        // Mock helpline data
        const helplines: Record<string, any[]> = {
            "US": [
                { name: "National Suicide Prevention Lifeline", contact: "988" },
                { name: "Crisis Text Line", contact: "Text HOME to 741741" }
            ],
            "UK": [
                { name: "Samaritans", contact: "116 123" },
                { name: "NHS 111", contact: "111" }
            ],
            "IN": [
                { name: "Snehfoundation", contact: "+91 83569 01344" },
                { name: "Vandrevala Foundation", contact: "+91 9999 666 555" }
            ],
            "default": [
                { name: "International Association for Suicide Prevention", contact: "Visit iasp.info" }
            ]
        };

        const selected = helplines[country] || helplines["default"];

        return NextResponse.json({ helplines: selected });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch crisis info" }, { status: 500 });
    }
}
