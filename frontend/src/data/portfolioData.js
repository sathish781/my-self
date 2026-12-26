export const PROFILE = {
  greeting: "Hello, I'm Sathish Kumar.",
  name: "Sathish Kumar",
  fullName: "Sathish Kumar S",
  role: "Full Stack Developer | CSE Student",
  headline: "Engineering Futuristic Web Platforms & Applied AI Systems",
  intro:
    "B.E. Computer Science & Engineering student crafting high-performance full-stack applications, intelligent AI workflows, and resilient backend architectures.",
  currentlyLearning: "Next.js, Distributed Systems & Applied Generative AI",
  photo: "/images/sathish-profile.jpg",
  resumeUrl: "/Sathish_Kumar_S_Resume.pdf",
  email: "sathishkumar46506@gmail.com",
  github: "https://github.com/sathish781",
  linkedin: "https://www.linkedin.com/in/sathish-kumar-s-121522400",
  domain: "sathish.is-a.dev",
  location: "Tamil Nadu, India",
  college: "Sri Shakthi Institute of Engineering and Technology",
  degree: "B.E. Computer Science and Engineering",
  duration: "2024–2028",
  cgpa: "7.69",
  stats: [
    { label: "CGPA", value: 7.69, decimals: 2, suffix: "" },
    { label: "Projects", value: 4, decimals: 0, suffix: "+" },
    { label: "Certifications", value: 3, decimals: 0, suffix: "+" },
    { label: "Hackathon", value: 1, decimals: 0, suffix: "" },
  ],
};

export const SKILLS_CATEGORIES = [
  {
    category: "Frontend Architecture",
    accent: "Core UI",
    items: [
      { id: "html", name: "HTML", level: "Semantic & Accessible" },
      { id: "css", name: "CSS", level: "Glassmorphism & Grid" },
      { id: "javascript", name: "JavaScript", level: "ES6+ & Async" },
      { id: "react", name: "React.js", level: "Hooks & SPA Systems" },
    ],
  },
  {
    category: "Backend & APIs",
    accent: "Server Layer",
    items: [
      { id: "nodejs", name: "Node.js", level: "Event-Driven Runtime" },
      { id: "express", name: "Express.js", level: "RESTful APIs & Auth" },
    ],
  },
  {
    category: "Programming Languages",
    accent: "Core Logic",
    items: [
      { id: "python", name: "Python", level: "AI, Flask & Scripting" },
      { id: "java", name: "Java", level: "OOP & DSA (NPTEL)" },
    ],
  },
  {
    category: "Databases & Storage",
    accent: "Persistence",
    items: [
      { id: "mongodb", name: "MongoDB", level: "Atlas & Mongoose" },
      { id: "mysql", name: "MySQL", level: "Relational Schemas" },
    ],
  },
  {
    category: "Version Control & Workflow",
    accent: "DevOps",
    items: [
      { id: "git", name: "Git", level: "Branching & Merging" },
      { id: "github", name: "GitHub", level: "CI/CD & Collaboration" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "smart-traffic-finder",
    title: "Smart Traffic Finder",
    category: "AI & Geospatial",
    image: "/images/projects/smart-traffic.svg",
    shortDesc: "AI-based traffic prediction and route recommendations.",
    problem:
      "Urban commuters face unpredictable congestion and inefficient static routing that ignores live road bottlenecks and weather shifts.",
    solution:
      "Built an intelligent route recommendation engine combining AI congestion forecasting with OpenStreetMap graph routing to surface faster, lower-friction paths.",
    stack: ["React", "Python", "OpenStreetMap"],
    githubUrl: "https://github.com/sathish781", // Replace with exact repo URL
    demoUrl: "", // Editable placeholder for live deployment URL
    featured: true,
    highlights: [
      "Real-time congestion prediction & dynamic path scoring",
      "Interactive OpenStreetMap layer visualization",
      "Modular Python routing backend paired with a responsive React UI",
    ],
  },
  {
    id: "buddy-ai",
    title: "Buddy AI",
    category: "AI Platform",
    image: "/images/projects/buddy-ai.svg",
    shortDesc: "Multi-AI platform for comparing responses from different AI services.",
    problem:
      "Developers and researchers waste time switching between separate AI tabs to evaluate accuracy, tone, and reasoning across different models.",
    solution:
      "Engineered a unified multi-AI workspace that dispatches a single prompt to multiple AI services simultaneously and renders side-by-side comparisons with history stored in MongoDB.",
    stack: ["React", "Flask", "MongoDB"],
    githubUrl: "https://github.com/sathish781", // Replace with exact repo URL
    demoUrl: "", // Editable placeholder for live deployment URL
    featured: true,
    highlights: [
      "Parallel prompt execution across multiple AI providers",
      "Side-by-side response benchmarking and latency visibility",
      "Persistent prompt & response history backed by Flask + MongoDB",
    ],
  },
  {
    id: "infrasight-ai",
    title: "InfraSight AI",
    category: "AI & Geospatial",
    image: "/images/projects/infrasight-ai.svg",
    shortDesc: "AI-assisted infrastructure gap mapping using satellite and survey data.",
    problem:
      "Municipal planners struggle to prioritize ward-level upgrades when satellite imagery and field survey data live in disconnected silos.",
    solution:
      "Developed an AI-assisted geospatial analytics system (featured at TENSOR'26) that fuses satellite context and survey records to highlight critical infrastructure gaps.",
    stack: ["Python", "AI", "Geospatial Technologies"],
    githubUrl: "https://github.com/sathish781", // Replace with exact repo URL
    demoUrl: "", // Editable placeholder for live deployment URL
    featured: true,
    highlights: [
      "Fuses satellite indicators with ward-level survey datasets",
      "Visualizes priority deficits across water, roads, and sanitation",
      "Built for rapid municipal decision-making at TENSOR'26",
    ],
  },
  {
    id: "hostel-booking-system",
    title: "Hostel Booking System",
    category: "Full Stack",
    image: "/images/projects/hostel-booking.svg",
    shortDesc: "Full-stack hostel room booking and administration.",
    problem:
      "Manual hostel room allocation leads to double bookings, slow approval cycles, and poor visibility into real-time bed availability.",
    solution:
      "Created a full-stack hostel booking and administration platform with real-time room status tracking, student booking requests, and warden management workflows.",
    stack: ["Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/sathish781", // Replace with exact repo URL
    demoUrl: "", // Editable placeholder for live deployment URL
    featured: false,
    highlights: [
      "Live room occupancy matrix and instant allocation tracking",
      "RESTful Node.js & Express APIs with MongoDB persistence",
      "Streamlined student registration and admin approval dashboard",
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: "2024–2028",
    title: "B.E. Computer Science and Engineering",
    institution: "Sri Shakthi Institute of Engineering and Technology",
    location: "Tamil Nadu, India",
    score: "CGPA: 7.69",
    status: "Pursuing",
    description:
      "Focused on full-stack web engineering, data structures, object-oriented programming, database systems, and applied artificial intelligence.",
    highlights: [
      "Maintained a 7.69 CGPA while building 4+ real-world software & AI projects",
      "Active participant in national-level hackathons including TENSOR'26 and JCT College Hackathon",
    ],
  },
  {
    period: "2024",
    title: "Higher Secondary (12th)",
    institution: "Namakkal Kongu Matric Higher Secondary School",
    location: "Tamil Nadu, India",
    score: "65.83%",
    status: "Completed",
    description:
      "Completed Higher Secondary education with core focus on Mathematics, Physics, Chemistry, and Computer Science.",
    highlights: [
      "Built analytical and mathematical foundations for engineering studies",
      "Transitioned early interest in computing into structured programming",
    ],
  },
  {
    period: "2022",
    title: "SSLC (10th)",
    institution: "Namakkal Kongu Matric Higher Secondary School",
    location: "Tamil Nadu, India",
    score: "55.4%",
    status: "Completed",
    description:
      "Completed Secondary School Leaving Certificate with foundational studies in Science, Mathematics, and Languages.",
    highlights: [
      "Established consistent academic progression into higher secondary science stream",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "NPTEL Programming in Java",
    issuer: "NPTEL (IIT)",
    category: "Core Language",
    summary:
      "Comprehensive certification covering Java fundamentals, object-oriented design, exception handling, and algorithmic problem solving.",
    skills: ["Java", "OOP", "Data Structures"],
  },
  {
    title: "React.js",
    issuer: "Frontend Specialization",
    category: "Frontend",
    summary:
      "Validated proficiency in modern React component architecture, hooks, state management, and responsive single-page applications.",
    skills: ["React.js", "Hooks", "Component Design"],
  },
  {
    title: "Cloud Computing",
    issuer: "Cloud Architecture Program",
    category: "Infrastructure",
    summary:
      "Covered cloud service models, deployment workflows, scalable hosting architectures, and modern web infrastructure fundamentals.",
    skills: ["Cloud Models", "Deployment", "Scalability"],
  },
  {
    title: "SkillUp MongoDB Certification",
    issuer: "Simplilearn SkillUp",
    category: "Database",
    summary:
      "Hands-on certification in NoSQL document modeling, aggregation pipelines, indexing, and MongoDB Atlas integration.",
    skills: ["MongoDB", "NoSQL", "Schema Design"],
  },
];

export const ACHIEVEMENTS = [
  {
    tag: "Hackathon",
    title: "JCT College Hackathon Participation",
    description:
      "Collaborated under time constraints to ideate, architect, and pitch a technology-driven solution for real-world impact.",
    metric: "Team Build",
  },
  {
    tag: "National AI Event",
    title: "TENSOR'26 – InfraSight AI Project",
    description:
      "Built and showcased InfraSight AI, an AI-assisted geospatial infrastructure gap mapping platform using satellite and survey data.",
    metric: "AI + GIS",
  },
  {
    tag: "Engineering",
    title: "Real-World Software Project Development",
    description:
      "Designed and shipped end-to-end applications across MERN stack, Flask, OpenStreetMap, and multi-AI orchestration.",
    metric: "4+ Systems",
  },
  {
    tag: "Growth",
    title: "Continuous Learning & Technical Exploration",
    description:
      "Actively expanding expertise across full-stack architecture, cloud deployment, and applied AI engineering.",
    metric: "Always Shipping",
  },
];
