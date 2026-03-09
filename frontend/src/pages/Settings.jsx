import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Shield, Bell, Cpu, Layers } from 'lucide-react';

const Settings = () => {
    const [config, setConfig] = useState({
        notifications: true,
        autoProcess: true,
        aiModel: 'DistilBERT (Fast)',
        imapIdle: true
    });

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <header>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    Engine Settings
                </h1>
                <p className="text-gray-400 mt-2">Configure core AI behaviors and system preferences</p>
            </header>

            <div className="space-y-6">
                <div className="glass-card p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">AI Engine Configuration</h3>
                            <p className="text-gray-500 text-sm">Control how the NLP service processes your data</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                            <div>
                                <h4 className="font-bold">Active Model</h4>
                                <p className="text-xs text-gray-500">Currently optimized for DistilBERT 1.2s response</p>
                            </div>
                            <select className="bg-background border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary">
                                <option>DistilBERT (Standard)</option>
                                <option>RoBERTa (Enhanced)</option>
                                <option>GPT-4 (Premium Cloud)</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                            <div>
                                <h4 className="font-bold">Auto-Classification</h4>
                                <p className="text-xs text-gray-500">Automatically categorize incoming leads</p>
                            </div>
                            <div
                                onClick={() => setConfig({ ...config, autoProcess: !config.autoProcess })}
                                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${config.autoProcess ? 'bg-primary' : 'bg-gray-700'}`}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.autoProcess ? 'translate-x-6' : 'translate-x-0'}`} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent">
                            <Bell className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Notification System</h3>
                            <p className="text-gray-500 text-sm">Real-time alerts via Socket.IO and Push</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                            <div>
                                <h4 className="font-bold">Desktop Notifications</h4>
                                <p className="text-xs text-gray-500">Enable Toast popups for new leads</p>
                            </div>
                            <div
                                onClick={() => setConfig({ ...config, notifications: !config.notifications })}
                                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${config.notifications ? 'bg-primary' : 'bg-gray-700'}`}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.notifications ? 'translate-x-6' : 'translate-x-0'}`} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center text-red-400">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Security & Storage</h3>
                            <p className="text-gray-500 text-sm">Manage your encryption and data retention</p>
                        </div>
                    </div>

                    <button className="glass-button w-full text-red-400 border-red-500/30 hover:bg-red-500/10">
                        Wipe Engine Data & Logout
                    </button>
                </div>

                <div className="flex justify-end gap-4 mt-12 pb-12">
                    <button className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Discard</button>
                    <button className="glass-button bg-primary/40">Apply Configuration</button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
