"use client";

import { motion } from "framer-motion";
import { Award, Star, Flame, Target, Trophy, CheckCircle2 } from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";
import { cn } from "@/lib/utils";

const badges = [
    { id: 1, name: "First Check-in", icon: <CheckCircle2 />, color: "text-blue-500", achieved: true },
    { id: 2, name: "7-Day Streak", icon: <Flame />, color: "text-orange-500", achieved: true },
    { id: 3, name: "Sentiment Master", icon: <Star />, color: "text-yellow-500", achieved: false },
    { id: 4, name: "Journaling Guru", icon: <Award />, color: "text-purple-500", achieved: false },
    { id: 5, name: "Clarity Seeker", icon: <Target />, color: "text-primary-500", achieved: true },
    { id: 6, name: "Resilient Heart", icon: <Trophy />, color: "text-accent-500", achieved: false },
];

export default function MilestonesPage() {
    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto pb-20">
                <header className="mb-12">
                    <h1 className="text-3xl font-bold mb-2">Milestones & Progress</h1>
                    <p className="text-slate-500">Every step forward is a victory. Keep going.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
                    <div className="glass dark:glass-dark p-10 rounded-[3rem] text-center border border-orange-100 dark:border-orange-900/10">
                        <div className="inline-flex p-4 rounded-3xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 mb-6">
                            <Flame className="w-12 h-12 animate-pulse" />
                        </div>
                        <h2 className="text-4xl font-bold mb-2">12 Day Streak</h2>
                        <p className="text-slate-500 mb-8">You&apos;ve checked in for 12 days in a row! You&apos;re building a great habit.</p>
                        <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "80%" }}
                                className="h-full bg-orange-500"
                            />
                        </div>
                        <p className="text-xs text-slate-400 mt-3 font-bold uppercase tracking-widest">3 days until next milestone</p>
                    </div>

                    <div className="glass dark:glass-dark p-10 rounded-[3rem] text-center border border-primary-100 dark:border-primary-900/10">
                        <div className="inline-flex p-4 rounded-3xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 mb-6">
                            <Award className="w-12 h-12" />
                        </div>
                        <h2 className="text-4xl font-bold mb-2">Level 4</h2>
                        <p className="text-slate-500 mb-8">Your emotional awareness is growing. You&apos;ve unlocked new insights!</p>
                        <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "65%" }}
                                className="h-full bg-primary-600"
                            />
                        </div>
                        <p className="text-xs text-slate-400 mt-3 font-bold uppercase tracking-widest">450 XP until Level 5</p>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-8 px-2">Your Badges</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {badges.map((badge) => (
                        <motion.div
                            key={badge.id}
                            whileHover={badge.achieved ? { scale: 1.05 } : {}}
                            className={cn(
                                "p-8 rounded-[2.5rem] flex flex-col items-center gap-4 border transition-all text-center",
                                badge.achieved
                                    ? "glass dark:glass-dark border-slate-100 dark:border-slate-800"
                                    : "bg-slate-50 dark:bg-slate-900 border-dashed border-slate-200 dark:border-slate-800 opacity-60 grayscale"
                            )}
                        >
                            <div className={cn("p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-sm", badge.color)}>
                                {badge.icon}
                            </div>
                            <span className="font-bold text-sm">{badge.name}</span>
                            {!badge.achieved && (
                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Locked</span>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}
