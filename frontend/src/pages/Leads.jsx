import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Search, Filter, MoreHorizontal,
    ExternalLink, Mail, Phone, Calendar
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

const Leads = () => {
    const [leads, setLeads] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            setLeads(res.data);
        } catch (e) {
            toast.error("Failed to load leads");
        }
    };

    const filteredLeads = leads.filter(lead =>
        (lead.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (lead.company?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (lead.intent?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Leads Directory
                    </h1>
                    <p className="text-gray-400 mt-2">Manage and track your AI-acquired opportunities</p>
                </div>
            </header>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search leads, companies, or intent..."
                        className="input-field pl-12"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button className="glass-button flex-1 md:flex-none">
                        <Filter className="w-5 h-5" /> Filter
                    </button>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                            <th className="px-6 py-4 font-semibold">Lead Information</th>
                            <th className="px-6 py-4 font-semibold">Intent</th>
                            <th className="px-6 py-4 font-semibold">Score & Priority</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {filteredLeads.map((lead, i) => (
                                <motion.tr
                                    key={lead.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                                {lead.name?.[0] || '?'}
                                            </div>
                                            <div>
                                                <div className="font-bold">{lead.name || 'Unknown'}</div>
                                                <div className="text-xs text-gray-500">{lead.company || 'N/A'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm bg-white/5 px-2 py-1 rounded-lg border border-white/10">
                                            {lead.intent}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                <div className={`w-2 h-2 rounded-full ${lead.priority === 'P1' ? 'bg-red-500' : 'bg-primary'}`} />
                                                {lead.priority} • {lead.leadScore}
                                            </div>
                                            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${lead.leadScore}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs px-2 py-1 rounded-full border ${lead.status === 'New Lead' ? 'border-accent/30 bg-accent/10 text-accent' : 'border-white/10 text-gray-400'
                                            }`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                            <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
                {filteredLeads.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        No leads found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Leads;
