import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

const Login = ({ setUser }) => {
    const [formData, setFormData] = useState({ email: '', appPassword: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', formData);
            toast.success(res.data.message);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.error || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center -ml-32">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 max-w-md w-full"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-4">
                        <Shield className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold">Nexus AI CRM</h1>
                    <p className="text-gray-400 mt-2">Initialize your AI Sales Engine</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-sm text-gray-400 mb-2 block">Gmail Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            <input
                                required type="email" placeholder="sales@example.com"
                                className="input-field pl-12"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-400 mb-2 block">App Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            <input
                                required type="password" placeholder="••••••••••••••••"
                                className="input-field pl-12"
                                value={formData.appPassword}
                                onChange={(e) => setFormData({ ...formData, appPassword: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="glass-button w-full py-4 text-lg">
                        Log In
                    </button>
                </form>

                <p className="text-center text-gray-500 mt-8 text-sm">
                    New engine needed? <Link to="/register" className="text-primary font-bold">Register</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
