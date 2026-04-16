"use client";

import { motion } from "framer-motion";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import {
    TrendingUp,
    TrendingDown,
    AlertCircle,
    CheckCircle2,
    Zap,
    Calendar,
    Info
} from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";
import { cn } from "@/lib/utils";

const data = [
    { day: "Mon", mood: 65, stress: 40 },
    { day: "Tue", mood: 58, stress: 55 },
    { day: "Wed", mood: 45, stress: 70 },
    { day: "Thu", mood: 50, stress: 60 },
    { day: "Fri", mood: 70, stress: 30 },
    { day: "Sat", mood: 85, stress: 20 },
    { day: "Sun", mood: 80, stress: 25 },
];

export default function DashboardPage() {
    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto pb-10">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold mb-2">Your Emotional Insights</h1>
                    <p className="text-slate-500">Tracking your journey over the last 7 days.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard
                        label="Weekly Mood Score"
                        value="72/100"
                        trend="+12%"
                        trendUp={true}
                        icon={<TrendingUp className="w-5 h-5 text-green-500" />}
                    />
                    <StatCard
                        label="Stress Level"
                        value="Low"
                        trend="-5%"
                        trendUp={false}
                        icon={<CheckCircle2 className="w-5 h-5 text-blue-500" />}
                    />
                    <StatCard
                        label="Sleep Quality"
                        value="Good"
                        trend="+8%"
                        trendUp={true}
                        icon={<Zap className="w-5 h-5 text-yellow-500" />}
                    />
                    <StatCard
                        label="Crisis Alerts"
                        value="0"
                        trend="Stable"
                        trendUp={true}
                        icon={<AlertCircle className="w-5 h-5 text-slate-400" />}
                    />
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                    <div className="lg:col-span-2 glass dark:glass-dark p-8 rounded-[2rem] shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary-600" /> Mood & Stress Trends
                            </h2>
                            <div className="flex gap-4 text-sm">
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary-500" /> Mood</div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-accent-500" /> Stress</div>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="mood" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorMood)" />
                                    <Area type="monotone" dataKey="stress" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass dark:glass-dark p-8 rounded-[2rem] shadow-sm flex flex-col">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-accent-500" /> AI Insights
                        </h2>
                        <div className="space-y-6 flex-1">
                            <InsightItem
                                color="blue"
                                text="You seem more anxious on weekdays. Consider taking 5-minute breathing breaks on Wednesday afternoons."
                            />
                            <InsightItem
                                color="green"
                                text="Your mood has improved by 15% since you started journaling. Keep it up!"
                            />
                            <InsightItem
                                color="purple"
                                text="Burnout detection: You mention 'tired' 3x more this week. Prioritize rest this weekend."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

function StatCard({ label, value, trend, trendUp, icon }: { label: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode }) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="glass dark:glass-dark p-6 rounded-3xl shadow-sm border border-white/20"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-xl bg-white/50 dark:bg-slate-800/50 shadow-sm">
                    {icon}
                </div>
                <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded-full",
                    trendUp ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                )}>
                    {trend}
                </span>
            </div>
            <p className="text-slate-500 text-sm mb-1">{label}</p>
            <h3 className="text-2xl font-bold">{value}</h3>
        </motion.div>
    );
}

function InsightItem({ color, text }: { color: 'blue' | 'green' | 'purple', text: string }) {
    const colors = {
        blue: "bg-blue-50 text-blue-700 border-blue-100",
        green: "bg-green-50 text-green-700 border-green-100",
        purple: "bg-purple-50 text-purple-700 border-purple-100",
    };

    return (
        <div className={cn("p-4 rounded-2xl border flex gap-3", colors[color])}>
            <Info className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">{text}</p>
        </div>
    );
}
