🧠 AI-Powered Knowledge Hub

A full-stack knowledge management app with AI-based article summarization using Google Gemini Pro.

Tech: Node.js, Express, MongoDB, React (Vite), Vanilla CSS, Docker

✨ Features

🔐 JWT Authentication (Admin / User roles)

📝 Create, edit, delete articles

🤖 AI article summarization (Gemini Pro)

🏷️ Tags, search & filter

🎨 Modern glassmorphism UI

🐳 Docker support

🛠 Tech Stack

Backend

Node.js, Express, MongoDB

JWT, Mongoose

Gemini Pro API

Frontend

React 18 (Vite)

React Router, Axios

Vanilla CSS (no Tailwind)

🚀 Setup (Local)
Backend
cd backend
npm install
cp .env.example .env
npm run dev

Frontend
cd frontend
npm install
cp .env.example .env
npm run dev


App URLs

Frontend: http://localhost:5173

Backend: http://localhost:5000

🐳 Docker (Optional)
docker-compose up --build

🔑 Environment Variables

Backend (.env)

PORT=5000
MONGO_URI=mongodb://localhost:27017/knowledge-hub
JWT_SECRET=your_secret
GEMINI_API_KEY=your_api_key


Frontend (.env)

VITE_API_URL=http://localhost:5000/api

📚 API (Main)

POST /api/auth/register

POST /api/auth/login

GET /api/articles

POST /api/articles

POST /api/articles/:id/summarize

👥 Roles

User: Create & edit own articles, generate summaries

Admin: All user permissions + delete any article

📁 Project Structure
backend/    → API & AI logic
frontend/   → React UI
docker-compose.yml
README.md

📄 License

MIT