"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Phone, Globe, MessageCircle, Heart, LifeBuoy } from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";

export default function CrisisPage() {
    const [helplines, setHelplines] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchHelplines() {
            try {
                const res = await fetch("/api/crisis", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ country: "US" }), // Defaulting for demo
                });
                const data = await res.json();
                setHelplines(data.helplines);
            } catch (error) {
                console.error("Failed to fetch helplines");
            } finally {
                setLoading(false);
            }
        }
        fetchHelplines();
    }, []);

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto pb-20">
                <header className="mb-12 text-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex p-4 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 mb-6"
                    >
                        <ShieldAlert className="w-12 h-12" />
                    </motion.div>
                    <h1 className="text-4xl font-bold mb-4">You&apos;re Not Alone</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                        If you are feeling overwhelmed or in danger, please reach out to one of these professional resources. help is available 24/7.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {loading ? (
                        Array(4).fill(0).map((_, i) => (
                            <div key={i} className="h-40 glass dark:glass-dark rounded-[2.5rem] animate-pulse" />
                        ))
                    ) : (
                        helplines.map((help, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass dark:glass-dark p-8 rounded-[2.5rem] border border-red-100/50 dark:border-red-900/10 hover:shadow-xl transition-all"
                            >
                                <h3 className="text-xl font-bold mb-2">{help.name}</h3>
                                <div className="flex items-center gap-3 text-2xl font-mono font-bold text-red-600 dark:text-red-400 mb-4">
                                    <Phone className="w-6 h-6" /> {help.contact}
                                </div>
                                <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-red-500/20">
                                    Call Now
                                </button>
                            </motion.div>
                        ))
                    )}
                </div>

                <div className="glass dark:glass-dark p-10 rounded-[3rem] border border-primary-100 dark:border-primary-900/20 mb-12">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="p-6 rounded-3xl bg-primary-100 dark:bg-primary-900/30">
                            <MessageCircle className="w-12 h-12 text-primary-600" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-2xl font-bold mb-2">Talk to an Aura Counselor</h2>
                            <p className="text-slate-500 mb-6 leading-relaxed">
                                Our AI special response mode is trained to provide immediate grounding exercises and empathy during high-stress moments.
                            </p>
                            <button className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/20">
                                Enter High-Care Mode
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <QuickAction icon={<Globe />} label="Global Helplines" />
                    <QuickAction icon={<Heart />} label="Self-Care Guide" />
                    <QuickAction icon={<LifeBuoy />} label="Find a Therapist" />
                </div>
            </div>
        </MainLayout>
    );
}

function QuickAction({ icon, label }: { icon: React.ReactNode, label: string }) {
    return (
        <button className="p-6 glass dark:glass-dark rounded-3xl flex flex-col items-center gap-3 hover:bg-white dark:hover:bg-slate-800 transition-all border border-slate-100 dark:border-slate-800">
            <div className="text-primary-600">{icon}</div>
            <span className="font-semibold text-sm">{label}</span>
        </button>
    );
}
