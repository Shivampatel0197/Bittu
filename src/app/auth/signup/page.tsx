"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, Mail, Lock, Sparkles, PhoneCall } from "lucide-react";

export default function SignupPage() {
    const [loading, setLoading] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="inline-flex p-4 bg-primary-600 rounded-3xl shadow-xl shadow-primary-500/20 mb-6">
                        <Brain className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Create your Aura</h1>
                    <p className="text-slate-500">Your journey to mental wellness starts here.</p>
                </div>

                <div className="glass dark:glass-dark p-8 rounded-[2.5rem] border border-white/20 shadow-2xl space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                            />
                        </div>
                    </div>

                    <button
                        onClick={() => setLoading(true)}
                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/20 mb-6"
                    >
                        {loading ? "Creating Account..." : "Join Aura"}
                    </button>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-800"></div></div>
                        <div className="relative flex justify-center text-xs font-bold uppercase tracking-tighter"><span className="bg-white dark:bg-slate-950 px-4 text-slate-400">Or continue with</span></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl font-semibold text-sm hover:bg-slate-50 transition-all">Google</button>
                        <Link href="/chat" className="block">
                            <button className="w-full py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl font-semibold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
                                <Eye className="w-4 h-4" /> Guest
                            </button>
                        </Link>
                    </div>
                </div>

                <p className="text-center mt-10 text-sm text-slate-500">
                    Already have an account? <Link href="/auth/login" className="text-primary-600 font-bold hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
}

function Eye({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}
