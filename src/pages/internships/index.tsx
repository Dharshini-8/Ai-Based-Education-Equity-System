import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { FaSearch, FaMapMarkerAlt, FaBriefcase, FaMoneyBillWave, FaClock, FaBookmark, FaRegBookmark, FaArrowLeft, FaCheckCircle, FaTimes } from 'react-icons/fa';

type Internship = {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  workType: 'Remote' | 'Hybrid' | 'Onsite';
  field: string;
  stipend: string;
  duration: string;
  postedDate: string;
  deadline: string;
  description: string;
  requirements: string[];
  perks: string[];
};

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [workTypeFilter, setWorkTypeFilter] = useState('');
  const [fieldFilter, setFieldFilter] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);

  // Application Modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    fetchInternships();
  }, [search, companyFilter, locationFilter, workTypeFilter, fieldFilter]);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (companyFilter) queryParams.append('company', companyFilter);
      if (locationFilter) queryParams.append('location', locationFilter);
      if (workTypeFilter) queryParams.append('workType', workTypeFilter);
      if (fieldFilter) queryParams.append('field', fieldFilter);

      const res = await fetch(`/api/internships?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setInternships(data);
      }
    } catch (err) {
      console.error('Error fetching internships:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleBookmark = (id: string) => {
    setSavedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleOpenApply = (internship: Internship) => {
    setSelectedInternship(internship);
    setApplyModalOpen(true);
    setApplySuccess(false);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInternship) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/internships/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          internshipId: selectedInternship.id,
          applicantName,
          applicantEmail,
          applicantPhone,
          coverLetter
        })
      });

      if (res.ok) {
        setApplySuccess(true);
        setTimeout(() => {
          setApplyModalOpen(false);
          setApplicantName('');
          setApplicantEmail('');
          setApplicantPhone('');
          setCoverLetter('');
          setApplySuccess(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Error submitting application:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Head>
        <title>Internship Opportunities | EduEquity AI</title>
        <meta name="description" content="Discover top internship opportunities tailored for students." />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Link href="/" className="text-gray-600 hover:text-primary flex items-center gap-2 font-medium transition">
              <FaArrowLeft /> Home
            </Link>
            <span className="text-gray-300">|</span>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              EduEquity Internships
            </h1>
          </div>
          <div className="text-sm font-semibold text-gray-600">
            Saved: <span className="text-primary font-bold">{savedIds.length}</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-12 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Launch Your Career With Top Internships</h2>
          <p className="text-blue-100 text-lg mb-8">
            Explore verified internship roles across technology, business, design, and analytics with leading organizations.
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl mx-auto flex items-center">
            <FaSearch className="absolute left-4 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search by position, skill, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-full text-gray-800 focus:outline-none shadow-lg text-sm sm:text-base"
            />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-8 flex-grow">
        {/* Filter Controls */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Company</label>
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            >
              <option value="">All Companies</option>
              <option value="Google">Google</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Amazon">Amazon</option>
              <option value="Zomato">Zomato</option>
              <option value="Swiggy">Swiggy</option>
              <option value="Flipkart">Flipkart</option>
              <option value="Deloitte">Deloitte</option>
              <option value="Paytm">Paytm</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Location</label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            >
              <option value="">All Locations</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Chennai">Chennai</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Noida">Noida</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Work Type</label>
            <select
              value={workTypeFilter}
              onChange={(e) => setWorkTypeFilter(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            >
              <option value="">All Types</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Field</label>
            <select
              value={fieldFilter}
              onChange={(e) => setFieldFilter(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
            >
              <option value="">All Fields</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Data Science">Data Science</option>
              <option value="Product Management">Product Management</option>
              <option value="UX Design">UX Design</option>
              <option value="Cloud Computing">Cloud Computing</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
        </div>

        {/* Internships Grid */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-3"></div>
            <p className="text-gray-500">Loading internships...</p>
          </div>
        ) : internships.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <h3 className="text-xl font-bold text-gray-700 mb-2">No Internships Found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search query to find more opportunities.</p>
            <button
              onClick={() => {
                setSearch('');
                setCompanyFilter('');
                setLocationFilter('');
                setWorkTypeFilter('');
                setFieldFilter('');
              }}
              className="btn btn-primary px-6 py-2.5 rounded-full text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internships.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl bg-blue-50 p-2 rounded-xl">{item.logo}</span>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                          <p className="text-sm font-semibold text-primary">{item.company}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleBookmark(item.id)}
                        className="text-gray-400 hover:text-primary transition p-2"
                        title={isSaved ? 'Remove bookmark' : 'Bookmark internship'}
                      >
                        {isSaved ? <FaBookmark className="text-primary text-xl" /> : <FaRegBookmark className="text-xl" />}
                      </button>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>

                    <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-primary" /> {item.location} ({item.workType})
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaMoneyBillWave className="text-green-500" /> {item.stipend}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaClock className="text-amber-500" /> {item.duration}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaBriefcase className="text-indigo-500" /> {item.field}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.requirements.map((req, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-400">Deadline: {item.deadline}</span>
                    <button
                      onClick={() => handleOpenApply(item)}
                      className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2 rounded-xl transition shadow-sm"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Application Modal */}
      {applyModalOpen && selectedInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative animate-scaleIn">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <FaTimes className="text-xl" />
            </button>

            {applySuccess ? (
              <div className="text-center py-8">
                <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Application Submitted!</h3>
                <p className="text-gray-600 text-sm">
                  Your application for <span className="font-semibold text-primary">{selectedInternship.title}</span> at {selectedInternship.company} has been received.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Apply for {selectedInternship.title}</h3>
                  <p className="text-sm text-primary font-medium">{selectedInternship.company} • {selectedInternship.location}</p>
                </div>

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="e.g. ananya@example.com"
                      className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="e.g. +91 9876543210"
                      className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Why are you a good fit? (Short Pitch)</label>
                    <textarea
                      rows={3}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Briefly highlight your skills and interest in this role..."
                      className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition shadow-md disabled:opacity-50"
                    >
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
