import {
  BedDouble,
  Binary,
  BriefcaseBusiness,
  Database,
  Globe2,
  GraduationCap,
  Layers3,
  Network,
  Plane,
  Radio,
  Route,
  ShieldCheck,
  ShoppingCart,
  Terminal,
  Workflow,
} from "lucide-react";

export const bootLines = [
  "Initializing GihanOS...",
  "Loading Experience...",
  "Loading Projects...",
  "Loading Skills...",
  "System Ready",
];

export const identitySignals = [
  { label: "Name", value: "Gihan Bandara" },
  { label: "Role", value: "Full Stack Software Developer" },
  { label: "Current", value: "Full Stack Software Developer at NAXAG LLC" },
  { label: "Mode", value: "Frontend, backend, APIs, databases, deployment" },
  {
    label: "Focus",
    value: "Scalable, user-focused web and software applications",
  },
];

export const experience = [
  {
    year: "2021",
    title: "Freelance Developer",
    signal:
      "Built the first client systems, learned delivery pressure, and shipped practical web tools.",
  },
  {
    year: "2024",
    title: "Intern Full Stack Software Developer - NAXAG LLC",
    signal:
      "Built and tested React, Node.js, MongoDB, and REST API features inside an Agile engineering team.",
  },
  {
    year: "2025",
    title: "Full Stack Software Developer - NAXAG LLC",
    signal:
      "Developing scalable full-stack applications, optimizing APIs and database queries, and improving UI performance.",
  },
  {
    year: "Present",
    title: "Shipping Full Stack Software",
    signal:
      "Working across React, Next.js, Node.js, databases, authentication, integrations, deployment, and maintenance.",
  },
];

export const education = [
  {
    phase: "Degree",
    title: "BSc (Hons) Software Engineering",
    detail: "Cardiff Metropolitan University, Second Class Upper Division.",
  },
  {
    phase: "Diploma",
    title: "Higher Diploma in Software Engineering",
    detail: "Cardiff Metropolitan University, completed with Distinction.",
  },
  {
    phase: "Security",
    title: "Cyber Security and Ethical Hacking",
    detail:
      "Diploma covering security fundamentals, ethical hacking concepts, and defensive thinking.",
  },
  {
    phase: "Language",
    title: "Diploma in English",
    detail:
      "British Way English Academy, completed with Honours; English professional working proficiency.",
  },
];

export const techStack = [
  { name: "React", orbit: "Interface", weight: 96 },
  { name: "Next.js", orbit: "Product shell", weight: 94 },
  { name: "Node.js", orbit: "Services", weight: 90 },
  { name: "Express.js", orbit: "REST APIs", weight: 88 },
  { name: "Go", orbit: "Systems", weight: 78 },
  { name: "PostgreSQL", orbit: "Relational data", weight: 88 },
  { name: "MySQL", orbit: "Relational data", weight: 86 },
  { name: "MongoDB", orbit: "Document data", weight: 82 },
  { name: "Laravel", orbit: "Backend apps", weight: 76 },
  { name: "Python", orbit: "Problem solving", weight: 74 },
  { name: "Docker", orbit: "Delivery", weight: 84 },
  { name: "AWS", orbit: "Cloud deploys", weight: 76 },
  { name: "Firebase", orbit: "Realtime ops", weight: 80 },
  { name: "Tailwind CSS", orbit: "Design systems", weight: 92 },
  { name: "TypeScript", orbit: "Safety layer", weight: 95 },
];

export const systemModules = [
  { label: "Identity", icon: ShieldCheck, target: "identity" },
  { label: "Timeline", icon: Workflow, target: "experience" },
  { label: "Knowledge", icon: GraduationCap, target: "education" },
  { label: "Stack", icon: Layers3, target: "skills" },
  { label: "Builds", icon: BriefcaseBusiness, target: "projects" },
  { label: "Terminal", icon: Terminal, target: "contact" },
];

export const projects = [
  {
    name: "idyll Sri Lanka",
    category: "Hotel & Travel Website",
    summary:
      "A travel and hospitality-focused website for presenting hotel services, travel content, and booking flows.",
    impact:
      "Helped improve online presence, credibility, and conversion for the hotel and travel business.",
    tech: ["React", "Next.js", "Tailwind CSS", "SEO"],
    url: "https://idyllsrilanka.com",
    icon: Globe2,
    accent: "cyan",
  },
  {
    name: "Ceylon Discovery Journeys",
    category: "Travel Experience Website",
    summary:
      "A tourism-focused web experience for presenting Sri Lankan journeys, destinations, and travel discovery flows.",
    impact:
      "Helped package travel content into a more credible, accessible, and conversion-friendly online experience.",
    tech: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    url: "https://ceylondiscoveryjourneys.com",
    icon: Plane,
    accent: "cyan",
  },
  {
    name: "StayPilot",
    category: "Hospitality Platform",
    summary:
      "A stay and booking-oriented platform built for hospitality workflows, property presentation, and guest journey handling.",
    impact:
      "Supports cleaner discovery and booking operations for accommodation-focused businesses.",
    tech: ["React", "Node.js", "Database Design", "REST APIs"],
    url: "https://staypilot.lk",
    icon: BedDouble,
    accent: "amber",
  },
  {
    name: "LankaBroker",
    category: "Marketplace",
    summary:
      "A digital broker marketplace connecting listings, broker profiles, discovery, and transaction intent.",
    impact:
      "Improved trust and discovery in a fragmented local broker ecosystem.",
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    url: "https://lankabroker.com",
    icon: Network,
    accent: "rose",
  },
  {
    name: "Moana",
    category: "Marketplace",
    summary:
      "A clothing marketplace for moana brand, focusing on product presentation, discovery, and e-commerce flows.",
    impact:
      "Enhanced the online shopping experience for moana brand, leading to increased customer engagement and sales.",
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    url: "https://moana.lk",
    icon: ShoppingCart,
    accent: "pink",
  },
  {
    name: "Timothy Tours",
    category: "Tourism Website",
       summary:
      "A travel and hospitality-focused website for presenting hotel services, travel content, and booking flows.",
    impact:
      "Helped improve online presence, credibility, and conversion for the hotel and travel business.",
    tech: ["React", "Next.js", "Tailwind CSS", "SEO"],
    url: "https://timothytours.com",
    icon: ShoppingCart,
    accent: "pink",
  },
];

export const contactChannels = [
  {
    command: "ping --availability",
    response:
      "Available for full-stack software development, web platforms, APIs, and production application work.",
  },
  { command: "open channel/email", response: "hello@gihanbandara.com" },
  { command: "open channel/phone", response: "+94 78 287 2802" },
  { command: "open channel/whatsapp", response: "https://wa.me/94782872802" },
  { command: "open social/linkedin", response: "https://www.linkedin.com/in/gihan-pasindu/" },
  { command: "open social/github", response: "https://github.com/gihanbandaraa" },
  { command: "open social/facebook", response: "https://www.facebook.com/gihan.bandara.397682" },
  { command: "open social/instagram", response: "https://www.instagram.com/___gihan____/" },
  { command: "open social/medium", response: "https://medium.com/@gihanbandara999" },
  { command: "sync location", response: "Badulla, Sri Lanka" },
  {
    command: "status",
    response:
      "Currently working as a Full Stack Software Developer at NAXAG LLC.",
  },
];

export const metrics = [
  { value: "04", label: "live project systems" },
  { value: "16+", label: "technical tools" },
  { value: "2021", label: "first shipped work" },
  { value: "NAXAG", label: "current role" },
];

export const environmentNodes = [
  { label: "API", icon: Radio },
  { label: "DB", icon: Database },
  { label: "UX", icon: Layers3 },
  { label: "OPS", icon: Workflow },
];
