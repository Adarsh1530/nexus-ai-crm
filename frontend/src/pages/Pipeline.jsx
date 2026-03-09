import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KanbanSquare, ChevronRight, MoreVertical, Plus } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import LeadModal from '../components/LeadModal';

const Pipeline = () => {
    const [leads, setLeads] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const stages = ['New Lead', 'Contacted', 'Qualified', 'Negotiation', 'Closed'];

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            setLeads(res.data);
        } catch (e) {
            toast.error("Failed to load pipeline");
        }
    };

    const getLeadsByStage = (stage) => leads.filter(l => l.status === stage);

    return (
        <div className="space-y-8 h-full flex flex-col">
            <header className="flex justify-between items-center mb-4">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        Sales Pipeline
                    </h1>
                    <p className="text-gray-400 mt-2">Visualize your sales flow and deal progression</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="glass-button"
                >
                    <Plus className="w-5 h-5" /> Add Opportunity
                </button>
            </header>

            <div className="flex-1 overflow-x-auto pb-8">
                <div className="flex gap-6 h-full min-w-max">
                    {stages.map((stage) => (
                        <div key={stage} className="w-80 flex flex-col gap-4">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="font-bold flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                                    {stage}
                                    <span className="text-gray-500 text-sm ml-2">{getLeadsByStage(stage).length}</span>
                                </h3>
                                <button className="p-1 hover:bg-white/5 rounded">
                                    <MoreVertical className="w-4 h-4 text-gray-500" />
                                </button>
                            </div>

                            <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-4 min-h-[400px]">
                                <AnimatePresence>
                                    {getLeadsByStage(stage).map((lead) => (
                                        <motion.div
                                            key={lead.id}
                                            layoutId={lead.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="glass-card p-4 group cursor-grab active:cursor-grabbing hover:bg-white/10"
                                        >
                                            <div className="flex justify-between items-start mb-3">
                                                <div className={`px-2 py-0.5 rounded text-[10px] font-bold ${lead.priority === 'P1' ? 'bg-red-500/20 text-red-400' : 'bg-primary/20 text-primary'
                                                    }`}>
                                                    {lead.priority}
                                                </div>
                                                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ChevronRight className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </div>
                                            <h4 className="font-bold mb-1 truncate">{lead.name || 'Unknown'}</h4>
                                            <p className="text-xs text-gray-400 mb-3">{lead.company || 'N/A'}</p>
                                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                                                <span>Score: {lead.leadScore}</span>
                                                <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                {getLeadsByStage(stage).length === 0 && (
                                    <div className="h-20 flex items-center justify-center border-2 border-dashed border-white/5 rounded-xl text-gray-600 text-xs">
                                        Drop leads here
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <LeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={(newLead) => setLeads(prev => [newLead, ...prev])}
                title="Create Opportunity"
                description="Move a deal into the negotiation pipeline"
            />
        </div>
    );
};

export default Pipeline;
