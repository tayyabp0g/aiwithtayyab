# Tayyab's Advanced AI-Powered Portfolio 🚀

Welcome to my personal developer portfolio! This project is not just a static website; it is a highly dynamic, intelligent, and API-driven web application designed to demonstrate my full-stack engineering capabilities, UI/UX implementation, and system integration skills.

---

## 🧠 Core Features & Architecture

### 1. Custom AI Chat Agent
Built an intelligent, context-aware chatbot trained specifically on my personal CV data. 
- **Under the Hood:** The agent uses an advanced pattern-matching engine (Regex word boundaries) combined with a highly optimized data retrieval system to instantly answer queries about my education, experience, and technical skills. 
- **Tech Stack:** React State Management, Custom TypeScript Engine, Event-Driven UI.

### 2. YouTube Shorts Feed (Reels)
A vertical video feed of recent technology Shorts from Linus Tech Tips.
- **Under the Hood:** A Next.js API route reads up to 48 Shorts from the channel's public feed and refreshes its cached results every 15 minutes. Each visit rotates the first reel so it does not repeat. No YouTube API key is required.
- **Player Mechanics:** The YouTube IFrame Player API and `IntersectionObserver` keep the active reel playing while pausing the previous one. Nearby players load lazily to reduce mobile bandwidth.
- **Fallback:** A saved set of Shorts remains visible if YouTube's public feed is temporarily unavailable.
- **Tech Stack:** Next.js API Routes, YouTube IFrame Player API, IntersectionObserver API, CSS Scroll Snapping.

### 3. Serverless Resend Contact Form
A secure, real-time messaging system allowing visitors to contact me directly from the web interface.
- **Under the Hood:** Built a secure POST endpoint (`/api/contact`) utilizing **Resend**. The API key is read only on the server, and the recipient is configured through `CONTACT_EMAIL`.
- **Tech Stack:** Resend, Next.js API Routes (Backend), React Controlled Components (Frontend).

### 4. Modern UI & Animations
The entire frontend is built with performance and aesthetics in mind.
- **Styling:** Custom Vanilla CSS for granular control, bypassing heavy frameworks to maintain an ultra-fast Time to Interactive (TTI).
- **Features:** Glassmorphism, CSS Micro-animations, CSS Grid/Flexbox layouts, and Strict 9:16 aspect ratio containers for video rendering.

---

## 🛠️ Complete Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **Backend/APIs:** Next.js Serverless Functions (`route.ts`)
- **External Integrations:** YouTube Shorts feed and IFrame Player API, Resend
- **Styling:** Custom CSS, Lucide / React-Icons
- **Deployment:** Ready for Vercel Serverless Deployment

---

## ⚙️ Local Development Guide

To run this complex architecture locally, follow these steps:

**1. Clone the repository:**
```bash
git clone https://github.com/tayyabp0g/tayyab.git
cd tayyab
```

**2. Install dependencies:**
```bash
npm install
```

**3. Configure Environment Variables:**
Create a `.env.local` file in the root directory and add your secure keys:
```env
# Resend Email Service
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=t3753265@gmail.com
```

**4. Start the server:**
```bash
npm run dev
```

Visit `http://localhost:3000` to interact with the AI agent, view the Shorts feed, and test the serverless email endpoint.
