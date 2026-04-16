"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, Mail, Lock } from "lucide-react";

export default function LoginPage() {
    const [loading, setLoading] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 text-slate-900 dark:text-slate-100">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="inline-flex p-4 bg-primary-600 rounded-3xl shadow-xl shadow-primary-500/20 mb-6">
                        <Brain className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                    <p className="text-slate-500">Your companion has been waiting for you.</p>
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
                        <div className="flex justify-between items-center ml-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Password</label>
                            <button className="text-[10px] font-bold text-primary-600 hover:underline uppercase tracking-tight">Forgot?</button>
                        </div>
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
                        {loading ? "Logging in..." : "Log In"}
                    </button>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-800"></div></div>
                        <div className="relative flex justify-center text-xs font-bold uppercase tracking-tighter"><span className="bg-white dark:bg-slate-950 px-4 text-slate-400">Secure Access</span></div>
                    </div>
                </div>

                <p className="text-center mt-10 text-sm text-slate-500">
                    Don&apos;t have an account? <Link href="/auth/signup" className="text-primary-600 font-bold hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
}
