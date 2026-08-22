# AI Education Equity System 🎓

An AI-powered, equitable educational platform designed to provide personalized learning experiences for students, data-driven management tools for teachers, and comprehensive academic career support tools.

---

## 🌟 Key Features

### 🎓 Student Portal & Dashboards
- **Real-Time Authentication**: Log in with custom name and personal email credentials.
- **Interactive Overview**: Real-time progress indicators, study hour tracking, and upcoming deadlines.
- **My Courses**: Enrolled courses directory with syllabus progress bars, module breakdowns, and video links.
- **Assignments Tracker**: Homework list with status tags (`PENDING`, `URGENT`, `COMPLETED`) and interactive status toggles.
- **Weekly Schedule & Focus Timer**: Class timetable with direct access to a Pomodoro-style Focus Timer with custom break intervals and audio alerts.
- **AI Tutor Assistant**: Instant educational guidance and problem-solving help powered by AI.

### 👨‍🏫 Teacher & Faculty Portal
- **Real-Time Faculty Authentication**: Dedicated teacher login with custom profile details.
- **Student Roster & Performance**: Class directory displaying student names, email addresses, visual performance meters, and status badges (`Excelling`, `On track`, `Needs help`, `At risk`).
- **Course Management**: Class breakdown, enrolled student counts, and schedule details.
- **Faculty Timetable**: Teaching schedule and office hours management.
- **AI Teaching Assistant**: Automated lesson plan generator, micro-assessments, and grading rubrics.

### 💼 Internships Finder & Application System
- **Company & Role Search**: Explore internships across top tech, business, and design organizations.
- **Multi-Criteria Filters**: Filter opportunities by Company, Location (Bangalore, Hyderabad, Remote, etc.), Work Type (Remote, Hybrid, Onsite), and Field.
- **One-Click Application Modal**: Submit applications with custom candidate pitches directly through Next.js API endpoints.
- **Saved Bookmarks**: Bookmark favorite internships for quick access.

### 🎓 Scholarship Finder
- Search and filter financial aid opportunities by GPA, degree level, and field of study.

### 🤖 AI Education Assistant & Games
- Multi-tab AI virtual assistant featuring interactive chat support, educational games (Math Quiz, Memory Game, Word Puzzle), and schedule management.

### 💼 Interview Preparation Module
- Curated technical, behavioral, and HR interview questions with STAR method tips.

### 🏫 Institution & Admin Modules
- Class management, lesson plan generator, and student analytics with Excel data export functionality.

---

## 📁 Project Structure

```
├── netlify.toml                # Netlify deployment configuration
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS styling configuration
├── tsconfig.json               # TypeScript compiler options
├── src/
│   ├── components/             # Reusable UI components (Navbar, Chatbot, Games)
│   ├── pages/
│   │   ├── index.js            # Main EduEquity Landing Page
│   │   ├── auth/
│   │   │   └── login.js        # Dynamic Student & Teacher Auth Login Page
│   │   ├── dashboard/
│   │   │   ├── index.js        # General Dashboard
│   │   │   ├── student.tsx     # Student Dashboard (My Courses, Assignments, Schedule, AI Tutor)
│   │   │   └── teacher.tsx     # Teacher Dashboard (Roster, Courses, Schedule, AI Tools)
│   │   ├── institution/        # Institution Portal & Class Management
│   │   ├── internships/        # Internship Search & Application Page
│   │   ├── chatbot/            # AI Education Virtual Assistant & Educational Games
│   │   ├── focus-timer.tsx     # Pomodoro Focus Timer with Sound Notifications
│   │   ├── scholarship-finder.tsx # Financial Aid & Scholarship Finder
│   │   ├── interview-prep.tsx  # Technical & Behavioral Interview Prep
│   │   └── api/                # Next.js API Routes (Auth, Chatbot, Internships, Scholarships)
│   └── styles/                 # Global styles and design system tokens
```

---

## 🛠️ Technology Stack

- **Framework**: Next.js 13 (Page Router)
- **Frontend Core**: React 18, TypeScript 5
- **Styling**: Tailwind CSS, CSS Variables
- **AI Integration**: Google Generative AI (Gemini API) with rule-based fallback system
- **Icons**: React Icons (FontAwesome)
- **Deployment**: Netlify / Vercel

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v16.x or later)
- npm (v7.x or later)

### Installation & Run

1. Clone the repository:
   ```bash
   git clone https://github.com/Dharshini-8/Ai-Based-Education-Equity-System.git
   cd Ai-Based-Education-Equity-System
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Netlify Deployment

The project contains a pre-configured `netlify.toml` for automated Netlify deployment:

1. Push latest code to GitHub:
   ```bash
   git add .
   git commit -m "Update project files and README"
   git push origin main
   ```
2. Import project in [Netlify Dashboard](https://app.netlify.com).
3. Confirm build command (`npm run build`) and deploy!

---

## 📄 License

This project is licensed under the MIT License.