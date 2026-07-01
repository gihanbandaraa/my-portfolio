import Image from "next/image";
import {
  Atom,
  ArrowRight,
  Binary,
  Braces,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Container,
  Coffee,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Flame,
  GitBranch,
  Github,
  Hexagon,
  Instagram,
  Leaf,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  MapPin,
  Network,
  Phone,
  Rocket,
  Server,
  Smile,
  Terminal,
  Wind,
} from "lucide-react";
import { HeroPaintTitle } from "@/components/hero-paint-title";
import { MotionReveal } from "@/components/motion-reveal";
import { projects as portfolioProjects, techStack } from "@/data/portfolio";

const navItems = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Contact",
];

const resumeHref = "/Gihan%20Bandara%20-%20May.pdf";
const emailHref = "mailto:hello@gihanbandara.com";
const phoneHref = "tel:+94782872802";
const whatsappHref = "https://wa.me/94782872802";

const socialLinks = [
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

const stats = [
  { icon: Rocket, value: "3+", label: "Years Experience" },
  { icon: Code2, value: "20+", label: "Projects Completed" },
  { icon: Coffee, value: "99+", label: "Cups of Coffee" },
  { icon: Smile, value: "100%", label: "Commitment" },
];

const timeline = [
  {
    title: "Full Stack Software Engineer",
    company: "NAXAG LLC",
    date: "Feb 2025 - Present",
    body: "Working on multiple SaaS products in the tourism and restaurant domain. Leading development of StayPilot, a booking engine for hotels.",
  },
  {
    title: "Intern Full Stack Developer",
    company: "NAXAG LLC",
    date: "Jul 2024 - Feb 2025",
    body: "Developed and maintained web applications using the MERN stack. Fixed bugs and improved performance.",
  },
  {
    title: "Freelance Developer",
    company: "Self Employed",
    date: "2021 - Present",
    body: "Building custom web applications and websites for clients around the world.",
  },
  {
    title: "BSc (Hons) in Computing & Software Engineering",
    company: "Cardiff Metropolitan University (CMU)",
    date: "Graduated with First Class",
    body: "Studied software engineering, system design, databases, web technologies, and production-ready application delivery.",
  },
];


const stackIcons = {
  React: Atom,
  "Next.js": Hexagon,
  "Node.js": Server,
  "Express.js": Braces,
  Go: Code2,
  PostgreSQL: Database,
  MySQL: Database,
  MongoDB: Leaf,
  Laravel: Flame,
  Python: Binary,
  Docker: Container,
  AWS: Cloud,
  Firebase: Flame,
  "Tailwind CSS": Wind,
  TypeScript: Code2,
  Git: GitBranch,
  "REST APIs": Network,
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07070a] text-white">
      <div className="ambient-light ambient-light-one" />
      <div className="ambient-light ambient-light-two" />
      <div className="ambient-light ambient-light-three" />
      <div className="site-noise" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#07070a]/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label="Gihan Bandara home"
          >
            <span className="brush-logo">GB</span>
            <span className="text-sm font-semibold tracking-wide text-white">
              Gihan <span className="text-violet-400">Bandara</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[11px] font-bold uppercase tracking-widest text-white/80 transition hover:text-violet-300"
              >
                {item}
              </a>
            ))}
          </div>
          <input id="mobile-nav-toggle" type="checkbox" className="peer sr-only" aria-label="Toggle mobile navigation" />
          <a
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-2 rounded border border-violet-500 px-4 text-[11px] font-bold uppercase tracking-widest text-violet-300 transition hover:bg-violet-500 hover:text-white sm:inline-flex"
          >
            Resume <Download size={14} />
          </a>
          <label
            htmlFor="mobile-nav-toggle"
            className="mobile-menu-button inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-violet-500/70 text-violet-300 transition hover:bg-violet-500 hover:text-white lg:hidden"
            aria-label="Open mobile navigation"
          >
            <Menu size={20} />
          </label>
          <div className="mobile-nav-panel absolute inset-x-4 top-[4.65rem] hidden border border-violet-500/30 bg-[#07070a]/95 p-4 shadow-2xl shadow-violet-950/40 backdrop-blur-xl peer-checked:block lg:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="rounded border border-white/5 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white/80 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-200"
                >
                  {item}
                </a>
              ))}
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded border border-violet-500 px-4 text-[11px] font-bold uppercase tracking-widest text-violet-300 transition hover:bg-violet-500 hover:text-white"
              >
                Resume <Download size={14} />
              </a>
            </div>
          </div>
        </nav>
      </header>

      <section
        id="home"
        className="relative isolate min-h-screen overflow-hidden pt-24"
      >
        <div className="absolute inset-0 z-0 opacity-95">
          <Image
            src="/portfolio/hero-gihan.png"
            alt="Gihan Bandara graffiti style portrait reference"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_top] sm:object-[center_top]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/95 via-[#07070a]/48 to-[#07070a]/0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/30 via-transparent to-[#07070a]/50" />
        </div>
        <div className="hero-wash absolute inset-0 z-0" />
        <div className="hero-doodles pointer-events-none absolute inset-0 z-[1] hidden lg:block">
          <p className="scribble hero-note absolute right-[5%] top-[18%] rotate-[-6deg] text-right">
            Building
            <br />
            digital
            <br />
            experiences
            <br />
            that <span className="text-violet-400">matter</span>
          </p>
          <p className="hero-mini-copy absolute left-[44%] top-[30%] rotate-[-8deg]">
            Code.
            <br />
            Create.
            <br />
            Solve.
            <br />
            Repeat.
          </p>
          <p className="hero-mini-copy absolute right-[13%] bottom-[16%] rotate-[5deg]">
            MERN
            <br />
            Next.js
            <br />
            APIs
          </p>
          <div className="hero-crown absolute left-[62%] top-[3%]">GB</div>
          <div className="hero-swipe absolute bottom-[17%] right-[4%]" />
        </div>
        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] w-full max-w-7xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
          <MotionReveal className="max-w-xl hero-copy">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-violet-400">
              Hey, I&apos;m
            </p>
            <HeroPaintTitle />
            <p className="mt-7 text-base font-bold uppercase tracking-[0.22em] text-white">
              Full-Stack <span className="font-normal">Developer</span>
            </p>
            <p className="mt-6 max-w-sm text-base leading-7 text-zinc-300">
              I build <strong className="text-white">fast</strong>, scalable and{" "}
              <strong className="text-violet-400">beautiful</strong> web
              experiences that solve real world problems.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" className="graffiti-button">
                Explore my work <ArrowRight size={16} />
              </a>
              <div className="flex items-center gap-4 text-violet-400">
                {socialLinks.slice(0, 2).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="hover:text-white"
                  >
                    <link.icon size={23} />
                  </a>
                ))}
                <a
                  href={emailHref}
                  aria-label="Email"
                  className="hover:text-white"
                >
                  <Mail size={23} />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
        <div className="torn-line" />
      </section>

      <section
        id="about"
        className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <MotionReveal>
          <p className="section-kicker">About Me</p>
          <h2 className="section-title">
            Turning ideas into digital <span>solutions.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-zinc-300">
            I&apos;m a passionate Full-Stack Developer who loves turning ideas
            into scalable, user friendly digital solutions.
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-zinc-300">
            Clean code, thoughtful design and performance are at the core of
            everything I build.
          </p>
          <a href="#contact" className="graffiti-button mt-7">
            More about me <ArrowRight size={16} />
          </a>
        </MotionReveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <MotionReveal
              key={stat.label}
              as="article"
              delay={index * 0.08}
              className="grit-card min-h-40 items-center justify-center text-center"
            >
              <stat.icon className="mx-auto text-violet-400" size={34} />
              <strong className="mt-4 block text-3xl text-violet-400">
                {stat.value}
              </strong>
              <span className="mt-1 text-sm text-zinc-300">{stat.label}</span>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="image-section relative overflow-hidden border-y border-white/10"
      >
        <div className="absolute inset-0">
          <Image
            src="/portfolio/experience-mountain.png"
            alt="Developer achievement mountain artwork"
            fill
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 bg-[#07070a]/62" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/92 via-[#07070a]/62 to-[#07070a]/20" />
        </div>
        <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <MotionReveal>
            <p className="section-kicker">Experience & Education</p>
            <div className="mt-8 space-y-8 border-l border-violet-500/70 pl-7">
              {timeline.map((item, index) => (
                <MotionReveal key={item.title} as="article" delay={index * 0.08} className="relative">
                  <span className="absolute -left-[35px] top-1 h-4 w-4 rounded-full bg-violet-500 shadow-[0_0_22px_rgba(139,92,246,0.95)]" />
                  <BriefcaseBusiness
                    className="mb-2 text-violet-400"
                    size={22}
                  />
                  <h3 className="text-sm font-bold text-violet-300">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-white">
                    {item.company} <span className="mx-2 text-zinc-500">|</span>{" "}
                    <span className="font-normal text-zinc-300">
                      {item.date}
                    </span>
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-200">
                    {item.body}
                  </p>
                </MotionReveal>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <section id="projects" className="section-shell max-w-[96rem]">
        <MotionReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="section-kicker">Featured Projects</p>
          <a href="#contact" className="graffiti-button">
            View all projects <ArrowRight size={16} />
          </a>
        </MotionReveal>
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolioProjects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <MotionReveal
                key={project.name}
                as="article"
                delay={(portfolioProjects.indexOf(project) % 3) * 0.08}
                className="grit-card project-card group"
              >
                <div className="project-preview relative mb-5 h-64 overflow-hidden rounded border border-white/10 bg-zinc-950">
                  <iframe
                    src={project.url}
                    title={`${project.name} live website preview`}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    className="absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left scale-[0.28] border-0 opacity-80 transition duration-500 group-hover:scale-[0.29] group-hover:opacity-95 sm:scale-[0.34] sm:group-hover:scale-[0.35] md:scale-[0.27] md:group-hover:scale-[0.28] xl:scale-[0.34] xl:group-hover:scale-[0.35]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded border border-violet-500/50 bg-black/45 text-violet-300 backdrop-blur">
                    <ProjectIcon size={23} />
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name}`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded border border-violet-500/50 bg-black/45 text-violet-300 transition hover:bg-violet-500 hover:text-white"
                  >
                    <ExternalLink size={19} />
                  </a>
                  <span className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {new URL(project.url).hostname}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ProjectIcon
                    className="mt-1 shrink-0 text-violet-300"
                    size={22}
                  />
                  <div>
                    <h3 className="text-xl font-bold">{project.name}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-violet-300">
                      {project.category}
                    </p>
                  </div>
                </div>
                <p className="mt-4 min-h-16 text-sm leading-6 text-zinc-300">
                  {project.summary}
                </p>
                <p className="mt-3 border-l border-violet-500/50 pl-3 text-xs leading-5 text-zinc-400">
                  {project.impact}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-violet-500/60 px-3 py-1 text-xs text-violet-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      <section id="skills" className="border-y border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <p className="section-kicker">My Tech Stack</p>
          </MotionReveal>
          <div className="mt-7 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8">
            {techStack.map((skill) => {
              const SkillIcon =
                stackIcons[skill.name as keyof typeof stackIcons] ?? Code2;

              return (
                <MotionReveal key={skill.name} delay={(techStack.indexOf(skill) % 8) * 0.035} className="tech-tile text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-violet-500/40 bg-violet-500/10 text-violet-300">
                    <SkillIcon size={25} />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-zinc-200">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    {skill.orbit}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="image-section relative overflow-hidden border-t border-white/10"
      >
        <div className="absolute inset-0">
          <Image
            src="/portfolio/contact-board.png"
            alt="Graffiti contact signboard artwork"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#07070a]/66" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/90 via-[#07070a]/68 to-[#07070a]/24" />
        </div>
        <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.85fr_0.9fr_0.75fr]">
          <MotionReveal>
            <p className="section-kicker">Let&apos;s Connect</p>
            <h2 className="section-title">
              Have a project in mind or just want to <span>say hi?</span>
            </h2>
            <p className="mt-6 text-sm text-zinc-200">
              I&apos;d love to hear from you.
            </p>
          </MotionReveal>
          <MotionReveal as="div" delay={0.1} className="space-y-5 not-italic text-violet-200">
            <a
              href={emailHref}
              className="flex items-center gap-4 hover:text-white"
            >
              <Mail size={20} /> hello@gihanbandara.com
            </a>
            <a
              href={phoneHref}
              className="flex items-center gap-4 hover:text-white"
            >
              <Phone size={20} /> +94 78 287 2802
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 hover:text-white"
            >
              <MessageCircle size={20} /> WhatsApp
            </a>
            <p className="flex items-center gap-4">
              <MapPin size={20} /> Badulla, Sri Lanka
            </p>
          </MotionReveal>
          <MotionReveal as="div" delay={0.18} className="grid content-start gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 items-center justify-between rounded border border-violet-500/35 bg-black/25 px-4 text-sm font-bold text-violet-200 transition hover:border-violet-400 hover:bg-violet-500/15 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <link.icon size={18} />
                  {link.label}
                </span>
                <ExternalLink size={15} />
              </a>
            ))}
          </MotionReveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <MotionReveal className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="brush-logo">GB</span>
            <p className="text-sm text-zinc-500">
              (c) 2026 <span className="text-violet-400">Gihan Bandara.</span>{" "}
              All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-5 text-violet-400">
            {socialLinks.slice(0, 2).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="transition hover:text-white"
              >
                <link.icon size={22} />
              </a>
            ))}
            <a
              href={emailHref}
              aria-label="Email"
              className="transition hover:text-white"
            >
              <Mail size={22} />
            </a>
          </div>
        </MotionReveal>
      </footer>
    </main>
  );
}
