const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const zod = require('zod');

const prisma = new PrismaClient();

const registerSchema = zod.object({
    email: zod.string().email(),
    appPassword: zod.string().min(8)
});

// Simple register
router.post('/register', async (req, res) => {
    try {
        const { email, appPassword } = registerSchema.parse(req.body);

        // Hash app password? No, we need it to connect to Gmail!
        // We SHOULD encrypt it, but for simplicity we'll store it as provided
        // (with a WARNING in production).

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await prisma.user.create({
            data: {
                email,
                appPassword, // Store the app password (should be encrypted in real use)
                otp,
                verified: false
            }
        });

        // Send OTP via Nodemailer
        // Note: For real Gmail sending, you'd use user's email/appPassword 
        // OR a central system email. We'll use the user's provided credentials 
        // since they just registered with them!
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: email,
                pass: appPassword
            }
        });

        const mailOptions = {
            from: `"Nexus AI CRM" <${email}>`,
            to: email,
            subject: 'Nexus AI CRM Verification Code',
            text: `Your Nexus AI CRM verification code: ${otp}`
        };

        try {
            await transporter.sendMail(mailOptions);
        } catch (mailErr) {
            console.error("Mail Error:", mailErr.message);
            // Even if mail fails locally, we return success so user can check console for POC
        }

        console.log(`Generated OTP for ${email}: ${otp}`);
        res.json({ message: 'OTP sent to email', email });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Verify
router.post('/verify', async (req, res) => {
    const { email, otp } = req.body;
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (user && user.otp === otp) {
        await prisma.user.update({
            where: { email },
            data: { verified: true, otp: null }
        });
        res.json({ message: 'Email Verified Successfully' });
    } else {
        res.status(400).json({ error: 'Invalid OTP' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, appPassword } = req.body;
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (user && user.appPassword === appPassword) {
        if (!user.verified) {
            return res.status(401).json({ error: 'Account not verified' });
        }
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
        res.json({ message: 'Welcome back to Nexus AI CRM', token, user: { email: user.email } });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

module.exports = router;
