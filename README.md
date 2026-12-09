# AI Interview Strategy & Resume Generator

A full-stack MERN + Google Gemini AI application that analyzes a candidate's resume (or self-description) against a target job description to generate a personalized interview preparation plan, skill gap analysis, match score, and a tailored one-page ATS-friendly PDF resume.

---

## Features

- **Authentication**: Cookie-based JWT authentication (`/register`, `/login`, `/logout`, `/get-me`) with protected frontend routes.
- **Custom Interview Plan Generation**:
  - Upload a PDF resume and/or enter a quick self-description alongside a target job description.
  - Generates structured **Technical Questions** (with interviewer intention and answer strategies), **Behavioral Questions**, **Skill Gaps** (with severity levels: `high`, `medium`, `low`), **Match Score** (`0–100%`), and a day-by-day **Preparation Road Map**.
- **Recent Plans History**: Lists previously generated interview plans on the home page for quick access.
- **One-Page ATS Resume PDF Export**: Generates a tailored, LaTeX-style serif HTML resume via Gemini and converts it to an A4 PDF download using Puppeteer.

---

## Tech Stack

- **Frontend**: React 19, Vite 8, React Router 7, Axios, SCSS (`sass-embedded`)
- **Backend**: Node.js, Express 5, Mongoose 9 (MongoDB), JWT, bcryptjs, Multer, `pdf-parse`, Puppeteer, Zod
- **AI**: `@google/genai` (`gemini-2.5-flash`)

---

## Project Structure

```text
Gen-AI Project/
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── config/database.js
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/ai.service.js
├── Frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── app.routes.jsx
│       ├── components/Loader.jsx
│       └── features/
│           ├── auth/
│           └── interview/
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** (v18+ recommended; tested on Node v22)
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Google Gemini API Key**

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "Gen-AI Project"
```

### 2. Configure & Start the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/` (you can copy `Backend/.env.example`):

```bash
cp .env.example .env
```

Fill in the following variables in `Backend/.env`:

```env
MONGO_URI=mongodb://localhost:27017/genai-interview
JWT_SECRET_KEY=your_jwt_secret_key
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key
```

*(Note: The Frontend connects directly to `http://localhost:3000` in [auth.api.js](Frontend/src/features/auth/services/auth.api.js) and [interview.api.js](Frontend/src/features/interview/services/interview.api.js), so no `.env` file is required for `Frontend/`.)*

Start the backend development server (runs on `http://localhost:3000`):

```bash
npm run dev
```

### 3. Configure & Start the Frontend

Open a new terminal window:

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

---

## Useful Scripts

### Backend (`Backend/`)
- `npm run dev` — Start Express server with `nodemon` (`server.js`)

### Frontend (`Frontend/`)
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `Frontend/dist`
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview production build locally
