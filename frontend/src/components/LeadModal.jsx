import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Building, Mail, Package, AlertCircle, Save } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

const LeadModal = ({ isOpen, onClose, onSuccess, title = "Add New Opportunity", description = "Manually insert a lead into the AI pipeline" }) => {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        productInterest: '',
        priority: 'P2',
        intent: 'Lead'
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/leads', formData);
            toast.success("Lead created manually");
            onSuccess(res.data);
            onClose();
            setFormData({
                name: '',
                company: '',
                email: '',
                productInterest: '',
                priority: 'P2',
                intent: 'Lead'
            });
        } catch (err) {
            toast.error(err.response?.data?.error || "Failed to create lead");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="glass-card w-full max-w-lg overflow-hidden shadow-2xl relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute right-6 top-6 p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-400" />
                    </button>

                    <div className="p-8 border-b border-white/10">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            {title}
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">{description}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                    <input
                                        required
                                        className="input-field pl-10 py-2 text-sm"
                                        placeholder="John Wick"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Company</label>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                    <input
                                        className="input-field pl-10 py-2 text-sm"
                                        placeholder="Continental"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="email"
                                    className="input-field pl-10 py-2 text-sm"
                                    placeholder="john@wick.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Product Interest</label>
                            <div className="relative">
                                <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    className="input-field pl-10 py-2 text-sm"
                                    placeholder="Lead Intelligence Suite"
                                    value={formData.productInterest}
                                    onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Priority</label>
                                <select
                                    className="input-field py-2 text-sm bg-background border-white/10"
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                >
                                    <option value="P1">P1 - High</option>
                                    <option value="P2">P2 - Medium</option>
                                    <option value="P3">P3 - Low</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Intent</label>
                                <select
                                    className="input-field py-2 text-sm bg-background border-white/10"
                                    value={formData.intent}
                                    onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                                >
                                    <option value="Lead">Lead</option>
                                    <option value="Partnership">Partnership</option>
                                    <option value="Support">Support</option>
                                </select>
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            className="accent-button w-full py-3 mt-4 text-lg"
                        >
                            {loading ? "Processing..." : (
                                <span className="flex items-center gap-2 justify-center">
                                    <Save className="w-5 h-5" /> Save Opportunity
                                </span>
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default LeadModal;
