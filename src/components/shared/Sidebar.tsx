"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    BarChart3,
    MessageSquare,
    BookOpen,
    Settings,
    ShieldAlert,
    Home,
    Brain,
    Award
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: MessageSquare, label: "Chat", href: "/chat" },
    { icon: BarChart3, label: "Insights", href: "/dashboard" },
    { icon: BookOpen, label: "Journal", href: "/journal" },
    { icon: Award, label: "Achievements", href: "/milestones" },
    { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 glass dark:glass-dark border-r border-slate-200 dark:border-slate-800 p-6 flex flex-col z-50">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="bg-primary-600 p-2 rounded-xl shadow-lg shadow-primary-500/20">
                    <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400">
                    Aura
                </span>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group",
                                isActive
                                    ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                            )}
                        >
                            <Icon className={cn(
                                "w-5 h-5 transition-transform group-hover:scale-110",
                                isActive ? "text-white" : "text-slate-500 dark:text-slate-400"
                            )} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto">
                <Link
                    href="/crisis"
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all border border-red-100 dark:border-red-900/30 group"
                >
                    <ShieldAlert className="w-5 h-5 group-hover:animate-pulse" />
                    <span className="font-semibold text-sm uppercase tracking-wider">Crisis Help</span>
                </Link>
            </div>
        </aside>
    );
}
