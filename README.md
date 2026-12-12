# PhishGuard

AI-powered phishing detection and URL safety checker. Paste a suspicious link or message and PhishGuard shows a risk score and explains why, in plain words.

**Live site:** https://phishguard-gt4g.onrender.com

## Features
- User registration and login (bcrypt + JWT)
- Link checking with rule-based URL analysis
- Message analysis with the Gemini API
- Risk score, risk level and plain-language explanation
- Scan history for each user
- Responsive design

## Tech stack
- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB Atlas with Mongoose
- AI: Google Gemini API
- Security: bcryptjs, JWT, Helmet

## Run it locally

Backend:
```
cd phishguard-backend
npm install
npm start
```

Frontend:
```
cd phishguard-frontend
npm install
npm run dev
```

## Environment variables (backend `.env`)
`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`

## Author
Priti Prasad
