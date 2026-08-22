# 🎓 AI-Based Education Equity System

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-13.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Netlify Status](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.style=for-the-badge)

### 🚀 **Empowering Equal Access to Quality Education & Career Opportunities Through AI**

**[🌐 Visit Live Website: https://educationequity.netlify.app/](https://educationequity.netlify.app/)**

---

</div>

## 📌 About The Project

The **AI-Based Education Equity System** is an end-to-end, intelligent web platform designed to bridge educational inequalities. By delivering personalized AI tutoring, real-time teacher analytics, career matching, scholarship discovery, and focus productivity tools, EduEquity AI provides students and educators with an equitable learning ecosystem.

---

## 🌐 Quick Access Links (Live Platform)

| Portal / Module | Description | Live Link |
| :--- | :--- | :--- |
| 🏠 **Home Page** | Landing page with course highlights & features | [Visit Home Page](https://educationequity.netlify.app/) |
| 🔑 **Login / Authentication** | Dynamic login for Students & Teachers with custom credentials | [Access Login Page](https://educationequity.netlify.app/auth/login) |
| 🎓 **Student Dashboard** | Interactive course tracking, assignments, schedule & AI Tutor | [Access Student Dashboard](https://educationequity.netlify.app/dashboard/student) |
| 👨‍🏫 **Teacher Dashboard** | Roster performance analytics, syllabus manager & AI teaching tools | [Access Teacher Dashboard](https://educationequity.netlify.app/dashboard/teacher) |
| 💼 **Internships Finder** | Search tech/business internships with one-click application | [Explore Internships](https://educationequity.netlify.app/internships) |
| 🤖 **AI Assistant & Games** | Interactive AI learning assistant & educational mini-games | [Open AI Assistant](https://educationequity.netlify.app/chatbot) |
| ⏱️ **Focus Timer** | Pomodoro study timer with break cycles & audio alerts | [Open Focus Timer](https://educationequity.netlify.app/focus-timer) |
| 🎓 **Scholarship Finder** | Filter financial aid by GPA, degree, and study field | [Find Scholarships](https://educationequity.netlify.app/scholarship-finder) |
| 💼 **Interview Prep** | Technical, Behavioral & HR practice questions with STAR tips | [Start Interview Prep](https://educationequity.netlify.app/interview-prep) |

---

## ✨ Key Features & Highlights

### 🎓 **1. Student Portal & Learning Analytics**
- **Personalized Profile**: Log in with custom name and personal email credentials.
- **Interactive Overview**: Visual metrics for course completion, study hours, and urgent tasks.
- **My Courses**: Comprehensive course management with progress meters and lecture modules.
- **Assignments Tracker**: Task manager with status badges (`PENDING`, `URGENT`, `COMPLETED`) and one-click completion toggles.
- **Weekly Schedule**: Class timetable integrated directly with the Pomodoro Focus Timer.
- **AI Tutor Assistant**: Instant, 24/7 educational problem solver.

### 👨‍🏫 **2. Teacher & Faculty Management Suite**
- **Faculty Portal**: Customized teacher dashboard displaying real-time profile details.
- **Student Roster & Performance**: Class directory showing student performance metrics, email IDs, and status alerts (`Excelling`, `On track`, `Needs help`, `At risk`).
- **Course & Syllabus Manager**: Track student counts, class progress, and syllabus upload options.
- **AI Teaching Assistant**: Automated generator for lesson plans, exit tickets, and grading rubrics.

### 💼 **3. Internships Finder & Application System**
- Search internships across top organizations filtered by field, company, and location (Bangalore, Hyderabad, Remote, etc.).
- Modal application workflow with custom resume pitches sent via Next.js API endpoints.

### 🎓 **4. Scholarship Finder**
- Search and filter financial aid packages by GPA requirements, degree level, and field of study.

### 🤖 **5. AI Education Assistant & Educational Games**
- Multimodal virtual companion featuring interactive Q&A support.
- Educational mini-games: **Math Quiz**, **Memory Matching Game**, and **Word Puzzle Vocabulary**.

### ⏱️ **6. Pomodoro Focus Timer**
- Customizable study session timer with break cycles, audio notifications, and task tracking.

---

## 🛠️ Tech Stack & Architecture

```
Front-End       : React 18, Next.js 13 (Page Router), TypeScript 5
Styling         : Tailwind CSS, Custom CSS Design System Tokens
AI Engine       : Google Generative AI (Gemini API) with rule-based fallback
Icons & UI      : React Icons (FontAwesome / Feather)
Deployment      : Netlify (CI/CD via GitHub integration)
```

---

## 📁 Repository Structure

```
├── netlify.toml                 # Netlify automated build & deploy config
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript compiler settings
├── src/
│   ├── components/              # Reusable UI components (Navbar, Chatbot, Games)
│   ├── pages/
│   │   ├── index.js             # Main EduEquity Landing Page
│   │   ├── _app.tsx             # Next.js App Component
│   │   ├── _document.tsx        # Next.js Custom Document Header Component
│   │   ├── _error.tsx           # Next.js Custom Error Boundary
│   │   ├── 404.tsx              # Custom 404 Not Found Page
│   │   ├── auth/
│   │   │   └── login.js         # Student & Teacher Login / Sign Up Page
│   │   ├── dashboard/
│   │   │   ├── student.tsx      # Student Dashboard (Courses, Assignments, Schedule, AI Tutor)
│   │   │   └── teacher.tsx      # Teacher Dashboard (Roster, Courses, Schedule, AI Tools)
│   │   ├── internships/         # Internship Opportunities & Application Modal
│   │   ├── chatbot/             # AI Assistant & Educational Mini-Games
│   │   ├── focus-timer.tsx      # Pomodoro Focus Timer Component
│   │   ├── scholarship-finder.tsx # Financial Aid Search Engine
│   │   ├── interview-prep.tsx   # Interview Guidance Module
│   │   └── api/                 # API Routes (Auth, Chatbot, Internships, Scholarships)
│   └── styles/                  # Global styles and design system variables
```

---

## 💻 Local Setup & Development

If you wish to run this repository locally:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Dharshini-8/Ai-Based-Education-Equity-System.git
   cd Ai-Based-Education-Equity-System
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000` to view the application locally.

---

## 🌐 Netlify Deployment Guide

This repository includes a `netlify.toml` file pre-configured for instant Netlify CI/CD builds:

1. Push latest changes to GitHub:
   ```bash
   git add .
   git commit -m "Update platform documentation and live Netlify links"
   git push origin main
   ```
2. Netlify will automatically build and publish your site at **[https://educationequity.netlify.app/](https://educationequity.netlify.app/)**.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">

**Built with ❤️ for Educational Equity by Dharshini**

</div>