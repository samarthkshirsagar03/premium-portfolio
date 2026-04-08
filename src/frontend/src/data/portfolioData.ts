// ============================================================
// PORTFOLIO DATA FILE
// ============================================================
// This is the ONLY file you need to edit to update your portfolio.
// Search for "EDIT:" comments to find every customizable field.
// ============================================================

import type { PortfolioData } from "../types/portfolio";

const portfolioData: PortfolioData = {
  // ─────────────────────────────────────────────────────────
  // PERSONAL INFO
  // ─────────────────────────────────────────────────────────
  personal: {
    name: "Alex Rivera", // EDIT: Your full name
    title: "CS Student & Developer", // EDIT: Your title / role
    tagline: "CS Student · Builder · Open Source Contributor", // EDIT: Hero tagline
    bio: `I'm a Junior studying Computer Science at State University, passionate about building software that solves real problems. 
I love exploring everything from web development to machine learning, and I'm always looking for the next hackathon, research opportunity, or side project to sink my teeth into. 
When I'm not in class or grinding code, you'll find me contributing to open source, mentoring peers at the CS club, or obsessing over clean UI.`, // EDIT: Your bio (shown in About section)
    bioShort:
      "CS Junior at State University — building cool things, winning hackathons, and exploring the edges of tech.", // EDIT: Short bio for meta/SEO
    location: "State University, CA", // EDIT: Your city / campus
    email: "alex.rivera@university.edu", // EDIT: Your contact email
    availableForWork: true, // EDIT: Set to false if not available
    avatarUrl: "/assets/generated/hero-portrait.jpg", // EDIT: Path to your photo
  },

  // ─────────────────────────────────────────────────────────
  // SKILLS
  // Group your skills by category. Level is 0–100.
  // ─────────────────────────────────────────────────────────
  skills: [
    {
      category: "Frontend", // EDIT: Category name
      skills: [
        { name: "React", level: 82 }, // EDIT: Skill name & level
        { name: "TypeScript", level: 75 },
        { name: "JavaScript", level: 85 },
        { name: "HTML / CSS", level: 88 },
        { name: "Tailwind CSS", level: 78 },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Python", level: 80 },
        { name: "Node.js", level: 72 },
        { name: "Express.js", level: 68 },
        { name: "SQL", level: 70 },
        { name: "Git", level: 83 },
      ],
    },
    {
      category: "Tools & Workflow",
      skills: [
        { name: "VS Code", level: 90 },
        { name: "GitHub", level: 82 },
        { name: "Figma", level: 65 },
        { name: "Docker (basics)", level: 55 },
        { name: "Linux / CLI", level: 70 },
      ],
    },
  ],

  // ─────────────────────────────────────────────────────────
  // PROJECTS
  // ─────────────────────────────────────────────────────────
  projects: [
    {
      id: "project-1",
      title: "Campus Event Finder", // EDIT: Project title
      description:
        "A web app for browsing, filtering, and bookmarking campus events by category, date, and department.", // EDIT: Short description
      longDescription:
        "Built with React and TypeScript, featuring real-time search and dynamic filters. Pulls event data from a mock API and stores bookmarks in localStorage.", // EDIT: Long description (optional)
      tech: ["React", "TypeScript", "Tailwind CSS", "REST API"], // EDIT: Technologies used
      category: "Web", // EDIT: "Web" | "Academic" | "Tools"
      githubUrl: "https://github.com/alex-rivera/campus-event-finder", // EDIT: GitHub URL
      liveUrl: "https://campus-events-demo.vercel.app", // EDIT: Live demo URL
      imageUrl: "/assets/generated/project-campus.jpg", // EDIT: Project screenshot
      featured: false,
      year: 2025,
    },
    {
      id: "project-2",
      title: "Study Group Matcher",
      description:
        "Algorithm-based app that matches students into optimal study groups based on class schedules, learning styles, and availability.",
      longDescription:
        "Python + Flask backend with a greedy matching algorithm. React frontend with drag-and-drop availability picker. Built for a Data Structures course final project.",
      tech: ["Python", "Flask", "React", "SQLite"],
      category: "Academic",
      githubUrl: "https://github.com/alex-rivera/study-group-matcher",
      imageUrl: "/assets/generated/project-studygroup.jpg",
      featured: false,
      year: 2024,
    },
    {
      id: "project-3",
      title: "Expense Tracker",
      description:
        "Personal finance tracker to log income and expenses, set budgets, and visualize spending habits with clean charts.",
      longDescription:
        "Class project for Software Engineering. Vanilla React with localStorage persistence, Chart.js for visualizations, and CSV export.",
      tech: ["React", "JavaScript", "Chart.js", "LocalStorage"],
      category: "Academic",
      githubUrl: "https://github.com/alex-rivera/expense-tracker",
      liveUrl: "https://expense-tracker-ar.vercel.app",
      imageUrl: "/assets/generated/project-expense.jpg",
      featured: false,
      year: 2024,
    },
    {
      id: "project-4",
      title: "Weather Dashboard",
      description:
        "Real-time weather app with 7-day forecasts, interactive maps, and city search powered by the OpenWeather API.",
      tech: ["JavaScript", "OpenWeather API", "CSS", "HTML5"],
      category: "Web",
      githubUrl: "https://github.com/alex-rivera/weather-dashboard",
      liveUrl: "https://weather-ar.vercel.app",
      imageUrl: "/assets/generated/project-weather.jpg",
      featured: false,
      year: 2024,
    },
    {
      id: "project-5",
      title: "Portfolio Website",
      description:
        "This very portfolio — a handcrafted, animated personal site built to showcase my work and stand out when applying to internships.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      category: "Web",
      githubUrl: "https://github.com/alex-rivera/portfolio",
      liveUrl: "https://alexrivera.dev",
      imageUrl: "/assets/generated/project-portfolio.jpg",
      featured: true,
      year: 2025,
    },
    {
      id: "project-6",
      title: "Algorithm Visualizer",
      description:
        "Interactive visualizer for sorting algorithms (Bubble, Merge, Quick, Heap) with step-by-step animation controls and Big-O annotations.",
      tech: ["JavaScript", "Canvas API", "HTML5", "CSS"],
      category: "Tools",
      githubUrl: "https://github.com/alex-rivera/algo-visualizer",
      liveUrl: "https://algo-viz-ar.vercel.app",
      imageUrl: "/assets/generated/project-algo.jpg",
      featured: true,
      year: 2023,
    },
  ],

  // ─────────────────────────────────────────────────────────
  // EXPERIENCE / TIMELINE
  // ─────────────────────────────────────────────────────────
  experience: [
    {
      id: "exp-1",
      company: "TechCorp Inc.", // EDIT: Company name
      role: "Software Engineering Intern", // EDIT: Your role/title
      type: "Internship", // EDIT: Employment type
      startDate: "May 2024", // EDIT: Start date
      endDate: "Aug 2024", // EDIT: End date or "Present"
      location: "San Francisco, CA (Hybrid)", // EDIT: Location
      description:
        "Joined the Core Platform team for a summer internship, contributing to production backend services and internal developer tooling used across 200+ engineers.", // EDIT: Role description
      highlights: [
        // EDIT: Key achievements (2–4 bullets)
        "Built and shipped 3 REST API endpoints in Go, handling 10K+ daily requests in production",
        "Collaborated in Agile sprints — daily standups, sprint planning, and code reviews",
        "Reduced CI pipeline runtime by 22% by optimizing Docker layer caching strategies",
        "Presented final project demo to 30+ engineers at intern showcase",
      ],
      technologies: ["Go", "Docker", "PostgreSQL", "REST APIs", "Agile / Jira"],
    },
    {
      id: "exp-2",
      company: "State University CS Dept.",
      role: "Undergraduate Research Assistant",
      type: "Part-time",
      startDate: "Jan 2024",
      endDate: "Present",
      location: "On-campus",
      description:
        "Working with Prof. Chen's ML Research Lab on efficient neural network pruning techniques for edge devices. Contributing to a paper targeting ICML 2025.",
      highlights: [
        "Implemented and benchmarked 4 pruning strategies on ResNet-50, achieving 3× speedup with <1% accuracy drop",
        "Co-authored a research paper draft currently under peer review",
        "Presented interim findings at the department's undergraduate research symposium",
        "Maintained reproducible experiment pipelines using Python + Weights & Biases",
      ],
      technologies: ["Python", "PyTorch", "Weights & Biases", "NumPy", "LaTeX"],
    },
    {
      id: "exp-3",
      company: "University Tech Club",
      role: "Web Developer",
      type: "Part-time",
      startDate: "Sep 2023",
      endDate: "Dec 2023",
      location: "On-campus",
      description:
        "Built and maintained the club's public website and internal member portal, improving event attendance and club visibility across campus.",
      highlights: [
        "Redesigned the club website from scratch — traffic increased by 3× in 2 months",
        "Built an event RSVP system integrated with Google Calendar API",
        "Managed Vercel hosting, domain setup, and monthly deployments",
        "Ran 3 workshops on React basics, onboarding 5 new student contributors",
      ],
      technologies: [
        "React",
        "Tailwind CSS",
        "Vercel",
        "Google Calendar API",
        "Git",
      ],
    },
  ],

  // ─────────────────────────────────────────────────────────
  // CONTACT INFO
  // ─────────────────────────────────────────────────────────
  contact: {
    email: "alex.rivera@university.edu", // EDIT: Your email
    linkedin: "https://linkedin.com/in/alex-rivera-cs", // EDIT: LinkedIn URL
    github: "https://github.com/alex-rivera", // EDIT: GitHub URL
    twitter: "https://twitter.com/alexrivera_dev", // EDIT: Twitter/X URL (optional)
    website: "https://alexrivera.dev", // EDIT: Personal website (optional)
    resumeUrl: "/assets/resume.pdf", // EDIT: Path to your resume PDF
  },
};

export default portfolioData;
