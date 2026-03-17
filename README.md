# Nova AI — Developer Tool Landing Page

A production-style **beta waitlist landing page** for Nova AI, an AI-powered developer assistant. Built with React 19 and TypeScript on the frontend, and a FastAPI backend that handles email signups with Pydantic validation.

---

## Highlights

- Built a **FastAPI backend** with Pydantic email validation, CORS middleware, and a `/api/status` health endpoint returning live system metrics
- Implemented **Framer Motion animations** including staggered reveals, scroll-triggered viewport animations, and an interactive feature modal with AnimatePresence transitions
- Built a **full beta signup flow** — frontend email capture → async POST → FastAPI Pydantic validation → structured JSON response → animated toast feedback with error state handling
- Designed a **glassmorphism UI system** with CSS custom properties, gradient text, sticky scroll-aware navbar, and a cohesive dark theme
- Used **TypeScript throughout** with typed component props and strict interface definitions

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | FastAPI, Uvicorn |
| Validation | Pydantic v2 (EmailStr) |
| Styling | Custom CSS (glassmorphism design system) |

---

## Features

- **Sticky Navbar** — glass-effect navbar with scroll detection, inline email input, and CTA
- **Hero Section** — animated headline with email capture and early access signup form
- **Features Section** — 5 interactive feature cards with animated modal drill-down on click
- **Beta Signup API** — Pydantic-validated email, structured response, CORS-enabled for local dev
- **Status Endpoint** — returns agent latency, active node count, and last update timestamp

---

## Setup

### Prerequisites
- Node.js v20+
- Python 3.10+

### Frontend

```bash
npm install
npm run dev
# Runs at http://localhost:5173
```

### Backend

```bash
pip install fastapi uvicorn pydantic[email]
python main.py
# Runs at http://localhost:8001
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check — returns API version |
| `POST` | `/api/signup` | Register beta email |
| `GET` | `/api/status` | System status (latency, nodes, timestamp) |

**POST `/api/signup`**
```json
// Request
{ "email": "user@example.com" }

// Response 200
{ "message": "Successfully joined the beta!", "email": "user@example.com" }

// Response 422
{ "detail": "value is not a valid email address" }
```

---

## Project Structure

```
├── src/
│   ├── App.tsx            # Root — signup state, fetch logic, toast
│   └── components/
│       ├── Navbar         # Sticky glass navbar with email CTA
│       ├── Hero           # Animated hero with signup form
│       ├── Features       # Feature grid + AnimatePresence modal
│       └── Footer         # Links and copyright
├── main.py                # FastAPI app — signup, status, CORS
├── vite.config.ts
└── tsconfig.app.json
```
