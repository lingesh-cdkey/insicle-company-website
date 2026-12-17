import dotenv from 'dotenv';
import { pathToFileURL } from 'url';
import { connectDB } from '../config/db.js';
import Job from '../models/Job.js';
import Blog from '../models/Blog.js';

dotenv.config({ path: '../.env' });
dotenv.config();

export const SEED_JOBS = [
  {
    slug: 'python-backend-developer',
    title: 'Python Backend Developer',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Chennai (Hybrid)',
    experience: '2–4 Years',
    description: 'Build high-throughput FastAPI/Django services, data pipelines, and AI automation backends.',
    responsibilities: [
      'Design scalable REST APIs and asynchronous worker queues',
      'Integrate LLM/RAG workflows and vector search pipelines',
      'Write clean unit/integration tests and optimize SQL/NoSQL queries',
    ],
    skills: ['Python', 'FastAPI / Django', 'PostgreSQL', 'MongoDB', 'Docker', 'REST APIs'],
    benefits: ['Health insurance', 'Flexible hybrid hours', 'Annual learning stipend', 'Performance bonus'],
  },
  {
    slug: 'python-developer-intern',
    title: 'Python Developer Intern',
    department: 'Engineering',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3–6 Months',
    description: 'Hands-on mentorship building automation scripts, REST APIs, and data utilities with senior engineers.',
    responsibilities: [
      'Assist in backend endpoint development and automated testing',
      'Build internal data-processing utilities and API connectors',
      'Participate in agile standups and code reviews',
    ],
    skills: ['Python', 'Git', 'SQL basics', 'HTTP / JSON'],
    benefits: ['Monthly stipend', 'PPO conversion path', '1-on-1 mentorship', 'Completion certificate'],
  },
  {
    slug: 'java-full-stack-developer',
    title: 'Java Full Stack Developer',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Chennai (Hybrid)',
    experience: '3–5 Years',
    description: 'Architect enterprise microservices in Spring Boot paired with responsive React frontends.',
    responsibilities: [
      'Develop resilient Spring Boot microservices and JWT/OAuth security layers',
      'Build modular React + TypeScript dashboards and forms',
      'Collaborate with QA and DevOps on CI/CD pipelines',
    ],
    skills: ['Java 17+', 'Spring Boot', 'React', 'TypeScript', 'MySQL / PostgreSQL', 'Microservices'],
    benefits: ['Comprehensive medical cover', 'Hybrid flexibility', 'Certification sponsorship'],
  },
  {
    slug: 'java-full-stack-intern',
    title: 'Java Full Stack Intern',
    department: 'Engineering',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3–6 Months',
    description: 'Learn enterprise Java Spring Boot and modern React development on live sandbox modules.',
    responsibilities: [
      'Implement CRUD modules using Spring Boot and React',
      'Write JUnit tests and fix UI responsiveness bugs',
      'Document API endpoints using OpenAPI/Swagger',
    ],
    skills: ['Core Java', 'Spring Basics', 'HTML/CSS/JS', 'React basics'],
    benefits: ['Stipend provided', 'Full-time conversion opportunity', 'Structured bootcamp'],
  },
  {
    slug: 'mern-stack-developer',
    title: 'MERN Stack Developer',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Chennai (Hybrid)',
    experience: '1.5–4 Years',
    description: 'Own end-to-end feature delivery across MongoDB, Express, React, and Node.js applications.',
    responsibilities: [
      'Build pixel-accurate Tailwind + Framer Motion interfaces in React',
      'Architect secure Express APIs with Mongoose schemas and caching',
      'Optimize Core Web Vitals and bundle performance',
    ],
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS', 'JWT'],
    benefits: ['Health insurance', 'Mac/Linux workstation', '5-day work culture options', 'Annual bonus'],
  },
  {
    slug: 'mern-stack-intern',
    title: 'MERN Stack Intern',
    department: 'Engineering',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3–6 Months',
    description: 'Build real React components and Node.js APIs alongside INSICLE product engineers.',
    responsibilities: [
      'Translate Figma designs into responsive Tailwind React components',
      'Assist with Express validation and MongoDB query integration',
      'Contribute to internal product tooling',
    ],
    skills: ['JavaScript ES6+', 'React', 'Node.js', 'Tailwind CSS', 'Git'],
    benefits: ['Monthly stipend', 'Live product exposure', 'PPO opportunity'],
  },
  {
    slug: 'digital-marketing-specialist',
    title: 'Digital Marketing Specialist',
    department: 'Growth & Marketing',
    type: 'Full-Time',
    location: 'Chennai (On-site)',
    experience: '2–4 Years',
    description: 'Drive B2B organic growth, technical SEO, and high-ROI paid campaigns for INSICLE and clients.',
    responsibilities: [
      'Plan and optimize Google Ads, LinkedIn, and Meta lead-gen funnels',
      'Lead on-page/technical SEO audits and content calendars',
      'Analyze GA4 attribution and weekly conversion metrics',
    ],
    skills: ['Technical SEO', 'Google Ads', 'Meta Ads', 'GA4', 'Copywriting'],
    benefits: ['Performance incentives', 'Tool & course access', 'Medical cover'],
  },
  {
    slug: 'digital-marketing-intern',
    title: 'Digital Marketing Intern',
    department: 'Growth & Marketing',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3 Months',
    description: 'Support keyword research, social campaigns, landing page copy, and analytics reporting.',
    responsibilities: [
      'Conduct keyword and competitor SERP research',
      'Assist with LinkedIn & Instagram campaign creatives and scheduling',
      'Compile weekly traffic and engagement reports',
    ],
    skills: ['SEO fundamentals', 'Social Media', 'Content Writing', 'Canva / Analytics'],
    benefits: ['Monthly stipend', 'Hands-on ad budget exposure', 'PPO path'],
  },
  {
    slug: 'hr-talent-acquisition-executive',
    title: 'HR & Talent Acquisition Executive',
    department: 'People Operations',
    type: 'Full-Time',
    location: 'Chennai (On-site)',
    experience: '2–4 Years',
    description: 'Own technical hiring pipelines, employee engagement, and recruitment outsourcing coordination.',
    responsibilities: [
      'Source, screen, and coordinate interviews for engineering & growth roles',
      'Manage onboarding, HRIS records, and engagement initiatives',
      'Partner with client leads on staff augmentation placements',
    ],
    skills: ['Tech Recruiting', 'LinkedIn Recruiter', 'Stakeholder Management', 'HR Operations'],
    benefits: ['Incentives per closure', 'Health insurance', 'Collaborative team'],
  },
  {
    slug: 'hr-intern',
    title: 'HR Intern',
    department: 'People Operations',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3 Months',
    description: 'Learn end-to-end IT recruitment, candidate coordination, and people operations.',
    responsibilities: [
      'Screen resumes and schedule technical interview panels',
      'Support employee onboarding documentation and events',
      'Maintain ATS pipeline trackers',
    ],
    skills: ['Communication', 'MS Excel / Sheets', 'Sourcing basics'],
    benefits: ['Monthly stipend', 'Exposure to IT hiring', 'Completion certificate'],
  },
  {
    slug: 'business-development-executive',
    title: 'Business Development Executive (IT Services)',
    department: 'Sales & Partnerships',
    type: 'Full-Time',
    location: 'Chennai (On-site)',
    experience: '1.5–4 Years',
    description: 'Expand INSICLE B2B client base across custom software, SaaS products, and digital transformation.',
    responsibilities: [
      'Identify and qualify inbound/outbound enterprise & SME leads',
      'Conduct discovery calls and coordinate solution demos with tech leads',
      'Manage proposals, CRM pipeline hygiene, and deal closures',
    ],
    skills: ['B2B IT Sales', 'Consultative Selling', 'CRM Management', 'Proposal Writing'],
    benefits: ['Uncapped commission tiers', 'Travel allowance', 'Health cover'],
  },
  {
    slug: 'business-development-intern',
    title: 'Business Development Intern',
    department: 'Sales & Partnerships',
    type: 'Internship',
    location: 'Chennai (On-site)',
    experience: '3 Months',
    description: 'Work directly with senior BDEs on lead research, outreach cadences, and demo coordination.',
    responsibilities: [
      'Research target accounts and decision-makers',
      'Prepare pitch decks and update INSICLE CRM records',
      'Shadow product demos and discovery calls',
    ],
    skills: ['Communication', 'LinkedIn Outreach', 'Research', 'Presentation skills'],
    benefits: ['Stipend + deal incentives', 'Mentorship', 'PPO opportunity'],
  },
];

export const SEED_BLOGS = [
  {
    slug: 'scaling-enterprise-web-apps-with-react-and-clean-architecture',
    title: 'Scaling Enterprise Web Apps with Modular React & Clean API Boundaries',
    category: 'Engineering',
    date: '2026-11-18',
    readingTime: '6 min read',
    author: 'Siddharth Rajan',
    excerpt:
      'How separating domain state, design-system tokens, and resilient API contracts prevents frontend rewrites as enterprise teams grow.',
    content: [
      'Fast-growing digital businesses rarely hit performance walls because of React itself—they slow down when business rules leak into presentation components and every page duplicates API fetching logic.',
      'At INSICLE, we enforce three structural boundaries from sprint one: a centralized token layer for colors and elevation, a typed service layer for backend contracts, and route-level code splitting so users only download what they need.',
      'Combined with automated Lighthouse budgets and strict accessibility checks, teams ship weekly releases without sacrificing Core Web Vitals or visual consistency.',
    ],
  },
  {
    slug: 'practical-ai-automation-for-indian-smes-and-enterprises',
    title: 'Practical AI Automation: Moving Beyond Chatbots to Measurable ROI',
    category: 'AI & Data',
    date: '2026-11-02',
    readingTime: '5 min read',
    author: 'Vigneshwaran M.',
    excerpt:
      'Where Retrieval-Augmented Generation, invoice OCR, and SLA ticket routing actually save hundreds of operational hours every month.',
    content: [
      'Many organizations pilot generative AI as a standalone chat widget and struggle to tie it to revenue or cost savings. The highest ROI comes when AI sits quietly inside existing workflows.',
      'For example, combining OCR extraction with validation rules cuts accounts-payable entry time by over 70%, while RAG-assisted help desks surface verified policy answers directly inside agent consoles.',
      'Start with one high-volume bottleneck, establish human-in-the-loop confidence thresholds, and measure cycle-time reduction before expanding.',
    ],
  },
  {
    slug: 'unified-bi-dashboards-replacing-spreadsheet-chaos',
    title: 'Replacing Spreadsheet Chaos with Real-Time Business Intelligence',
    category: 'Business Intelligence',
    date: '2026-10-15',
    readingTime: '4 min read',
    author: 'Divya Krishnan',
    excerpt:
      'A blueprint for connecting CRM, accounting, and support metrics into a single executive cockpit without disrupting operations.',
    content: [
      'When finance, sales, and support maintain separate weekly spreadsheets, leadership meetings turn into debates over whose numbers are right.',
      'Building a unified BI layer begins with agreeing on five core metric definitions—net pipeline, gross margin, CAC, SLA compliance, and cash runway—and automating nightly or hourly syncs from source systems.',
      'Once teams trust the numbers, decisions accelerate from monthly retrospectives to daily course corrections.',
    ],
  },
  {
    slug: 'choosing-between-native-and-cross-platform-mobile-apps',
    title: 'Cross-Platform vs Native Mobile Engineering in 2026',
    category: 'Mobile & Cloud',
    date: '2026-09-28',
    readingTime: '5 min read',
    author: 'Ananya Sundaram',
    excerpt:
      'An objective framework for CTOs deciding between React Native, Flutter, and pure native stacks for customer and field apps.',
    content: [
      'Cross-platform frameworks have matured dramatically, allowing 90%+ code sharing across iOS and Android while delivering smooth 60fps animations and native module bridges.',
      'For 85% of B2B, SaaS, and consumer commerce apps, React Native or Flutter delivers faster iteration and unified QA without compromising UX.',
      'Pure native remains ideal when building heavy 3D rendering, ultra-low-latency audio DSP, or specialized hardware SDK integrations.',
    ],
  },
];

export async function seedDatabase() {
  for (const job of SEED_JOBS) {
    await Job.updateOne({ slug: job.slug }, { $set: job }, { upsert: true });
  }
  for (const blog of SEED_BLOGS) {
    await Blog.updateOne({ slug: blog.slug }, { $set: blog }, { upsert: true });
  }
  console.log(`Seeded ${SEED_JOBS.length} jobs and ${SEED_BLOGS.length} blogs.`);
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  connectDB()
    .then(seedDatabase)
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
