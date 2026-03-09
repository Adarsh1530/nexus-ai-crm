const { ImapFlow } = require('imapflow');
const axios = require('axios');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class EmailService {
    constructor() {
        this.connections = new Map();
    }

    async monitorInbox(user, io) {
        if (this.connections.has(user.id)) return;

        const client = new ImapFlow({
            host: 'imap.gmail.com',
            port: 993,
            secure: true,
            auth: {
                user: user.email,
                pass: user.appPassword
            },
            logger: false
        });

        try {
            await client.connect();
            this.connections.set(user.id, client);

            const lock = await client.getMailboxLock('INBOX');
            try {
                console.log(`Monitoring inbox for ${user.email}...`);

                // Watch for new emails
                client.on('exists', async (data) => {
                    const count = data.count;
                    console.log(`New email count in ${user.email}: ${count}`);

                    // Fetch latest message
                    const messages = await client.fetchOne(count, { source: true, envelope: true });
                    const textContent = messages.source.toString();

                    io.emit('new-email-detected', { email: user.email });

                    // Call AI Service
                    const analysis = await this.analyzeWithAI(textContent);

                    if ((analysis.intent === "Lead" || analysis.intent === "Partnership") && !analysis.is_duplicate) {
                        const lead = await this.saveLead(analysis, user.id);
                        io.emit('new-lead-event', lead);
                    } else if (analysis.is_duplicate) {
                        console.log(`Duplicate lead detected for ${user.email}, skipping save.`);
                    }
                });

            } finally {
                // Keep monitoring (don't release lock immediately or use IDLE if possible)
                // imapflow's `exists` event handles real-time updates while connected.
            }
        } catch (e) {
            console.error(`Gmail Error for ${user.email}:`, e.message);
        }
    }

    async analyzeWithAI(content) {
        try {
            // Get last few leads for duplication check
            const prevLeads = await prisma.lead.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' }
            });
            const prevContents = prevLeads.map(l => `${l.name} from ${l.company}`); // Simplified for similarity check

            const response = await axios.post('http://localhost:8000/ai/analyze-email', {
                content,
                previous_leads: prevContents
            });
            return response.data;
        } catch (e) {
            console.error("AI Service Call Failed:", e.message);
            return { intent: "Spam", entities: {}, lead_score: 0, priority: "P3" };
        }
    }

    async saveLead(analysis, userId) {
        const lead = await prisma.lead.create({
            data: {
                name: analysis.entities.name || "Unknown",
                company: analysis.entities.company || "Unknown",
                intent: analysis.intent,
                priority: analysis.priority,
                leadScore: analysis.lead_score,
                productInterest: analysis.entities.product_interest || "N/A",
                userId: userId
            }
        });
        return lead;
    }
}

const emailService = new EmailService();
module.exports = { emailService };
