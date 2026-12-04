import {
  Atom,
  Binary,
  Braces,
  Cloud,
  Code2,
  Container,
  Coffee,
  Database,
  ExternalLink,
  Flame,
  GitBranch,
  Github,
  Hexagon,
  Instagram,
  Leaf,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Server,
  Smile,
  Wind,
} from "lucide-react";

export const navItems = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Pricing",
  "Skills",
  "Contact",
];

export const contact = {
  resumeHref: "/Gihan%20Bandara%20-%20May.pdf",
  emailHref: "mailto:hello@gihanbandara.com",
  email: "hello@gihanbandara.com",
  phoneHref: "tel:+94782872802",
  phone: "+94 78 287 2802",
  whatsappHref: "https://wa.me/94782872802",
  whatsapp: "WhatsApp",
  location: "Badulla, Sri Lanka",
};

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/gihanbandaraa",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gihan-pasindu/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/___gihan____/",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/gihan.bandara.397682",
    icon: ExternalLink,
  },
  {
    label: "Medium",
    href: "https://medium.com/@gihanbandara999",
    icon: ExternalLink,
  },
];

export const contactChannels = [
  {
    label: "Email",
    value: contact.email,
    href: contact.emailHref,
    icon: Mail,
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    href: contact.whatsappHref,
    icon: MessageCircle,
    external: true,
  },
];

export const stats = [
  { icon: Rocket, value: "3+", label: "Years Experience" },
  { icon: Code2, value: "20+", label: "Projects Completed" },
  { icon: Coffee, value: "99+", label: "Cups of Coffee" },
  { icon: Smile, value: "100%", label: "Commitment" },
];

export const techStack = [
  { name: "React", orbit: "Interface", weight: 96, icon: Atom },
  { name: "Next.js", orbit: "Product shell", weight: 94, icon: Hexagon },
  { name: "Node.js", orbit: "Services", weight: 90, icon: Server },
  { name: "Express.js", orbit: "REST APIs", weight: 88, icon: Braces },
  { name: "Go", orbit: "Systems", weight: 78, icon: Code2 },
  { name: "PostgreSQL", orbit: "Relational data", weight: 88, icon: Database },
  { name: "MySQL", orbit: "Relational data", weight: 86, icon: Database },
  { name: "MongoDB", orbit: "Document data", weight: 82, icon: Leaf },
  { name: "Laravel", orbit: "Backend apps", weight: 76, icon: Flame },
  { name: "Python", orbit: "Problem solving", weight: 74, icon: Binary },
  { name: "Docker", orbit: "Delivery", weight: 84, icon: Container },
  { name: "AWS", orbit: "Cloud deploys", weight: 76, icon: Cloud },
  { name: "Firebase", orbit: "Realtime ops", weight: 80, icon: Flame },
  { name: "Tailwind CSS", orbit: "Design systems", weight: 92, icon: Wind },
  { name: "TypeScript", orbit: "Safety layer", weight: 95, icon: Code2 },
];

export const timeline = [
  {
    title: "Full Stack Software Engineer",
    company: "NAXAG LLC",
    date: "Feb 2025 - Present",
    points: [
      "Develop scalable full-stack applications with React, Next.js, Node.js, and Tailwind CSS, improving system responsiveness by 20%.",
      "Implement RESTful APIs, JWT authentication, role-based access control, and optimized database queries that cut execution time by 30%.",
      "Improve reliability through debugging, testing, caching, lazy loading, CI/CD deployments, and cloud-managed delivery workflows.",
      "Integrate third-party APIs and payment gateways while collaborating with Agile teams across product, backend, and frontend work.",
    ],
  },
  {
    title: "Intern Full Stack Developer",
    company: "NAXAG LLC",
    date: "Jul 2024 - Feb 2025",
    points: [
      "Contributed to scalable MERN applications using React.js, Node.js, and MongoDB in an Agile team environment.",
      "Assisted in designing, building, and testing RESTful APIs while improving backend performance and system reliability.",
      "Fixed bugs, optimized existing features, and reduced reported issues by 15%.",
      "Built reusable UI components, supported database query optimization, and helped maintain development and staging deployments.",
    ],
  },
  {
    title: "Freelance Software Developer",
    company: "Self Employed",
    date: "2021 - Present",
    points: [
      "Design and deliver custom web applications for small businesses and individual clients based on business requirements.",
      "Build responsive websites with HTML, CSS, JavaScript, and React, focusing on mobile optimization and cross-browser support.",
      "Optimize performance and SEO while managing the full project lifecycle from planning to deployment and maintenance.",
      "Provide direct client communication, ongoing support, bug fixes, API integrations, and post-launch feature improvements.",
    ],
  },
];

export const education = [
  {
    title: "Bachelor of Science with Honours in Software Engineering",
    institution: "Cardiff Metropolitan University",
    location: "Cardiff, Wales, United Kingdom",
    result: "",
  },
  {
    title: "Higher Diploma in Software Engineering",
    institution: "Cardiff Metropolitan University",
    location: "Cardiff, Wales, United Kingdom",
    result: "Distinction",
  },
  {
    title: "Diploma in Cyber Security and Ethical Hacking",
    institution: "Sciences and Information Technology City Campus",
    location: "Sri Lanka",
    result: "Diploma",
  },
  {
    title: "Diploma in English",
    institution: "British Way English Academy",
    location: "Sri Lanka",
    result: "Honours",
  },
];

export const projects = [
  {
    name: "idyll Sri Lanka",
    category: "Boutique Hotel",
    summary: "A boutique hotel website for Idyll Cottage Ella, showcasing stays and experiences in Sri Lanka’s hill country.",
    tech: ["React", "Vite", "Tailwind CSS"],
    url: "https://idyllsrilanka.com",
    image: "/portfolio/idylla-current.webp",
  },
  {
    name: "Ceylon Discovery Journeys",
    category: "Tour Operator",
    summary: "A travel website for exploring Sri Lanka tours, destinations, and tailor-made itineraries.",
    tech: ["React", "Vite", "Tailwind CSS", "Go", "PostgreSQL"],
    url: "https://ceylondiscoveryjourneys.com",
    image: "/portfolio/ceylon-discovery-current.webp",
  },
  {
    name: "StayPilot",
    category: "Hotel Booking Platform",
    summary: "A direct booking platform that helps hotels turn their websites into booking channels.",
    tech: ["React", "Vite", "TypeScript", "Go", "PostgreSQL"],
    url: "https://staypilot.lk",
    image: "/portfolio/staypilot-current.webp",
  },
  {
    name: "LankaBroker",
    category: "Property & Vehicle Marketplace",
    summary: "A Sri Lankan marketplace for discovering property and vehicle listings and connecting with brokers.",
    tech: ["Vue", "Vite", "Tailwind CSS", "Go", "Gin", "PostgreSQL"],
    url: "https://lankabroker.com",
    image: "/portfolio/lankabroker-current.webp",
  },
  {
    name: "Moana",
    category: "Apparel Storefront",
    summary: "A Sri Lankan apparel storefront for browsing fashion collections and shopping online.",
    tech: ["React", "Vite", "Tailwind CSS", "Go", "Gin", "PostgreSQL"],
    url: "https://moana.lk",
    image: "/portfolio/moana-current.webp",
  },
  {
    name: "Timothy Tours",
    category: "Tour Operator",
    summary: "A tourism website for browsing Sri Lanka tour packages and finding private tours.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL"],
    url: "https://timothytours.com",
    image: "/portfolio/timothy-tours-current.webp",
  },
  {
    name: "RichDine",
    category: "Restaurant Ordering Platform",
    summary: "A platform for restaurants to publish QR menus and manage online orders in one workspace.",
    tech: ["React", "Vite", "TypeScript", "Go", "Gin", "PostgreSQL"],
    url: "https://richdine.com",
    image: "/portfolio/richdine-current.webp",
  },
  {
    name: "Édition Privé",
    category: "Apparel Storefront",
    summary: "An online clothing store with curated collections and product browsing.",
    tech: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL"],
    url: "https://editionprive.lk",
    image: "/portfolio/editionprive-current.webp",
  },
];

export const pricingPackages = [
  {
    name: "Landing Page",
    price: "from LKR 8000",
    timeline: "3-5 days",
    summary: "A sharp one-page website for launches, services, campaigns, and personal brands.",
    features: [
      "Custom responsive design",
      "Contact or lead capture form",
      "SEO-ready structure",
      "Fast deployment support",
    ],
  },
  {
    name: "Business Website",
    price: "from LKR 25000",
    timeline: "1-2 weeks",
    summary: "A polished multi-page website for companies that need credibility and conversion.",
    features: [
      "Home, about, services, contact pages",
      "CMS-ready content structure",
      "Analytics and SEO setup",
      "Performance optimization",
    ],
    featured: true,
  },
  {
    name: "E-commerce Site",
    price: "from LKR 35000",
    timeline: "2-4 weeks",
    summary: "A product-selling website with catalog, cart, checkout, and payment gateway flows.",
    features: [
      "Product catalog and filtering",
      "Cart and checkout flow",
      "Payment gateway integration",
      "Order-ready admin workflow",
    ],
  },
  {
    name: "Custom Web App",
    price: "custom quote",
    timeline: "scoped per project",
    summary: "A tailored full-stack app for dashboards, booking engines, SaaS tools, or APIs.",
    features: [
      "Frontend and backend architecture",
      "Database and REST API design",
      "Authentication and roles",
      "Deployment and maintenance plan",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Gihan understood the business need quickly and turned it into a clean, fast website that made the service easier to present online.",
    name: "Hospitality Client",
    role: "Travel & accommodation business",
  },
  {
    quote:
      "He communicates clearly, handles feedback well, and delivers practical improvements without overcomplicating the product.",
    name: "Product Collaborator",
    role: "SaaS project team",
  },
  {
    quote:
      "The final build felt modern, responsive, and easy to manage. The process was smooth from planning to launch.",
    name: "Freelance Client",
    role: "Small business owner",
  },
];
