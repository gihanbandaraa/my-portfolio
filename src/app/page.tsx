import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  Download,
  ExternalLink,
  GraduationCap,
  Menu,
  MapPin,
} from "lucide-react";
import { HeroPaintTitle } from "@/components/hero-paint-title";
import { MotionReveal } from "@/components/motion-reveal";
import {
  contact,
  contactChannels,
  education,
  navItems,
  pricingPackages,
  projects as portfolioProjects,
  socialLinks,
  stats,
  techStack,
  testimonials,
  timeline,
} from "@/data/portfolio";

export default function Home() {
  const EmailIcon = contactChannels[0].icon;

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="ambient-light ambient-light-one" />
      <div className="ambient-light ambient-light-two" />
      <div className="ambient-light ambient-light-three" />
      <div className="site-noise" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/5 bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label="Gihan Bandara home"
          >
            <span className="text-sm font-semibold tracking-wide text-foreground">
              Gihan <span className="text-primary">Bandara</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[11px] font-bold uppercase tracking-widest text-foreground/80 transition hover:text-primary"
              >
                {item}
              </a>
            ))}
          </div>
          <input
            id="mobile-nav-toggle"
            type="checkbox"
            className="peer sr-only"
            aria-label="Toggle mobile navigation"
          />
          <a
            href={contact.resumeHref}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-2 rounded border border-primary px-4 text-[11px] font-bold uppercase tracking-widest text-primary transition hover:bg-primary hover:text-foreground sm:inline-flex"
          >
            Resume <Download size={14} />
          </a>
          <label
            htmlFor="mobile-nav-toggle"
            className="mobile-menu-button inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-primary/70 text-primary transition hover:bg-primary hover:text-foreground lg:hidden"
            aria-label="Open mobile navigation"
          >
            <Menu size={20} />
          </label>
          <div className="mobile-nav-panel absolute inset-x-4 top-[4.65rem] hidden border border-primary/30 bg-background/95 p-4 shadow-2xl shadow-primary/20 backdrop-blur-xl peer-checked:block lg:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="rounded border border-foreground/5 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-foreground/80 transition hover:border-primary/50 hover:bg-primary/10 hover:text-primary-foreground"
                >
                  {item}
                </a>
              ))}
              <a
                href={contact.resumeHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded border border-primary px-4 text-[11px] font-bold uppercase tracking-widest text-primary transition hover:bg-primary hover:text-foreground"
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
            src="/portfolio/hero-bg-mobile.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_top] md:hidden"
          />
          <Image
            src="/portfolio/hero-bg-desktop.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hidden object-contain object-right-top md:block"
          />
        </div>
        <div className="hero-wash absolute inset-0 z-0" />
        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] w-full max-w-7xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
          <MotionReveal className="max-w-xl hero-copy" pattern="slide-right">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-primary">
              Hey, I&apos;m
            </p>
            <HeroPaintTitle />
            <p className="mt-7 text-base font-bold uppercase tracking-[0.22em] text-foreground">
              Full-Stack <span className="font-normal">Developer</span>
            </p>
            <p className="mt-6 max-w-sm text-base leading-7 text-muted-foreground">
              I build <strong className="text-foreground">fast</strong>,
              scalable and <strong className="text-primary">beautiful</strong>{" "}
              web experiences that solve real world problems.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" className="graffiti-button">
                Explore my work <ArrowRight size={16} />
              </a>
              <div className="flex items-center gap-4 text-primary">
                {socialLinks.slice(0, 2).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="hover:text-foreground"
                  >
                    <link.icon size={23} />
                  </a>
                ))}
                <a
                  href={contact.emailHref}
                  aria-label="Email"
                  className="hover:text-foreground"
                >
                  <EmailIcon size={23} />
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
        <MotionReveal pattern="slide-right">
          <p className="section-kicker">About Me</p>
          <h2 className="section-title">
            Turning ideas into digital <span>solutions.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
            I&apos;m a passionate Full-Stack Developer who loves turning ideas
            into scalable, user friendly digital solutions.
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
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
              pattern="scale"
              className="grit-card min-h-40 items-center justify-center text-center"
            >
              <stat.icon className="mx-auto text-primary" size={34} />
              <strong className="mt-4 block text-3xl text-primary">
                {stat.value}
              </strong>
              <span className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </span>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="image-section relative overflow-hidden border-y border-foreground/10"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-background/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/20" />
        </div>
        <div className="section-shell relative z-10 max-w-[92rem]">
          <MotionReveal pattern="fade">
            <p className="section-kicker">Experience & Education</p>
          </MotionReveal>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
            <MotionReveal className="resume-column" pattern="slide-right">
              <div className="resume-column__head">
                <BriefcaseBusiness className="text-primary" size={22} />
                <h3>Work Experience</h3>
              </div>
              <div className="mt-5 space-y-5">
                {timeline.map((item, index) => (
                  <MotionReveal
                    key={item.title}
                    as="article"
                    delay={index * 0.08}
                    pattern="tilt"
                    className="resume-card"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h4 className="text-base font-bold text-primary">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-foreground/90">
                          {item.company}
                        </p>
                      </div>
                      <span className="resume-pill">{item.date}</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </MotionReveal>
                ))}
              </div>
            </MotionReveal>
            <MotionReveal
              className="resume-column"
              delay={0.12}
              pattern="slide-left"
            >
              <div className="resume-column__head">
                <GraduationCap className="text-primary" size={23} />
                <h3>Education</h3>
              </div>
              <div className="mt-5 space-y-5">
                {education.map((item, index) => (
                  <MotionReveal
                    key={item.title}
                    as="article"
                    delay={index * 0.08}
                    pattern="tilt"
                    className="resume-card resume-card--education"
                  >
                    <span className="resume-pill">{item.result}</span>
                    <h4 className="mt-4 text-base font-bold text-primary">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      {item.institution}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={15} />
                      {item.location}
                    </p>
                  </MotionReveal>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <section id="projects" className="section-shell max-w-[96rem]">
        <MotionReveal
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          pattern="drop"
        >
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
                pattern="scale"
                className="grit-card project-card group"
              >
                <div className="project-preview relative mb-5 h-64 overflow-hidden rounded border border-foreground/10 bg-muted">
                  <iframe
                    src={project.url}
                    title={`${project.name} live website preview`}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    className="absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left scale-[0.28] border-0 opacity-80 transition duration-500 group-hover:scale-[0.29] group-hover:opacity-95 sm:scale-[0.34] sm:group-hover:scale-[0.35] md:scale-[0.27] md:group-hover:scale-[0.28] xl:scale-[0.34] xl:group-hover:scale-[0.35]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--theme-black-rgb)/0.85)] via-[rgb(var(--theme-black-rgb)/0.2)] to-transparent" />
                  <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded border border-primary/50 bg-[rgb(var(--theme-black-rgb)/0.45)] text-primary backdrop-blur">
                    <ProjectIcon size={23} />
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name}`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded border border-primary/50 bg-[rgb(var(--theme-black-rgb)/0.45)] text-primary transition hover:bg-primary hover:text-foreground"
                  >
                    <ExternalLink size={19} />
                  </a>
                  <span className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {new URL(project.url).hostname}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ProjectIcon
                    className="mt-1 shrink-0 text-primary"
                    size={22}
                  />
                  <div>
                    <h3 className="text-xl font-bold">{project.name}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {project.category}
                    </p>
                  </div>
                </div>
                <p className="mt-4 min-h-16 text-sm leading-6 text-muted-foreground">
                  {project.summary}
                </p>
                <p className="mt-3 border-l border-primary/50 pl-3 text-xs leading-5 text-muted-foreground/80">
                  {project.impact}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-primary/60 px-3 py-1 text-xs text-primary"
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

      <section id="pricing" className="section-shell max-w-[96rem]">
        <MotionReveal
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          pattern="slide-right"
        >
          <div>
            <p className="section-kicker">Project Pricing</p>
            <h2 className="section-title">
              Clear starting points for <span>common builds.</span>
            </h2>
          </div>
          <a href="#contact" className="graffiti-button">
            Request a quote <ArrowRight size={16} />
          </a>
        </MotionReveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricingPackages.map((item, index) => (
            <MotionReveal
              key={item.name}
              as="article"
              delay={index * 0.06}
              pattern={item.featured ? "scale" : "tilt"}
              className={`pricing-card ${item.featured ? "pricing-card--featured" : ""}`}
            >
              {item.featured ? (
                <span className="pricing-card__badge">popular</span>
              ) : null}
              <h3 className="text-xl font-bold text-primary">{item.name}</h3>
              <p className="mt-3 text-3xl font-black text-foreground">
                {item.price}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {item.timeline}
              </p>
              <p className="mt-5 min-h-20 text-sm leading-6 text-muted-foreground">
                {item.summary}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-foreground/85">
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="relative overflow-hidden border-y border-foreground/10 py-10"
      >
        <div className="skill-orbit-field" aria-hidden="true">
          <span className="skill-orbit skill-orbit--outer" />
          <span className="skill-orbit skill-orbit--middle" />
          <span className="skill-orbit skill-orbit--inner" />
          <span className="skill-orbit-core" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal pattern="fade">
            <p className="section-kicker">My Tech Stack</p>
          </MotionReveal>
          <div className="skill-grid mt-7 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8">
            {techStack.map((skill) => {
              const SkillIcon = skill.icon;

              return (
                <MotionReveal
                  key={skill.name}
                  delay={(techStack.indexOf(skill) % 8) * 0.035}
                  pattern="scale"
                  className="tech-tile text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary">
                    <SkillIcon size={25} />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-foreground/85">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">
                    {skill.orbit}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell max-w-[96rem]">
        <MotionReveal pattern="slide-right">
          <p className="section-kicker">Testimonials</p>
          <h2 className="section-title">
            Notes from people I&apos;ve <span>built with.</span>
          </h2>
        </MotionReveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <MotionReveal
              key={item.name}
              as="article"
              delay={index * 0.08}
              pattern="slide-left"
              className="testimonial-card"
            >
              <p className="text-base leading-7 text-foreground/90">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-primary/20 pt-4">
                <p className="font-bold text-primary">{item.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.role}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="image-section relative overflow-hidden border-t border-foreground/10"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-background/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/25" />
        </div>
        <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <MotionReveal
            className="flex min-h-[30rem] flex-col"
            pattern="slide-right"
          >
            <p className="section-kicker">Let&apos;s Connect</p>
            <h2 className="section-title">
              Have a project in mind or just want to <span>say hi?</span>
            </h2>
            <p className="mt-6 text-sm text-foreground/85">
              I&apos;d love to hear from you.
            </p>

            <div className="mt-8 grid gap-4 text-sm font-semibold text-primary-foreground">
              {contactChannels.map((channel) => {
                const ChannelIcon = channel.icon;

                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noreferrer" : undefined}
                    className="flex items-center gap-4 hover:text-foreground"
                  >
                    <ChannelIcon size={20} /> {channel.value}
                  </a>
                );
              })}
              <p className="flex items-center gap-4">
                <MapPin size={20} /> {contact.location}
              </p>
            </div>

            <div className="contact-socials mt-auto pt-10">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <link.icon size={19} />
                </a>
              ))}
            </div>
          </MotionReveal>
          <MotionReveal
            delay={0.18}
            pattern="slide-left"
            className="contact-form-wrap"
          >
            <form
              className="contact-form"
              action={contact.emailHref}
              method="post"
              encType="text/plain"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span>Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input
                  name="subject"
                  type="text"
                  required
                  placeholder="Project / collaboration / hello"
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  required
                  rows={7}
                  placeholder="Tell me what you want to build..."
                />
              </label>
              <button className="graffiti-button w-fit" type="submit">
                Send message <ArrowRight size={16} />
              </button>
            </form>
          </MotionReveal>
        </div>
      </section>

      <footer className="border-t border-foreground/10">
        <MotionReveal
          className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
          pattern="fade"
        >
          <div className="flex items-center gap-5">
            <span className="brush-logo">GB</span>
            <div className="grid gap-1 text-sm text-muted-foreground/60">
              <p>
                &copy; 2026 <span className="text-primary">Gihan Bandara.</span>{" "}
                All rights reserved.
              </p>
              <p>
                Created by{" "}
                <span className="text-foreground">Gihan Bandara</span>.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-primary">
            {socialLinks.slice(0, 2).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="transition hover:text-foreground"
              >
                <link.icon size={22} />
              </a>
            ))}
            <a
              href={contact.emailHref}
              aria-label="Email"
              className="transition hover:text-foreground"
            >
              <EmailIcon size={22} />
            </a>
          </div>
        </MotionReveal>
      </footer>
    </main>
  );
}
