import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, TrendingUp, AlertCircle, Mail,
    BarChart3, Plus, ArrowUpRight
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import { useSocket } from '../hooks/useSocket';
import LeadModal from '../components/LeadModal';

const Dashboard = () => {
    const [leads, setLeads] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        highPriority: 0,
        today: 0,
        conversion: 0
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const socket = useSocket();

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            const data = Array.isArray(res.data) ? res.data : [];
            setLeads(data);
            calculateStats(data);
        } catch (e) {
            toast.error("Failed to load leads");
        }
    };

    const calculateStats = (data) => {
        const todayStr = new Date().toISOString().split('T')[0];
        setStats({
            total: data.length,
            highPriority: data.filter(l => l.priority === 'P1').length,
            today: data.filter(l => l.createdAt.startsWith(todayStr)).length,
            conversion: data.length > 0 ? ((data.filter(l => l.status === 'Closed').length / data.length) * 100).toFixed(1) : 0
        });
    };

    useEffect(() => {
        if (socket) {
            socket.on('new-lead-event', (lead) => {
                setLeads(prev => [lead, ...prev]);
                toast.success(`⚡ New Lead: ${lead.name} from ${lead.company}`);
            });

            socket.on('new-email-detected', (data) => {
                toast(`📩 Email received from ${data.email}... Analyzing...`, {
                    icon: '🤖',
                });
            });
        }
    }, [socket]);

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Nexus AI Dashboard
                    </h1>
                    <p className="text-gray-400 mt-2">Real-time AI lead intelligence insight</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="glass-button"
                    >
                        <Plus className="w-5 h-5" /> New Lead
                    </button>
                </div>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Leads', value: stats.total, icon: Users, color: 'text-primary' },
                    { label: 'High Priority', value: stats.highPriority, icon: AlertCircle, color: 'text-red-400' },
                    { label: 'Emails Today', value: stats.today, icon: Mail, color: 'text-accent' },
                    { label: 'Conversion Rate', value: `${stats.conversion}%`, icon: TrendingUp, color: 'text-blue-400' },
                ].map((kpi, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 flex items-center justify-between group hover:border-primary/30"
                    >
                        <div>
                            <p className="text-gray-400 text-sm">{kpi.label}</p>
                            <h3 className="text-3xl font-bold mt-1">{kpi.value}</h3>
                        </div>
                        <div className={`p-3 rounded-xl bg-white/5 ${kpi.color} group-hover:scale-110 transition-transform`}>
                            <kpi.icon className="w-6 h-6" />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                {/* Live Feed */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <ArrowUpRight className="text-accent" /> Live Lead Feed
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {leads.length === 0 ? (
                                <motion.div className="glass-card p-12 text-center text-gray-500">
                                    No leads detected yet. Monitoring your inbox...
                                </motion.div>
                            ) : (
                                leads.map((lead, i) => (
                                    <motion.div
                                        key={lead.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="glass-card p-5 flex items-center justify-between hover:bg-white/10"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${lead.priority === 'P1' ? 'bg-red-500/20 text-red-400' : 'bg-primary/20 text-primary'
                                                }`}>
                                                {lead.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg">{lead.name}</h4>
                                                <p className="text-gray-400 text-sm">{lead.company} • {lead.intent}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center mt-1">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${lead.priority === 'P1' ? 'bg-red-500/20 text-red-400' : 'bg-accent/20 text-accent'
                                                    }`}>
                                                    Score: {lead.leadScore} • {lead.priority}
                                                </span>
                                            </div>
                                            <p className="text-gray-500 text-xs mt-2">{new Date(lead.createdAt).toLocaleTimeString()}</p>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Panel / Analytics Preview */}
                <div className="space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <BarChart3 className="text-primary" /> AI Insights
                        </h3>
                        <div className="space-y-4">
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <p className="text-gray-400 text-sm">Most Interested Product</p>
                                <p className="font-bold mt-1">AI Lead Automator</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <p className="text-gray-400 text-sm">Avg. Response Time</p>
                                <p className="font-bold mt-1">1.2 seconds</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <LeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={(newLead) => {
                    setLeads(prev => [newLead, ...prev]);
                    calculateStats([newLead, ...leads]);
                }}
                title="Register New Lead"
                description="Manually insert a potential customer into the feed"
            />
        </div>
    );
};

export default Dashboard;
