"use client";

import { Sidebar } from "@/components/shared/Sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
            <Sidebar />
            <main className="flex-1 ml-64 p-8 relative">
                {children}
            </main>
        </div>
    );
}
