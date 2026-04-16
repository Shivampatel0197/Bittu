"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, Sparkles, Shield, BarChart3, MessageSquare, Brain } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-3xl w-full"
            >
                <div className="mb-8 flex justify-center">
                    <div className="p-4 rounded-full bg-primary-100 dark:bg-primary-900 animate-pulse">
                        <Heart className="w-12 h-12 text-primary-600 dark:text-primary-400" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400">
                    Meet Aura
                </h1>

                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed">
                    Your intelligent mental health companion. Empathetic, safe, and always here for you.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    <FeatureCard
                        icon={<Brain className="w-6 h-6" />}
                        title="Emotional Intelligence"
                        description="Deep understanding of your mood and stress levels."
                    />
                    <FeatureCard
                        icon={<MessageSquare className="w-6 h-6" />}
                        title="Safe Conversation"
                        description="Adaptive AI that prioritizes your safety and well-being."
                    />
                    <FeatureCard
                        icon={<BarChart3 className="w-6 h-6" />}
                        title="Deep Analytics"
                        description="Visualize your mental health journey over time."
                    />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/chat">
                        <button className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-semibold transition-all shadow-lg hover:shadow-primary-500/30 flex items-center gap-2 group">
                            Get Started <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                        </button>
                    </Link>
                    <Link href="/auth/signup">
                        <button className="px-8 py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-2xl font-semibold border border-slate-200 dark:border-slate-700 transition-all shadow-sm">
                            Create Free Account
                        </button>
                    </Link>
                </div>

                <div className="mt-16 flex items-center justify-center gap-2 text-slate-500 text-sm">
                    <Shield className="w-4 h-4" /> Privacy-first design & End-to-end encryption
                </div>
            </motion.div>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-3xl glass dark:glass-dark text-left"
        >
            <div className="p-3 w-fit rounded-2xl bg-white/50 dark:bg-slate-800/50 mb-4 text-primary-600 dark:text-primary-400 font-bold">
                {icon}
            </div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{description}</p>
        </motion.div>
    );
}
