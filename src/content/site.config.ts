// Single source of truth for personal content. Edit this file to update
// anything shown across the site — no other files need to change.

export type Skill = {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps/Tools" | "AI & LLM" | "CS Fundamentals";
};

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  type: "work" | "education";
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
};

export const siteConfig = {
  name: "Kirety Chowdary Manne",
  title: "MERN Stack Developer",
  // Cycled in the hero title — keep these short, they replace {title} in place.
  roles: ["MERN Stack Developer", "AI Integration Specialist", "DSA Problem Solver"],
  tagline:
    "MERN stack developer building applications and integrating them with cutting-edge AI technologies — backed by strong DSA fundamentals.",
  description:
    "Portfolio and technology blog of Kirety Chowdary Manne — MERN stack developer specializing in AI-integrated web applications.",
  url: "https://example.com",
  email: "kiretyv@gmail.com",
  location: "Salur, India",
  resumeUrl: "/Kirety_Manne_Resume.pdf",
  availableForFreelance: true,
  availabilityNote: "Open to full-time roles and freelance projects",

  social: {
    github: "https://github.com/Kiretychowdary",
    linkedin: "https://www.linkedin.com/in/kirety-manne-954045297/",
    leetcode: "https://leetcode.com/u/kirety_ksvid_0007/",
  },

  about: {
    heading: "About Me",
    paragraphs: [
      "I'm a MERN stack developer who builds full-stack applications and integrates them with cutting-edge AI technologies — from LLM-powered features to context-aware agents that deliver real value to users.",
      "I have a strong foundation in Data Structures & Algorithms and enjoy turning that problem-solving mindset into innovative, production-ready applications using modern web technologies.",
    ],
    avatar: "/images/kirety-manne.jpg",
  },

  skills: [
    { name: "JavaScript", category: "Frontend" },
    { name: "React.js", category: "Frontend" },
    { name: "HTML5", category: "Frontend" },
    { name: "CSS3", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "Java", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MySQL", category: "Database" },
    { name: "SQL", category: "Database" },
    { name: "Docker", category: "DevOps/Tools" },
    { name: "Git", category: "DevOps/Tools" },
    { name: "GitHub", category: "DevOps/Tools" },
    { name: "AWS", category: "DevOps/Tools" },
    { name: "Figma", category: "DevOps/Tools" },
    { name: "LLM APIs", category: "AI & LLM" },
    { name: "AI Agent Workflows", category: "AI & LLM" },
    { name: "Retrieval-Augmented Generation", category: "AI & LLM" },
    { name: "Data Structures & Algorithms", category: "CS Fundamentals" },
    { name: "OOPS", category: "CS Fundamentals" },
    { name: "Operating Systems", category: "CS Fundamentals" },
    { name: "DBMS", category: "CS Fundamentals" },
    { name: "Computer Networks", category: "CS Fundamentals" },
  ] satisfies Skill[],

  certifications: [
    "Data Structures & Algorithms",
    "MERN Stack Development",
    "Python Foundations",
    "SQL Basics",
  ],

  experience: [
    {
      id: "exp-1",
      role: "Full Stack Developer Intern",
      org: "Vardhan Pvt. Ltd (Remote)",
      period: "June 2025 — Sept 2025",
      description:
        "Directed development of an AI-driven interview simulation platform using React, Node.js, and MongoDB, enabling 20-30 mock interviews daily. Integrated the Gemini API for domain-specific interview questions with personalized feedback, improving practice efficiency by 35%. Engineered secure RESTful APIs for authentication, analytics, and performance tracking, reducing system downtime by 20%, and implemented real-time dashboards used by 15-30 active testers.",
      type: "work",
    },
    {
      id: "edu-1",
      role: "Bachelor of Technology in Computer Science",
      org: "Vignan University, Guntur",
      period: "Aug 2022 — May 2026",
      description: "CGPA: 7.34",
      type: "education",
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "utrack",
      title: "UTrack",
      description:
        "A digital bill management platform where users scan and store receipts with automatic warranty tracking and expense categorization. Integrated Razorpay for real-time transaction capture and spending analytics with customizable budget alerts, plus a context-aware AI agent that answers spending queries from bill history. Built with JWT auth and containerized via Docker on Google Cloud Run.",
      tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Docker", "Gemini Multimodal"],
      image: "/images/placeholder/project-placeholder-1.svg",
      liveUrl: "https://musical-naiad-0639f5.netlify.app/",
      githubUrl: "https://github.com/Kiretychowdary/Utrack",
      featured: true,
    },
    {
      id: "acemyinterview",
      title: "AceMyInterview",
      description:
        "An AI-powered interview simulator with real-time feedback, reducing average user preparation time by 30%. Uses the Google Gemini API for NLP-based question generation and a custom analytics dashboard tracking 30+ mock interview sessions. Also implemented Ollama local LLM-based answer analysis (Qwen) for low-latency, cost-efficient evaluation.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Ollama/Qwen"],
      image: "/images/placeholder/project-placeholder-2.svg",
      liveUrl: "https://aiksvid.netlify.app/",
      githubUrl: "https://github.com/Kiretychowdary/AceMyInterview",
      featured: true,
    },
  ] satisfies Project[],

  achievements: [
    {
      id: "ach-1",
      title: "Global Rank 7.5k — LeetCode Weekly Challenge",
      description: "Ranked among 19k+ participants.",
    },
    {
      id: "ach-2",
      title: "Top 2% Performer — Ideathon Submission",
      description: "Vignan University, out of 500+ participants.",
    },
    {
      id: "ach-3",
      title: "1st Place — Web Project Submission",
      description: "Vignan University, 2025.",
    },
    {
      id: "ach-4",
      title: "3rd Place — Web Project Submission",
      description: "Vignan University, 2024.",
    },
  ] satisfies Achievement[],

  // No testimonials yet — the Testimonials section auto-hides when this is empty.
  testimonials: [] as Testimonial[],
};
