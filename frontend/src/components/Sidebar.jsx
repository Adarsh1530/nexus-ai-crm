import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard, Users, KanbanSquare,
    BarChart3, Settings, LogOut, Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ onLogout }) => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Leads', icon: Users, path: '/leads' },
        { name: 'Pipeline', icon: KanbanSquare, path: '/pipeline' },
        { name: 'Analytics', icon: BarChart3, path: '/analytics' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <motion.aside
            initial={{ x: -264 }}
            animate={{ x: 0 }}
            className="fixed left-0 top-0 h-full w-64 bg-card/50 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col z-50"
        >
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center animate-pulse shadow-lg shadow-primary/40">
                    <Cpu className="text-white w-6 h-6" />
                </div>
                <h2 className="text-xl font-black tracking-tighter">NEXUS AI</h2>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
              ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
            `}
                    >
                        <item.icon className="w-5 h-5" />
                        <span className="font-semibold">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={onLogout}
                className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all font-semibold mt-auto"
            >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
            </button>
        </motion.aside>
    );
};

export default Sidebar;
