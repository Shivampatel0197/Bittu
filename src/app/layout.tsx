import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Aura | Your AI Mental Health Companion",
    description: "A production-grade AI companion designed for emotional support and mental well-being.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="fixed inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 -z-10" />
                <main className="relative min-height-screen">
                    {children}
                </main>
            </body>
        </html>
    );
}
