# Project brief

**App Name:** CampusFix

**Project Area:** Campus and community services

**One-Line Pitch:** A web app where students report problems on campus and see when they get fixed.

**Target User:** College students, mostly 17 to 24, who are on campus every day or live in the hostel. When a light, tap or Wi-Fi stops working, they tell someone and then have no way to check if it was fixed.

**Core Features:**

- Login: separate accounts for students and admins.
- Report an issue: a form for the title, description, category and location.
- Issue board: a list of all reported issues with search and filters.
- Status updates: an admin changes an issue from Open to In Progress to Resolved.
- Comments: students and admins can reply on an issue.

**AI Feature:** When a student writes the description, the Gemini API suggests a title, category and priority. The student can change them before submitting. I chose Gemini because it works with Node.js and the task is small, only one short request for each report.

**Tech Stack:** Frontend: React (Vite). Styling: Tailwind CSS. Backend: Express. Database: PostgreSQL on Supabase. Auth: JWT with bcrypt. Deployment: Vercel for the frontend and Render for the backend.
