import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { 
  FaChalkboardTeacher, 
  FaUserGraduate, 
  FaBook, 
  FaCalendarAlt, 
  FaChartBar, 
  FaBrain, 
  FaSignOutAlt,
  FaBell,
  FaEnvelope,
  FaPlus,
  FaCheck,
  FaExclamationTriangle
} from 'react-icons/fa';

type StudentItem = {
  id: number;
  name: string;
  email: string;
  performance: number;
  lastActivity: string;
  status: 'Excelling' | 'On track' | 'Improving' | 'Needs help' | 'At risk';
};

const mockStudentsData: StudentItem[] = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@student.edu', performance: 85, lastActivity: '2 hours ago', status: 'On track' },
  { id: 2, name: 'Ananya Patel', email: 'ananya@student.edu', performance: 94, lastActivity: '1 day ago', status: 'Excelling' },
  { id: 3, name: 'Rohan Verma', email: 'rohan@student.edu', performance: 62, lastActivity: '3 hours ago', status: 'Needs help' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@student.edu', performance: 78, lastActivity: '4 hours ago', status: 'Improving' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@student.edu', performance: 55, lastActivity: '2 days ago', status: 'At risk' }
];

const mockCoursesData = [
  { id: 1, name: 'Mathematics 101', code: 'MATH-101', students: 32, progress: 68, schedule: 'MWF 09:00 AM' },
  { id: 2, name: 'Science Fundamentals', code: 'SCI-202', students: 28, progress: 75, schedule: 'MWF 11:00 AM' },
  { id: 3, name: 'History & Culture', code: 'HIST-105', students: 26, progress: 60, schedule: 'TTh 01:00 PM' }
];

const teacherSchedule = [
  { day: 'Monday', time: '09:00 AM - 10:30 AM', event: 'Lecture: Mathematics 101', room: 'Hall A-102' },
  { day: 'Monday', time: '11:00 AM - 12:30 PM', event: 'Lab: Science Fundamentals', room: 'Lab B-204' },
  { day: 'Tuesday', time: '02:00 PM - 04:00 PM', event: 'Student Office Hours', room: 'Faculty Office 3' },
  { day: 'Wednesday', time: '01:00 PM - 02:30 PM', event: 'Lecture: History & Culture', room: 'Lecture Room C' },
  { day: 'Thursday', time: '10:00 AM - 12:00 PM', event: 'Departmental Faculty Meeting', room: 'Conference Room 1' },
];

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'courses' | 'schedule' | 'ai-tools'>('dashboard');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState('Prof. Teacher');
  const [userEmail, setUserEmail] = useState('teacher@eduequity.org');
  const [students, setStudents] = useState<StudentItem[]>(mockStudentsData);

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

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setAiResponse(
        `AI Teaching Assistant Recommendations for "${aiPrompt}":\n\n` +
        `1. **Differentiated Instruction**: Group students by mastery level for targeted problem-solving exercises.\n` +
        `2. **Micro-Assessments**: Use 5-minute exit tickets at the end of class to gauge concept retention.\n` +
        `3. **Intervention Plan**: Schedule automated alerts for students with scores below 65% to offer tutoring support.`
      );
      setLoading(false);
    }, 1000);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'TC';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Teacher Dashboard - EduEquity AI</title>
      </Head>

      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white fixed inset-y-0 left-0 z-20 hidden md:flex flex-col shadow-xl">
        <div className="p-5 border-b border-primary-dark">
          <div className="flex items-center space-x-2">
            <FaChalkboardTeacher className="text-3xl text-blue-200" />
            <h1 className="text-xl font-bold tracking-tight">EduEquity AI</h1>
          </div>
          <p className="text-xs text-primary-light mt-1 font-medium">Faculty Portal</p>
        </div>

        {/* User Card */}
        <div className="p-4 bg-primary-dark/40 border-b border-primary-dark flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-white text-primary font-bold flex items-center justify-center text-sm shadow">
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
                  activeTab === 'dashboard' ? 'bg-white text-primary font-bold shadow-md' : 'hover:bg-primary-dark text-blue-100'
                }`}
              >
                <FaChartBar className="mr-3 text-lg" /> Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('students')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'students' ? 'bg-white text-primary font-bold shadow-md' : 'hover:bg-primary-dark text-blue-100'
                }`}
              >
                <FaUserGraduate className="mr-3 text-lg" /> Students Roster ({students.length})
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('courses')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'courses' ? 'bg-white text-primary font-bold shadow-md' : 'hover:bg-primary-dark text-blue-100'
                }`}
              >
                <FaBook className="mr-3 text-lg" /> Course Management
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'schedule' ? 'bg-white text-primary font-bold shadow-md' : 'hover:bg-primary-dark text-blue-100'
                }`}
              >
                <FaCalendarAlt className="mr-3 text-lg" /> Faculty Schedule
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('ai-tools')}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition ${
                  activeTab === 'ai-tools' ? 'bg-white text-primary font-bold shadow-md' : 'hover:bg-primary-dark text-blue-100'
                }`}
              >
                <FaBrain className="mr-3 text-lg text-yellow-300" /> AI Teaching Tools
              </button>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-primary-dark">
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
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Faculty Portal</span>
            <h1 className="text-2xl font-bold text-gray-800">Welcome back, {userName}!</h1>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
              <FaEnvelope className="text-primary" /> Logged in as: <span className="font-semibold text-gray-700">{userEmail}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button onClick={() => setActiveTab('ai-tools')} className="btn btn-primary text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5">
              <FaBrain /> AI Lesson Tools
            </button>
            <div className="h-10 w-10 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm shadow">
              {getInitials(userName)}
            </div>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-primary p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-primary text-sm">Total Students</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">86</p>
                <p className="text-xs text-gray-500 mt-1">Across 3 active courses</p>
              </div>

              <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-l-4 border-green-500 p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-green-700 text-sm">Average Performance</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">78%</p>
                <p className="text-xs text-gray-500 mt-1">↑ 3% improvement this month</p>
              </div>

              <div className="card bg-gradient-to-br from-amber-50 to-orange-50 border-l-4 border-amber-500 p-5 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-amber-700 text-sm">Attention Needed</h3>
                <p className="text-3xl font-extrabold text-gray-800 mt-2">
                  {students.filter(s => s.status === 'Needs help' || s.status === 'At risk').length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Students requiring intervention</p>
              </div>
            </div>

            {/* AI Assistant Quick Box */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold flex items-center mb-3 text-gray-800">
                <FaBrain className="text-primary mr-2 text-xl" /> AI Teaching Assistant
              </h2>
              <form onSubmit={handleAISubmit} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Ask for lesson plans, grading rubrics, or engagement ideas..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
                  required
                />
                <button type="submit" disabled={loading} className="btn btn-primary px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap">
                  {loading ? 'Generating...' : 'Get AI Ideas'}
                </button>
              </form>
              {aiResponse && (
                <div className="mt-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-sm text-gray-700 whitespace-pre-line">
                  {aiResponse}
                </div>
              )}
            </div>

            {/* Grid of Student Activity & Courses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Student Roster */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Recent Student Activity</h2>
                  <button onClick={() => setActiveTab('students')} className="text-primary text-xs font-semibold hover:underline">
                    View All Roster
                  </button>
                </div>
                <div className="divide-y divide-gray-100">
                  {students.slice(0, 4).map((s) => (
                    <div key={s.id} className="py-3 flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{s.name}</h4>
                        <p className="text-xs text-gray-400">{s.email}</p>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        s.status === 'Excelling' ? 'bg-green-100 text-green-700' :
                        s.status === 'On track' ? 'bg-blue-100 text-blue-700' :
                        s.status === 'Improving' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {s.status} ({s.performance}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Progress Overview */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Course Progress</h2>
                  <button onClick={() => setActiveTab('courses')} className="text-primary text-xs font-semibold hover:underline">
                    Manage Courses
                  </button>
                </div>
                <div className="space-y-4">
                  {mockCoursesData.map((c) => (
                    <div key={c.id} className="p-3.5 border border-gray-100 rounded-xl">
                      <div className="flex justify-between mb-1 text-sm font-bold text-gray-800">
                        <span>{c.name}</span>
                        <span className="text-xs text-primary">{c.students} Students</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${c.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STUDENTS ROSTER */}
        {activeTab === 'students' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Student Directory & Performance</h2>
              <span className="text-xs text-gray-500">Track real-time student engagement</span>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                  <tr>
                    <th className="px-6 py-3.5 text-left">Student Name</th>
                    <th className="px-6 py-3.5 text-left">Email Address</th>
                    <th className="px-6 py-3.5 text-left">Performance</th>
                    <th className="px-6 py-3.5 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-blue-50/30 transition">
                      <td className="px-6 py-4 font-bold text-gray-800">{st.name}</td>
                      <td className="px-6 py-4 text-gray-600">{st.email}</td>
                      <td className="px-6 py-4">
                        <div className="w-32 bg-gray-100 rounded-full h-2 mb-1">
                          <div
                            className={`h-2 rounded-full ${
                              st.performance >= 80 ? 'bg-green-500' : st.performance >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${st.performance}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold">{st.performance}%</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 text-xs rounded-full font-semibold ${
                          st.status === 'Excelling' ? 'bg-green-100 text-green-700' :
                          st.status === 'On track' ? 'bg-blue-100 text-blue-700' :
                          st.status === 'Improving' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {st.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: COURSE MANAGEMENT */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-800">Course Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockCoursesData.map((crs) => (
                <div key={crs.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-primary bg-blue-50 px-2.5 py-1 rounded-md">{crs.code}</span>
                    <h3 className="text-lg font-bold text-gray-800 mt-3">{crs.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">Schedule: {crs.schedule}</p>
                    <p className="text-xs font-semibold text-gray-700 mt-3">{crs.students} Enrolled Students</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-gray-400">Progress: {crs.progress}%</span>
                    <button className="btn btn-primary text-xs px-3.5 py-2 rounded-xl font-semibold">
                      Manage Syllabus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FACULTY SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-800">Faculty Teaching Schedule</h2>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="divide-y divide-gray-100">
                {teacherSchedule.map((item, idx) => (
                  <div key={idx} className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 hover:bg-blue-50/40 transition">
                    <div className="flex items-center space-x-4">
                      <span className="w-24 text-xs font-bold text-primary uppercase bg-blue-50 px-3 py-1.5 rounded-lg text-center">{item.day}</span>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{item.event}</h4>
                        <p className="text-xs text-gray-500">{item.room}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AI TEACHING TOOLS */}
        {activeTab === 'ai-tools' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 flex items-center mb-2">
                <FaBrain className="text-primary mr-2 text-2xl" /> AI Assistant for Educators
              </h2>
              <p className="text-xs text-gray-500 mb-6">Generate automated lesson plans, exam questions, or personalized feedback for students.</p>

              <form onSubmit={handleAISubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Instruction / AI Request</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Generate a 45-minute interactive lesson plan for teaching Quadratic Equations with group exercises."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="w-full p-3.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary px-6 py-3 rounded-xl text-sm font-bold">
                  {loading ? 'Generating Content...' : 'Generate AI Teaching Materials'}
                </button>
              </form>

              {aiResponse && (
                <div className="mt-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                  <h3 className="font-bold text-primary mb-2 flex items-center gap-1.5"><FaCheck /> AI Output:</h3>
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