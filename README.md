# portfolio
# Project Portfolio - Bryan Matt's Futuristic AI Portfolio  A cutting-edge, interactive AI-powered portfolio website for Bryan Matt, showcasing research, intelligent demos, real-time assistant features, and adaptive UI.


## 🚀 Tech Stack

### 🖥 Frontend (in `frontend/`)
- [Next.js](https://nextjs.org/) + React
- Tailwind CSS
- Framer Motion (animations)
- Three.js / ReadyPlayerMe (3D avatar)
- ONNX.js or TensorFlow.js (AI browser demos)

### ⚙️ Backend (in `backend/`)
- FastAPI (Python)
- OpenAI / HuggingFace APIs
- Resume generation
- AI-powered Q&A (/ask route)

---

## 📁 Folder Structure

```
ProjectPortfolio/
├── frontend/
│   ├── pages/
│   ├── components/
│   ├── public/
│   └── styles/
├── backend/
│   ├── main.py
│   ├── routers/
│   └── requirements.txt
└── README.md
```

---

## 🛠 Installation & Setup

### 📦 Frontend
```bash
cd frontend
npm install
npm run dev
```
Visit: [http://localhost:3000](http://localhost:3000)

### 🧠 Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Visit: [http://localhost:8000/docs](http://localhost:8000/docs) for Swagger UI

---

## 🧪 Features

- 🤖 3D Avatar AI Assistant (ReadyPlayerMe + OpenAI)
- 💡 Interactive spotlight command bar
- 🧬 In-browser AI demos (text summarization, image classification)
- 🧠 Personalized resume generation
- 📄 Auto-generated API docs (FastAPI)
- 🌐 Mobile-friendly, futuristic UI

---

## 📌 To Do
- [ ] Connect avatar to AI assistant endpoint
- [ ] Add AI demo for summarization/classification
- [ ] Deploy on Vercel (frontend) and Render (backend)
- [ ] Add resume generator + PDF export
- [ ] Personalization by user type (recruiter, researcher, student)

---

## 🧠 Bryan Matt's Mission
> *To showcase AI and machine learning capability not just by words, but through intelligent interaction.*

---

## 📄 License
MIT — free for educational and personal use.
