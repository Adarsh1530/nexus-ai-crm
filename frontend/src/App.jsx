import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import Pipeline from './pages/Pipeline';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import Verify from './pages/Verify';
import Sidebar from './components/Sidebar';
import { useSocket } from './hooks/useSocket';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const socket = useSocket();

  useEffect(() => {
    if (socket && user) {
      socket.emit('authenticate', user.email);
    }
  }, [socket, user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-background text-white overflow-hidden">
        <Toaster position="top-right" />

        {user && <Sidebar onLogout={handleLogout} />}

        <main className={`flex-1 overflow-y-auto p-8 transition-all ${user ? 'ml-64' : ''}`}>
          <Routes>
            <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/leads" element={user ? <Leads /> : <Navigate to="/login" />} />
            <Route path="/pipeline" element={user ? <Pipeline /> : <Navigate to="/login" />} />
            <Route path="/analytics" element={user ? <Analytics /> : <Navigate to="/login" />} />
            <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
