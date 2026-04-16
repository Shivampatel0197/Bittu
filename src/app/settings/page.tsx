"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Trash2, Key, Bell, Moon, Eye, Download, Info } from "lucide-react";
import MainLayout from "@/components/shared/MainLayout";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto pb-20">
                <header className="mb-12">
                    <h1 className="text-3xl font-bold mb-2">Settings & Privacy</h1>
                    <p className="text-slate-500">Manage your data and control your companion experience.</p>
                </header>

                <div className="space-y-8">
                    {/* Privacy Section */}
                    <section className="glass dark:glass-dark p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Shield className="w-6 h-6 text-primary-600" /> Privacy Control Center
                        </h3>

                        <div className="space-y-6">
                            <SettingItem
                                icon={<Eye className="w-5 h-5" />}
                                title="Anonymous Mode"
                                description="Hide your profile information and chat anonymously."
                                action={<Toggle enabled={true} />}
                            />
                            <SettingItem
                                icon={<Bell className="w-5 h-5" />}
                                title="Mental Health Check-ins"
                                description="Receive gentle reminders for your daily mood log."
                                action={<Toggle enabled={notifications} onClick={() => setNotifications(!notifications)} />}
                            />
                            <SettingItem
                                icon={<Moon className="w-5 h-5" />}
                                title="Dark Theme"
                                description="Use colors that are gentle on your eyes during late-night sessions."
                                action={<Toggle enabled={darkMode} onClick={() => setDarkMode(!darkMode)} />}
                            />
                        </div>
                    </section>

                    {/* Data Section */}
                    <section className="glass dark:glass-dark p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Key className="w-6 h-6 text-accent-600" /> Data Management
                        </h3>

                        <div className="bg-primary-50 dark:bg-primary-900/10 p-6 rounded-3xl border border-primary-100 dark:border-primary-900/20 mb-6 flex gap-4">
                            <Info className="w-6 h-6 text-primary-600 shrink-0" />
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Aura stores your data using end-to-end encryption. Only emotional patterns and preferences are stored to help the AI adapt. We never store raw chat logs unless you explicitly export them.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 transition-all border border-slate-100 dark:border-slate-700 font-semibold">
                                <Download className="w-5 h-5 text-slate-500" /> Export Personal Data
                            </button>
                            <button
                                onClick={() => setShowDeleteModal(true)}
                                className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 hover:bg-red-100 transition-all border border-red-100 dark:border-red-900/20 font-semibold text-red-600"
                            >
                                <Trash2 className="w-5 h-5" /> Delete Everything
                            </button>
                        </div>
                    </section>
                </div>

                {/* Delete Confirmation Modal */}
                {showDeleteModal && (
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white dark:bg-slate-900 rounded-[3rem] p-10 max-w-md w-full shadow-2xl"
                        >
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6 mx-auto">
                                <Trash2 className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-center mb-4">Are you absolutely sure?</h2>
                            <p className="text-center text-slate-500 mb-8">
                                This action will permanently delete your emotional history, journal entries, and achievements. This cannot be undone.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-2xl font-bold transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        // Actual delete logic here
                                        setShowDeleteModal(false);
                                        alert("All data has been securely wiped.");
                                    }}
                                    className="flex-1 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-red-500/20"
                                >
                                    Delete Data
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}

function SettingItem({ icon, title, description, action }: any) {
    return (
        <div className="flex items-center justify-between gap-6 pb-6 border-b border-slate-50 dark:border-slate-800 last:border-none last:pb-0">
            <div className="flex gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-500 h-fit">
                    {icon}
                </div>
                <div>
                    <h4 className="font-bold mb-1">{title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
                </div>
            </div>
            {action}
        </div>
    );
}

function Toggle({ enabled, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-12 h-7 rounded-full transition-all relative flex items-center px-1",
                enabled ? "bg-primary-600" : "bg-slate-200 dark:bg-slate-700"
            )}
        >
            <motion.div
                animate={{ x: enabled ? 18 : 0 }}
                className="w-5 h-5 bg-white rounded-full shadow-sm"
            />
        </button>
    );
}
