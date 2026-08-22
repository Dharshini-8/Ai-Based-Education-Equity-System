import type { NextApiRequest, NextApiResponse } from 'next';

export type Internship = {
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
  applyLink?: string;
};

const mockInternships: Internship[] = [
  {
    id: 'int-1',
    title: 'Software Engineering Intern',
    company: 'Google',
    logo: '🔍',
    location: 'Bangalore',
    workType: 'Hybrid',
    field: 'Software Engineering',
    stipend: '₹80,000 / month',
    duration: '3 Months',
    postedDate: '2 days ago',
    deadline: '2026-09-15',
    description: 'Join our core engineering team to build scalable software solutions, solve algorithmic challenges, and collaborate with world-class engineers.',
    requirements: ['Proficiency in Data Structures & Algorithms', 'Experience with C++, Java, or Python', 'Currently pursuing B.Tech/M.Tech in CS or related field'],
    perks: ['Certificate', 'Letter of Recommendation', 'Pre-Placement Offer (PPO) opportunity', 'Free meals']
  },
  {
    id: 'int-2',
    title: 'Data Science Intern',
    company: 'Microsoft',
    logo: '💻',
    location: 'Hyderabad',
    workType: 'Hybrid',
    field: 'Data Science',
    stipend: '₹75,000 / month',
    duration: '6 Months',
    postedDate: '1 week ago',
    deadline: '2026-09-30',
    description: 'Work with massive datasets to train AI models, generate insights, and contribute to cutting-edge machine learning projects.',
    requirements: ['Solid foundation in Python, Pandas, and NumPy', 'Knowledge of Machine Learning algorithms', 'Familiarity with SQL and data visualization tools'],
    perks: ['Certificate', 'Mentorship from Senior Scientists', 'Flexible working hours']
  },
  {
    id: 'int-3',
    title: 'Product Management Intern',
    company: 'Zomato',
    logo: '🍕',
    location: 'Gurugram',
    workType: 'Onsite',
    field: 'Product Management',
    stipend: '₹40,000 / month',
    duration: '3 Months',
    postedDate: '3 days ago',
    deadline: '2026-09-20',
    description: 'Analyze user behavior, design user flows, define feature requirements, and work closely with engineering and design teams.',
    requirements: ['Strong analytical and problem-solving skills', 'Excellent written and verbal communication', 'Basic understanding of UI/UX principles'],
    perks: ['Certificate', 'Casual dress code', 'Team outings', 'Food discounts']
  },
  {
    id: 'int-4',
    title: 'Frontend Developer Intern (React/Next.js)',
    company: 'Swiggy',
    logo: '🍔',
    location: 'Remote',
    workType: 'Remote',
    field: 'Software Engineering',
    stipend: '₹35,000 / month',
    duration: '4 Months',
    postedDate: 'Yesterday',
    deadline: '2026-09-10',
    description: 'Build responsive, accessible, and fast web applications using Next.js, React, and modern Tailwind CSS.',
    requirements: ['Experience with HTML, CSS, JavaScript, React', 'Familiarity with REST APIs', 'Good understanding of responsive design'],
    perks: ['Certificate', 'Remote work flexibility', 'Learning stipend']
  },
  {
    id: 'int-5',
    title: 'UI/UX Design Intern',
    company: 'Flipkart',
    logo: '🛍️',
    location: 'Bangalore',
    workType: 'Hybrid',
    field: 'UX Design',
    stipend: '₹45,000 / month',
    duration: '3 Months',
    postedDate: '4 days ago',
    deadline: '2026-09-25',
    description: 'Craft beautiful user interfaces, wireframes, and prototypes for mobile and web platforms serving millions of consumers.',
    requirements: ['Proficiency in Figma or Adobe XD', 'Portfolio showcasing UI/UX projects', 'Strong understanding of visual hierarchy'],
    perks: ['Certificate', 'Mentorship', 'Design workshop passes']
  },
  {
    id: 'int-6',
    title: 'Cloud & DevOps Intern',
    company: 'Amazon',
    logo: '📦',
    location: 'Chennai',
    workType: 'Onsite',
    field: 'Cloud Computing',
    stipend: '₹70,000 / month',
    duration: '6 Months',
    postedDate: '5 days ago',
    deadline: '2026-09-28',
    description: 'Assist with AWS infrastructure management, CI/CD pipelines, containerization, and system monitoring.',
    requirements: ['Basic knowledge of Linux, Docker, and AWS', 'Scripting ability in Bash or Python', 'Understanding of networking principles'],
    perks: ['Certificate', 'PPO possibility', 'AWS certification voucher']
  },
  {
    id: 'int-7',
    title: 'Financial Analyst Intern',
    company: 'Deloitte',
    logo: '📊',
    location: 'Mumbai',
    workType: 'Hybrid',
    field: 'Finance',
    stipend: '₹30,000 / month',
    duration: '3 Months',
    postedDate: '1 week ago',
    deadline: '2026-09-18',
    description: 'Perform financial modeling, market research, risk analysis, and client reporting for enterprise clients.',
    requirements: ['Pursuing degree in Finance, Accounting, or Economics', 'Advanced Excel skills', 'Strong analytical mindset'],
    perks: ['Certificate', 'Professional networking opportunities', 'Corporate discount program']
  },
  {
    id: 'int-8',
    title: 'Digital Marketing Intern',
    company: 'Paytm',
    logo: '📱',
    location: 'Noida',
    workType: 'Remote',
    field: 'Marketing',
    stipend: '₹25,000 / month',
    duration: '2 Months',
    postedDate: '3 days ago',
    deadline: '2026-09-12',
    description: 'Manage social media campaigns, analyze traffic metrics, execute SEO strategies, and create marketing copy.',
    requirements: ['Familiarity with Google Analytics & SEO', 'Creative copywriting skills', 'Active presence on social media platforms'],
    perks: ['Certificate', 'Flexible schedule', 'Performance bonus']
  }
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { search, company, location, workType, field } = req.query;

  let filtered = [...mockInternships];

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    filtered = filtered.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.field.toLowerCase().includes(q)
    );
  }

  if (company && typeof company === 'string' && company !== '') {
    filtered = filtered.filter(item => item.company.toLowerCase() === company.toLowerCase());
  }

  if (location && typeof location === 'string' && location !== '') {
    filtered = filtered.filter(item => item.location.toLowerCase() === location.toLowerCase());
  }

  if (workType && typeof workType === 'string' && workType !== '') {
    filtered = filtered.filter(item => item.workType.toLowerCase() === workType.toLowerCase());
  }

  if (field && typeof field === 'string' && field !== '') {
    filtered = filtered.filter(item => item.field.toLowerCase() === field.toLowerCase());
  }

  return res.status(200).json(filtered);
}
