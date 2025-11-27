Team Pulse Dashboard 🚀

A real-time productivity and workflow monitoring dashboard designed for modern distributed teams.
This project features role-based access, task lifecycle management, and an intelligent Live Activity Pulse Feed—all powered entirely on the frontend using React + Redux Toolkit.




🌟 Project Highlights (The “X-Factor”)

Team Pulse goes beyond a standard CRUD or admin dashboard.
The system includes a Live Activity Feed where every interaction—task updates, status changes, or role actions—is captured instantly through Redux state and surfaced in the UI without relying on any backend or API.

This creates a dynamic, real-time experience that feels alive and collaborative.

🔧 Core Functionalities
👥 1. Role-Based Interfaces

Switch instantly between:

Team Lead View (Admin)

Team Member View

Each role sees a dedicated interface tailored to their workflow and responsibilities.

📊 2. Realtime Team Statistics

A visual breakdown of team availability and workload using Recharts:

Working

In Meeting

On Break

Offline

📝 3. Task Management

Assign tasks via modal

Track progress (+10% / -10%)

Auto-completes at 100%

Highlights active vs completed tasks

⚡ 4. Centralized State With Redux Toolkit

Modular createSlice architecture

Predictable state transitions

Immutable updates

Scalable & testable structure

🎨 5. Modern, Responsive UI

Designed using Tailwind CSS with:

Soft shadows

Rounded components

Glassmorphism accents

Smooth transitions

Fully responsive grid layouts

✨ Bonus Enhancements Implemented

These optional enhancements demonstrate engineering initiative and UI thinking:

🔌 Auto-Reset Inactivity System

A custom hook (useIdleTimer) automatically marks a user Offline after a predefined inactive duration.

📈 Advanced Data Visualization

Pie Chart-driven insight for status distribution

Zero-backend simulation

🌙 Dark Mode Ready

Architecture supports Tailwind’s dark: classes, enabling clean light/dark transitions.

🛠️ Tech Stack
Layer	Technology
Frontend	React (Vite)
State Management	Redux Toolkit
Styling	Tailwind CSS
Icons	Lucide React
Charts	Recharts
Utilities	clsx
🚀 Getting Started
Clone the Repository
git clone https://github.com/rishabh-024/team-pulse-dashboard.git
cd team-pulse-dashboard

Install Dependencies
npm install

Run Development Server
npm run dev

Build for Production
npm run build

📁 Project Structure
src/
 ├── components/
 │     ├── Header.jsx
 │     ├── LeadDashboard.jsx
 │     ├── MemberDashboard.jsx
 │     ├── AssignTaskModal.jsx
 │     ├── StatsChart.jsx
 │     ├── MemberCard.jsx
 │
 ├── redux/
 │     ├── store.js
 │     ├── slices/
 │           ├── roleSlice.js
 │           └── membersSlice.js
 │
 ├── hooks/
 │     └── useIdleTimer.js
 │
 ├── App.jsx
 └── main.jsx

🌐 Deployment

This project is optimized for deployment on:

Vercel

Netlify

GitHub Pages

Vercel Build Settings

Framework: Vite

Build Command:

npm run build


Output Directory: dist/

Deployment completes automatically without additional configuration.

🖼️ Recommended Screenshots for Reviewers

(Add these before submitting)

Team Lead Dashboard

Member Dashboard

Live Activity Feed

Assign Task Modal

Mobile/Responsive View

👨‍💻 Author

Rishabh Giri
B.Tech – Artificial Intelligence & Machine Learning
Frontend Developer • UI/UX Enthusiast • AI & Systems Thinker