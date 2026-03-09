const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const authRoutes = require('./routes/auth');
const leadRoutes = require('./routes/leads');
const { emailService } = require('./services/emailService');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// Root Health Check
app.get('/', (req, res) => {
    res.json({ status: "Nexus AI CRM Backend is Online", version: "1.0.0" });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// Socket.io
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('authenticate', async (email) => {
        const user = await prisma.user.findUnique({ where: { email } });
        if (user && user.verified) {
            console.log(`Starting monitoring for ${email}`);
            emailService.monitorInbox(user, io);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Start Email Service for active users
// In a real SaaS, we'd start monitoring for all verified users on startup or as they login.
// For this POC, we'll expose a trigger or start it on login.

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Nexus Backend running on port ${PORT}`);
});

module.exports = { io };
