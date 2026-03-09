# 🚀 Nexus AI CRM
### Real-Time AI Email Lead Intelligence System

Nexus AI CRM is a futuristic, high-performance customer relationship management platform that leverages AI to monitor your inbox, classify intents, and score leads in real-time.

---

## ✨ Features
- 📨 **Real-Time Gmail Monitoring**: Instant detection of incoming emails via IMAP Flow.
- 🧠 **AI-Powered Analysis**: NLP-driven intent classification (Lead, Support, Spam), entity extraction, and lead scoring.
- 🌐 **Global Leads Feed**: Live updates on a glassy, modern dashboard powered by Socket.IO.
- 🏗️ **Sales Pipeline**: Full-featured Kanban board for tracking deal progression.
- 📊 **Performance Analytics**: Visual data visualization for lead quality and distribution.
- 🛡️ **Autonomous Logic**: Automatic duplicate detection and priority assignment.
- 🎨 **Glassy Dark UI**: A sleek, premium interface built with Framer Motion and TailwindCSS.

---

## 🛠️ Tech Stack
- **Frontend**: `React`, `Vite`, `TailwindCSS`, `Framer Motion`, `Lucide Icons`, `Socket.IO Client`.
- **Backend**: `Node.js`, `Express`, `Prisma (SQLite)`, `IMAPFlow`, `Nodemailer`.
- **AI Service**: `Python`, `FastAPI`, `HuggingFace Transformers`, `spaCy`.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+
- **Python**: 3.8+
- **Gmail Account**: With an [App Password](https://myaccount.google.com/apppasswords) enabled.

### 2. Setup AI Service
```bash
cd ai-service
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python main.py
```
*(Running at localhost:8000)*

### 3. Setup Backend
1. Go to the `backend` directory.
2. Copy `.env.example` to `.env`.
3. Fill in your Gmail credentials and JWT secret.
```bash
cd backend
npm install
npx prisma db push
node index.js
```
*(Running at localhost:5000)*

### 4. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
*(Running at localhost:5173)*

---

## 🔄 Development Workflow

### Helpful Commands:
- **Kill all tasks**: `taskkill /F /IM node.exe /T; taskkill /F /IM python.exe /T` (Windows)
- **Reset DB**: `npm run reset` in the `backend` directory.

### Quick Run (Existing Setup):
1. **AI Service**: `cd ai-service && python main.py`
2. **Backend**: `cd backend && node index.js`
3. **Frontend**: `cd frontend && npm run dev`

---

## 📝 License
This project is open-source and available under the MIT License.
