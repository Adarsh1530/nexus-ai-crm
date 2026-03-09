import React, { useState, useEffect } from 'react';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Title, Tooltip,
    Legend, ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

ChartJS.register(
    CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, ArcElement,
    Title, Tooltip, Legend
);

const Analytics = () => {
    const [leads, setLeads] = useState([]);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const res = await api.get('/leads');
            setLeads(res.data);
        } catch (e) {
            toast.error("Failed to load analytics");
        }
    };

    // Prepare chart data
    const intentData = {
        labels: ['Lead', 'Support', 'Spam', 'Follow-Up', 'Partnership'],
        datasets: [{
            label: 'Leads by Intent',
            data: [
                leads.filter(l => l.intent === 'Lead').length,
                leads.filter(l => l.intent === 'Support').length,
                leads.filter(l => l.intent === 'Spam').length,
                leads.filter(l => l.intent === 'Follow-Up').length,
                leads.filter(l => l.intent === 'Partnership').length,
            ],
            backgroundColor: [
                'rgba(99, 102, 241, 0.5)',
                'rgba(34, 197, 94, 0.5)',
                'rgba(239, 68, 68, 0.5)',
                'rgba(234, 179, 8, 0.5)',
                'rgba(168, 85, 247, 0.5)',
            ],
            borderColor: [
                '#6366f1', '#22c55e', '#ef4444', '#eab308', '#a855f7'
            ],
            borderWidth: 1,
        }]
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <header>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    AI Performance Analytics
                </h1>
                <p className="text-gray-400 mt-2">Deep insights into lead generation and intent trends</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-8">
                    <h3 className="text-xl font-bold mb-6">Intent Distribution</h3>
                    <div className="h-64">
                        <Doughnut
                            data={intentData}
                            options={{
                                maintainAspectRatio: false,
                                plugins: { legend: { position: 'right', labels: { color: '#94a3b8' } } }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card p-8">
                    <h3 className="text-xl font-bold mb-6">Lead Quality Over Time</h3>
                    <div className="h-64">
                        <Bar
                            data={{
                                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                                datasets: [{
                                    label: 'New Leads',
                                    data: [12, 19, 3, 5, 2, 3, 9],
                                    backgroundColor: 'rgba(99, 102, 241, 0.7)',
                                }]
                            }}
                            options={{
                                maintainAspectRatio: false,
                                scales: {
                                    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                                    x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
                                },
                                plugins: { legend: { display: false } }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card p-8 lg:col-span-2">
                    <h3 className="text-xl font-bold mb-6">Response Velocity (ms)</h3>
                    <div className="h-80">
                        <Line
                            data={{
                                labels: ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM'],
                                datasets: [{
                                    label: 'AI Processing Time',
                                    data: [800, 1200, 950, 1100, 1300, 850],
                                    borderColor: '#6366f1',
                                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                    fill: true,
                                    tension: 0.4
                                }]
                            }}
                            options={{
                                maintainAspectRatio: false,
                                scales: {
                                    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                                    x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
                                },
                                plugins: { legend: { display: false } }
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
