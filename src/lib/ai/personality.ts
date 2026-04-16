export type UserEmotionalProfile = {
    personalityType: 'introvert' | 'extrovert' | 'balanced';
    currentMood: number; // 0-100
    stressLevel: 'low' | 'moderate' | 'high' | 'critical';
    emotionalPatterns: string[];
};

export function adaptTone(profile: UserEmotionalProfile, content: string): string {
    let toneModifier = "";

    if (profile.personalityType === 'introvert') {
        toneModifier += "Keep responses concise and reflective. Avoid being too energetic. ";
    } else if (profile.personalityType === 'extrovert') {
        toneModifier += "Be more conversational and engaging. ";
    }

    if (profile.stressLevel === 'high' || profile.stressLevel === 'critical') {
        toneModifier += "Use extra warmth and patience. Prioritize calming the user. ";
    }

    return toneModifier + content;
}

export function detectCrisis(text: string): boolean {
    const crisisKeywords = [
        "suicide", "kill myself", "end my life", "self harm", "hurt myself",
        "no reason to live", "better off dead", "cutting myself", "overdose"
    ];

    const lowerText = text.toLowerCase();
    return crisisKeywords.some(keyword => lowerText.includes(keyword));
}
