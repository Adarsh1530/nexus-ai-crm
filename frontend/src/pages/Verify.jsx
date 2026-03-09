import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

const Verify = () => {
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/verify', { email, otp });
            toast.success("✅ Email Verified Successfully");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.error || "Verification failed");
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
                    <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-4">
                        <ShieldAlert className="w-8 h-8 text-accent" />
                    </div>
                    <h1 className="text-3xl font-bold">Verify Identity</h1>
                    <p className="text-gray-400 mt-2 text-center">Confirming ownership for system security.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-sm text-gray-400 mb-2 block font-bold">Verification OTP</label>
                        <input
                            required type="text" placeholder="834921"
                            maxlength="6"
                            className="input-field text-center text-4xl font-mono tracking-widest py-3"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="accent-button w-full py-4 text-xl">
                        Verify Account
                    </button>
                </form>
                <p className="text-gray-500 text-xs text-center mt-6">OTP sent to: {email}</p>
            </motion.div>
        </div>
    );
};

export default Verify;
