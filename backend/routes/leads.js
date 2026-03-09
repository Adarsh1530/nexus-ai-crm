const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const auth = require('../middleware/auth');

// Get all leads
router.get('/', auth, async (req, res) => {
    const leads = await prisma.lead.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' }
    });
    res.json(leads);
});

// Create lead manually
router.post('/', auth, async (req, res) => {
    const { name, company, email, intent, priority, productInterest } = req.body;
    try {
        const lead = await prisma.lead.create({
            data: {
                name,
                company,
                email,
                intent: intent || 'Manual',
                priority: priority || 'P2',
                productInterest,
                userId: req.user.id,
                status: 'New Lead'
            }
        });
        res.status(201).json(lead);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Update lead status/priority
router.patch('/:id', auth, async (req, res) => {
    const { status, priority } = req.body;
    try {
        const lead = await prisma.lead.update({
            where: {
                id: req.params.id,
                userId: req.user.id
            },
            data: { status, priority }
        });
        res.json(lead);
    } catch (e) {
        res.status(404).json({ error: 'Lead not found or unauthorized' });
    }
});

module.exports = router;
