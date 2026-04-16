"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff, Volume2, VolumeX, Sparkles, AlertTriangle } from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";
import { cn } from "@/lib/utils";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
    emotion?: string;
    timestamp: Date;
};

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Hello, I'm Aura. How are you feeling today? I'm here to listen and support you.",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [moodScore, setMoodScore] = useState(50);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        try {
            // 1. Analyze Emotion
            const emotionRes = await fetch("/api/emotion", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: input }),
            });
            const emotionData = await emotionRes.json();

            // 2. Get AI Response
            const chatRes = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...messages, userMessage],
                    userProfile: { personalityType: "balanced", currentMood: moodScore, stressLevel: "low" }
                }),
            });

            const chatData = await chatRes.json();

            if (!chatRes.ok) {
                throw new Error(chatData.message || chatData.details || "AI Service Error");
            }

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: chatData.text,
                emotion: emotionData.stressLevel === "high" ? "calm" : "empathetic",
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
            if (emotionData.moodScore) setMoodScore(emotionData.moodScore);

            // Speak if enabled (simplified)
            if (isSpeaking) {
                window.speechSynthesis.speak(new SpeechSynthesisUtterance(chatData.text));
            }
        } catch (error: any) {
            console.error("Chat error details:", error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: `Something went wrong: ${error.message || "Failed to reach AI"}`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            // Stop recognition logic
        } else {
            setIsListening(true);
            // Start recognition logic via Web Speech API
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                const recognition = new SpeechRecognition();
                recognition.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    setInput(transcript);
                    setIsListening(false);
                };
                recognition.start();
            }
        }
    };

    return (
        <MainLayout>
            <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 p-4 glass dark:glass-dark rounded-3xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-primary-600" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg">Aura Intelligence</h1>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Always available
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsSpeaking(!isSpeaking)}
                            className={cn(
                                "p-2 rounded-xl transition-all",
                                isSpeaking ? "bg-primary-100 text-primary-600" : "text-slate-400 hover:bg-slate-100"
                            )}
                        >
                            {isSpeaking ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto space-y-6 px-2 mb-6 scrollbar-hide"
                >
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className={cn(
                                    "flex",
                                    msg.role === "user" ? "justify-end" : "justify-start"
                                )}
                            >
                                <div className={cn(
                                    "max-w-[80%] p-4 rounded-3xl",
                                    msg.role === "user"
                                        ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
                                        : "glass dark:glass-dark text-slate-800 dark:text-slate-200"
                                )}>
                                    <p className="leading-relaxed">{msg.content}</p>
                                    <span className="text-[10px] opacity-50 mt-2 block">
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex justify-start"
                            >
                                <div className="glass dark:glass-dark p-4 rounded-3xl flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Input */}
                <div className="relative">
                    <div className="absolute left-4 top-4">
                        <button
                            onClick={toggleListening}
                            className={cn(
                                "p-2 rounded-full transition-all",
                                isListening ? "bg-red-100 text-red-600 animate-pulse" : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary-600"
                            )}
                        >
                            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                        </button>
                    </div>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Share what's on your mind..."
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl py-6 pl-14 pr-16 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none shadow-sm transition-all"
                        rows={1}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isTyping}
                        className="absolute right-4 top-4 p-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-2xl transition-all shadow-lg shadow-primary-500/20"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>

                <p className="text-[10px] text-center text-slate-400 mt-4">
                    Aura is an AI companion and does not provide medical advice. If you are in danger, please use the Crisis button.
                </p>
            </div>
        </MainLayout>
    );
}
