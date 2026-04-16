"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Book, Sparkles, Send, Trash2, Calendar, Smile, Meh, Frown } from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";
import { cn } from "@/lib/utils";

export default function JournalPage() {
    const [content, setContent] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [entries, setEntries] = useState<any[]>([
        {
            id: 1,
            date: "April 15, 2026",
            preview: "I felt quite productive today, but a bit anxious about the upcoming deadline...",
            mood: "neutral",
            summary: "Balancing productivity with performance anxiety."
        }
    ]);

    const handleSave = async () => {
        if (!content.trim()) return;
        setIsAnalyzing(true);

        // Simulate AI insight delay
        setTimeout(() => {
            const newEntry = {
                id: Date.now(),
                date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                preview: content.substring(0, 100) + "...",
                mood: "happy",
                summary: "Focusing on gratitude and small wins."
            };
            setEntries([newEntry, ...entries]);
            setContent("");
            setIsAnalyzing(false);
        }, 2000);
    };

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto pb-20">
                <header className="mb-10 flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Reflective Journal</h1>
                        <p className="text-slate-500">Unpack your thoughts. Let Aura find the hidden patterns.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex gap-2">
                            <Smile className="w-5 h-5 text-green-500" />
                            <Meh className="w-5 h-5 text-slate-300" />
                            <Frown className="w-5 h-5 text-slate-300" />
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Editor */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="relative glass dark:glass-dark rounded-[2.5rem] p-8 shadow-sm border border-white/20">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What's on your heart today?"
                                className="w-full h-80 bg-transparent resize-none focus:outline-none text-lg leading-relaxed placeholder:text-slate-400"
                            />
                            <div className="absolute bottom-6 right-6 flex gap-4">
                                <button
                                    onClick={handleSave}
                                    disabled={!content.trim() || isAnalyzing}
                                    className="px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/20 flex items-center gap-2"
                                >
                                    {isAnalyzing ? "Analyzing..." : "Save Entry"}
                                    {isAnalyzing ? <span className="animate-spin">◌</span> : <Sparkles className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="p-6 bg-accent-50 dark:bg-accent-900/10 rounded-3xl border border-accent-100 dark:border-accent-900/20 flex items-start gap-4">
                            <div className="p-2 bg-accent-500 rounded-xl">
                                <Book className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h4 className="font-bold text-accent-700 dark:text-accent-400">Prompt of the Day</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                                    &quot;What is one small thing that went well today, regardless of how you feel?&quot;
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* History */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold px-2">Past Entries</h3>
                        <div className="max-h-[600px] overflow-y-auto pr-2 space-y-4 scrollbar-hide">
                            <AnimatePresence>
                                {entries.map((entry) => (
                                    <motion.div
                                        key={entry.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="p-6 glass dark:glass-dark rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-primary-300 transition-all group cursor-pointer"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="text-xs font-semibold text-slate-400">{entry.date}</span>
                                            <div className="flex gap-2">
                                                <button className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-2 mb-4 leading-relaxed">
                                            {entry.preview}
                                        </p>
                                        <div className="flex items-center gap-2 pt-3 border-t border-slate-50 dark:border-slate-800">
                                            <Sparkles className="w-3 h-3 text-accent-500" />
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                                                Insight: {entry.summary}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
