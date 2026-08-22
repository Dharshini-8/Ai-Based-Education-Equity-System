import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  FaGraduationCap, 
  FaBook, 
  FaCalendarAlt, 
  FaChartBar, 
  FaBrain, 
  FaSignOutAlt,
  FaBell,
  FaTasks,
  FaClock,
  FaCheckCircle,
  FaEnvelope,
  FaUserCircle,
  FaPlayCircle
} from 'react-icons/fa';

type Course = {
  id: number;
  name: string;
  code: string;
  instructor: string;
  progress: number;
  nextLesson: string;
  lessonsCount: number;
  category: string;
};

type Assignment = {
  id: number;
  title: string;
  course: string;
  due: string;
  status: 'pending' | 'urgent' | 'completed';
  instructions: string;
};

const initialCourses: Course[] = [
  { id: 1, name: 'Mathematics 101', code: 'MATH-101', instructor: 'Prof. Anderson', progress: 65, nextLesson: 'Quadratic Equations & Functions', lessonsCount: 24, category: 'STEM' },
  { id: 2, name: 'Science Fundamentals', code: 'SCI-202', instructor: 'Dr. Sarah Jenkins', progress: 72, nextLesson: 'Cell Biology & Mitochondria', lessonsCount: 18, category: 'STEM' },
  { id: 3, name: 'History & Culture', code: 'HIST-105', instructor: 'Dr. Robert Lang', progress: 58, nextLesson: 'The Renaissance & Humanism', lessonsCount: 15, category: 'Humanities' },
  { id: 4, name: 'Web Development Basics', code: 'CS-110', instructor: 'Eng. Alex Vance', progress: 85, nextLesson: 'Responsive Design & Flexbox', lessonsCount: 30, category: 'Computer Science' }
];

const initialAssignments: Assignment[] = [
  { id: 1, title: 'Math Problem Set 3', course: 'Mathematics 101', due: 'In 2 days', status: 'pending', instructions: 'Solve problems 1 through 15 from Chapter 4.' },
  { id: 2, title: 'Science Lab Report', course: 'Science Fundamentals', due: 'Tomorrow, 11:59 PM', status: 'urgent', instructions: 'Submit 3-page report on microscope cell observations.' },
  { id: 3, title: 'History Essay: Industrial Revolution', course: 'History & Culture', due: 'In 5 days', status: 'pending', instructions: 'Write a 1200-word analysis on societal impacts.' },
  { id: 4, title: 'Linear Algebra Quiz', course: 'Mathematics 101', due: 'Completed', status: 'completed', instructions: 'Online quiz completed with score 94%.' }
];

const scheduleData = [
  { day: 'Monday', time: '09:00 AM - 10:30 AM', subject: 'Mathematics 101', room: 'Hall A-102' },
  { day: 'Monday', time: '11:00 AM - 12:30 PM', subject: 'Science Fundamentals', room: 'Lab B-204' },
  { day: 'Tuesday', time: '01:00 PM - 02:30 PM', subject: 'Web Development Basics', room: 'Computer Lab 3' },
  { day: 'Wednesday', time: '10:00 AM - 11:30 AM', subject: 'History & Culture', room: 'Lecture Room C' },
  { day: 'Thursday', time: '01:00 PM - 02:30 PM', subject: 'Web Development Basics', room: 'Computer Lab 3' },
  { day: 'Friday', time: '09:00 AM - 10:30 AM', subject: 'Mathematics 101', room: 'Hall A-102' },
];

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'assignments' | 'schedule' | 'ai-tutor'>('dashboard');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState('Student User');
  const [userEmail, setUserEmail] = useState('student@eduequity.org');
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [courses] = useState<Course[]>(initialCourses);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user') || localStorage.getItem('institutionUser') || localStorage.getItem('institution_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.name) setUserName(parsed.name);
        if (parsed?.email) setUserEmail(parsed.email);
      }
    } catch (e) {}
  }, []);

  const toggleAssignmentStatus = (id: number) => {
    setAssignments(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'completed' ? 'pending' : 'completed', due: item.status === 'completed' ? 'In 3 days' : 'Completed' }
          : item
      )
    );
  };

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setAiResponse(
        `Here is a tailored explanation for "${aiPrompt}":\n\n` +
        `• **Core Concept**: Break complex topics into smaller, logical modules.\n` +
        `• **Key Formula / Rule**: Review fundamental equations or principles daily.\n` +
        `• **Practical Application**: Practice with example problems and verify your intermediate steps.\n\n` +
        `Would you like me to generate a practice quiz or step-by-step example on this topic?`
      );
      setLoading(false);
    }, 1000);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'ST';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Student Dashboard - EduEquity AI</title>
      </Head>

      {/* Sidebar */}
      <aside className="w-64 bg-secondary text-white fixed inset-y-0 left-0 z-20 hidden md:flex flex-col shadow-xl">
        <div className="p-5 border-b border-secondary-dark">
          <div className="flex items-center space-x-2">
            <FaGraduationCap className="text-3xl text-blue-200" />
            <h1 className="text-xl font-bold tracking-tight">EduEquity AI</h1>
          </div>
          <p className="text-xs text-secondary-light mt-1 font-medium">Student Portal</p>
        </div>

        {/* User Card */}
        <div className="p-4 bg-secondary-dark/40 border-b border-secondary-dark flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-white text-secondary font-bold flex items-center justify-center text-sm shadow">
            {getInitials(userName)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate text-white">{userName}</p>
            <p className="text-xs text-blue-200 truncate flex items-center gap-1">
              <FaEnvelope className="text-[10px]" /> {userEmail}
            </p>
          </div>
        </div>

        <nav className="flex-grow py-4 px-2">
          <ul className="space-y-1 text-sm font-medium">
            <li>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'dashboard' ? 'bg-white text-secondary font-bold shadow-md' : 'hover:bg-secondary-dark text-blue-100'
                }`}
              >
                <FaChartBar className="mr-3 text-lg" /> Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('courses')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'courses' ? 'bg-white text-secondary font-bold shadow-md' : 'hover:bg-secondary-dark text-blue-100'
                }`}
              >
                <FaBook className="mr-3 text-lg" /> My Courses ({courses.length})
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('assignments')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'assignments' ? 'bg-white text-secondary font-bold shadow-md' : 'hover:bg-secondary-dark text-blue-100'
                }`}
              >
                <FaTasks className="mr-3 text-lg" /> Assignments ({assignments.filter(a => a.status !== 'completed').length})
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'schedule' ? 'bg-white text-secondary font-bold shadow-md' : 'hover:bg-secondary-dark text-blue-100'
                }`}
              >
                <FaCalendarAlt className="mr-3 text-lg" /> Schedule & Timer
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('ai-tutor')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'ai-tutor' ? 'bg-white text-secondary font-bold shadow-md' : 'hover:bg-secondary-dark text-blue-100'
                }`}
              >
                <FaBrain className="mr-3 text-lg text-yellow-300" /> AI Tutor Assistant
              </button>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-secondary-dark">
          <Link
            href="/auth/login"
            onClick={() => {
              localStorage.removeItem('user');
              localStorage.removeItem('institutionUser');
              localStorage.removeItem('institution_user');
            }}
            className="flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-red-500/20 hover:bg-red-500 text-white transition text-sm font-semibold"
          >
            <FaSignOutAlt className="mr-2" /> Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow md:ml-64 p-4 md:p-8">
        {/* Header Bar */}
        <div className="mb-8 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Student Portal</span>
            <h1 className="text-2xl font-bold text-gray-800">Welcome back, {userName}!</h1>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
              <FaEnvelope className="text-secondary" /> Logged in as: <span className="font-semibold text-gray-700">{userEmail}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link href="/focus-timer" className="btn btn-secondary text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5">
              <FaClock /> Focus Timer
            </Link>
            <div className="h-10 w-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center text-sm shadow">
              {getInitials(userName)}
            </div>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="card bg-gradient-to-br from-indigo-50 to-blue-50 border-l-4 border-secondary p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-secondary text-sm">Overall Progress</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">74%</p>
                <p className="text-xs text-gray-500 mt-1">↑ 6% growth this week</p>
              </div>

              <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-blue-700 text-sm">Study Time</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">14.2 hrs</p>
                <p className="text-xs text-gray-500 mt-1">Logged across courses</p>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-l-4 border-purple-500 p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-purple-700 text-sm">Pending Tasks</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">{assignments.filter(a => a.status !== 'completed').length}</p>
                <p className="text-xs text-gray-500 mt-1">Assignments due soon</p>
              </div>
            </div>

            {/* AI Tutor Quick Box */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold flex items-center mb-3 text-gray-800">
                <FaBrain className="text-secondary mr-2 text-xl" /> AI Personal Tutor
              </h2>
              <form onSubmit={handleAISubmit} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Ask a question about your subjects..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-secondary"
                  required
                />
                <button type="submit" disabled={loading} className="btn btn-secondary px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap">
                  {loading ? 'Thinking...' : 'Ask AI'}
                </button>
              </form>
              {aiResponse && (
                <div className="mt-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-sm text-gray-700 whitespace-pre-line">
                  {aiResponse}
                </div>
              )}
            </div>

            {/* Grid of Courses & Assignments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Courses */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Enrolled Courses</h2>
                  <button onClick={() => setActiveTab('courses')} className="text-secondary text-xs font-semibold hover:underline">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {courses.slice(0, 3).map((course) => (
                    <div key={course.id} className="p-3.5 border border-gray-100 rounded-xl hover:border-secondary/30 transition">
                      <div className="flex justify-between mb-1.5 text-sm font-bold text-gray-800">
                        <span>{course.name}</span>
                        <span className="text-xs text-secondary">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: `${course.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Assignments */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Pending Assignments</h2>
                  <button onClick={() => setActiveTab('assignments')} className="text-secondary text-xs font-semibold hover:underline">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {assignments.filter(a => a.status !== 'completed').map((asgn) => (
                    <div key={asgn.id} className="p-3.5 border border-gray-100 rounded-xl flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{asgn.title}</h4>
                        <p className="text-xs text-gray-500">{asgn.course} • Due {asgn.due}</p>
                      </div>
                      <button
                        onClick={() => toggleAssignmentStatus(asgn.id)}
                        className="text-xs bg-gray-100 hover:bg-secondary hover:text-white px-3 py-1.5 rounded-lg text-gray-700 transition"
                      >
                        Mark Done
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MY COURSES */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-800">My Enrolled Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courses.map((c) => (
                <div key={c.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold text-secondary bg-blue-50 px-2.5 py-1 rounded-md">{c.code}</span>
                      <h3 className="text-lg font-bold text-gray-800 mt-2">{c.name}</h3>
                      <p className="text-xs text-gray-500">Instructor: {c.instructor}</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">{c.category}</span>
                  </div>

                  <div className="my-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Course Completion</span>
                      <span className="font-bold">{c.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div className="bg-secondary h-2.5 rounded-full" style={{ width: `${c.progress}%` }} />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl mb-4 text-xs text-gray-700">
                    <span className="font-semibold">Next Lecture:</span> {c.nextLesson}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{c.lessonsCount} Total Modules</span>
                    <button className="btn btn-secondary text-xs px-4 py-2 rounded-xl flex items-center gap-1.5">
                      <FaPlayCircle /> Continue Course
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ASSIGNMENTS */}
        {activeTab === 'assignments' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Assignments & Homework</h2>
              <span className="text-xs text-gray-500">Click button to toggle completion status</span>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y divide-gray-100">
              {assignments.map((item) => (
                <div key={item.id} className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-base font-bold ${item.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {item.title}
                      </h3>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        item.status === 'completed' ? 'bg-green-100 text-green-700' :
                        item.status === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-secondary">{item.course}</p>
                    <p className="text-xs text-gray-600">{item.instructions}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><FaClock /> {item.due}</p>
                  </div>

                  <button
                    onClick={() => toggleAssignmentStatus(item.id)}
                    className={`btn text-xs px-5 py-2.5 rounded-xl font-semibold transition ${
                      item.status === 'completed'
                        ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {item.status === 'completed' ? 'Undo Completion' : 'Mark Completed'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Weekly Class Timetable</h2>
              <Link href="/focus-timer" className="btn btn-secondary text-xs px-4 py-2 rounded-xl flex items-center gap-1.5">
                <FaClock /> Launch Focus Timer
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="divide-y divide-gray-100">
                {scheduleData.map((slot, idx) => (
                  <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 hover:bg-blue-50/40 transition">
                    <div className="flex items-center space-x-4">
                      <span className="w-24 text-xs font-bold text-secondary uppercase bg-blue-50 px-3 py-1.5 rounded-lg text-center">{slot.day}</span>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{slot.subject}</h4>
                        <p className="text-xs text-gray-500">{slot.room}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">{slot.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AI TUTOR */}
        {activeTab === 'ai-tutor' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 flex items-center mb-2">
                <FaBrain className="text-secondary mr-2 text-2xl" /> AI Interactive Learning Assistant
              </h2>
              <p className="text-xs text-gray-500 mb-6">Ask questions about mathematics, science, literature, or programming for instant explanations.</p>

              <form onSubmit={handleAISubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Question / Topic</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Can you explain Photosynthesis or how Newton's Second Law works with an example?"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="w-full p-3.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-secondary"
                    required
                  />
                </div>
                <button type="submit" disabled={loading} className="btn btn-secondary px-6 py-3 rounded-xl text-sm font-bold">
                  {loading ? 'Analyzing Topic...' : 'Ask AI Assistant'}
                </button>
              </form>

              {aiResponse && (
                <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                  <h3 className="font-bold text-secondary mb-2 flex items-center gap-1.5"><FaCheckCircle /> Solution & Explanation:</h3>
                  {aiResponse}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}