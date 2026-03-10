# InterviewAI 🎤⭐

A smart, AI-powered interview assistant that helps interviewers evaluate coding candidates in real-time.

![InterviewAI](https://img.shields.io/badge/InterviewAI-v1.0-blueviolet?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Express](https://img.shields.io/badge/Express-4-black?style=flat-square&logo=express)
![Groq](https://img.shields.io/badge/Groq-LLM-orange?style=flat-square)

## ✨ Features

- 🎤 **Voice Capture** — Record candidate's spoken approach in real-time
- ⭐ **AI Rating** — Automatic 1-5 star rating with structured evaluation
- 📋 **Detailed Feedback** — Correctness, complexity, edge cases, communication
- 📑 **Session History** — Track multiple candidates per interview session
- 📋 **Copy to Clipboard** — One-click copy of evaluation results
- 🎨 **Premium Dark UI** — Modern glassmorphism design

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A [Groq API Key](https://console.groq.com/keys)

### Setup

1. **Clone the repo**
```bash
git clone https://github.com/YOUR_USERNAME/InterviewAI.git
cd InterviewAI
```

2. **Backend setup**
```bash
cd backend
npm install
```

3. **Create `.env` file in `/backend`**
```
GROQ_API_KEY=your_groq_api_key_here
```

4. **Frontend setup**
```bash
cd ../frontend
npm install
```

5. **Run both servers**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

6. Open `http://localhost:5173` in **Chrome** (required for voice capture)

## 📖 How It Works

1. Enter the **candidate's name** and the **interview question**
2. Click the **microphone button** to record the candidate's verbal approach (or type it manually)
3. Click **"Evaluate Candidate"**
4. Get AI-powered structured feedback with a ⭐ rating out of 5

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, CSS (Glassmorphism) |
| Backend | Express.js, Node.js |
| AI | Groq SDK (Llama 3.1) |
| Voice | Web Speech API |

## 📁 Project Structure

```
InterviewAI/
├── backend/
│   ├── app.js              # Express server
│   ├── routes/
│   │   └── codeReviewText.js   # API route
│   ├── services/
│   │   └── codeReview.js       # Groq AI service
│   ├── .env                # API key (not committed)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main app
│   │   ├── App.css         # Styles
│   │   └── components/
│   │       ├── CodeEditor.jsx     # Interview form
│   │       ├── ReviewOutput.jsx   # Evaluation display
│   │       ├── HistoryPanel.jsx   # Candidate history
│   │       └── Header.jsx        # Navigation
│   ├── index.html
│   └── package.json
└── .gitignore
```

## 📄 License

MIT
