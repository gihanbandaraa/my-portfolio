import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Download, MapPin, Menu } from "lucide-react";
import { HeroPaintTitle } from "@/components/hero-paint-title";
import { MotionReveal } from "@/components/motion-reveal";
import { AnimatedHeading } from "@/components/animated-heading";
import { AnimatedNumber } from "@/components/animated-number";
import {
  contact, contactChannels, education, pricingPackages,
  projects, socialLinks, stats, techStack, testimonials, timeline,
} from "@/data/portfolio";

export default function Home() {
  const navigation = ["About", "Projects", "Experience", "Skills", "Pricing", "Contact"];

  return (
    <main className="portfolio-site" id="home">
      <header className="site-header">
        <nav className="site-nav" aria-label="Primary navigation">
          <a className="wordmark" href="#home" aria-label="Gihan Bandara home"><span>GB</span> Gihan Bandara</a>
          <div className="desktop-nav">
            {navigation.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
          </div>
          <a className="nav-resume" href={contact.resumeHref} target="_blank" rel="noreferrer">Résumé <Download aria-hidden="true" size={14} /></a>
          <input className="mobile-nav-toggle" id="mobile-nav-toggle" type="checkbox" />
          <label className="mobile-nav-trigger" htmlFor="mobile-nav-toggle" aria-label="Toggle navigation"><Menu aria-hidden="true" size={20} /></label>
          <div className="mobile-nav-panel">
            {navigation.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
            <a href={contact.resumeHref} target="_blank" rel="noreferrer">Résumé</a>
          </div>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <MotionReveal className="hero-status" pattern="fade"><span className="status-dot" aria-hidden="true" />Available for select freelance projects</MotionReveal>
        <div className="hero-grid">
          <div className="hero-main">
            <MotionReveal pattern="fade"><p className="eyebrow">Full-stack software engineer <span>Badulla, Sri Lanka</span></p></MotionReveal>
            <HeroPaintTitle />
            <MotionReveal className="hero-support" delay={0.42}>
              <p className="hero-intro">I design and build reliable web products—from polished interfaces to the APIs and systems behind them.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View selected work <ArrowDown aria-hidden="true" size={16} /></a>
                <a className="button button-secondary" href={contact.emailHref}>Start a conversation</a>
              </div>
            </MotionReveal>
          </div>
          <aside className="hero-aside" aria-label="Profile summary">
            <div className="portrait-frame">
              <Image src="/portfolio/hero-image.png" alt="Portrait of Gihan Bandara" fill priority sizes="(min-width: 1024px) 30vw, 80vw" className="portrait-image" />
            </div>
            <dl className="hero-facts">
              <div><dt>Focus</dt><dd>Product engineering</dd></div>
              <div><dt>Current</dt><dd>NAXAG LLC</dd></div>
              <div><dt>Based in</dt><dd>Badulla, Sri Lanka</dd></div>
            </dl>
          </aside>
        </div>
        <div className="proof-strip" aria-label="Professional overview">
          {stats.slice(0, 2).map((stat) => <div key={stat.label}><strong><AnimatedNumber value={stat.value} /></strong><span>{stat.label}</span></div>)}
          <div><strong>Full stack</strong><span>Frontend to deployment</span></div>
          <div><strong>Worldwide</strong><span>Remote collaboration</span></div>
        </div>
      </section>

      <section className="section section-about" id="about" aria-labelledby="about-title">
        <MotionReveal className="section-heading"><p className="eyebrow">Profile</p><AnimatedHeading id="about-title">Engineering with product judgment.</AnimatedHeading></MotionReveal>
        <MotionReveal className="about-copy">
          <p className="lead">I turn business requirements into software that is clear to use, dependable in production, and straightforward to maintain.</p>
          <p>My work spans interface design, full-stack architecture, API development, database design, deployment, and ongoing product improvement. Clean code and measurable performance matter, but so does shipping the right thing.</p>
        </MotionReveal>
      </section>

      <section className="section section-projects" id="projects" aria-labelledby="projects-title">
        <MotionReveal className="section-heading section-heading-wide">
          <div><p className="eyebrow">Selected work</p><AnimatedHeading id="projects-title">Built for real businesses.</AnimatedHeading></div>
          <p>Production websites and applications across hospitality, travel, retail, and marketplace products.</p>
        </MotionReveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <MotionReveal as="article" className="project-row" delay={(index % 2) * 0.08} key={project.name}>
              <a className="project-media" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                <Image src={project.image} alt={`${project.name} website preview`} fill loading="lazy" sizes="(min-width: 1024px) 52vw, 100vw" className="project-image" />
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              </a>
              <div className="project-details">
                <p className="project-category">{project.category}</p><h3>{project.name}</h3><p>{project.summary}</p>
                <p className="project-impact">{project.impact}</p>
                <ul className="tag-list" aria-label={`${project.name} technologies`}>{project.tech.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight aria-hidden="true" size={16} /></a>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="section section-experience" id="experience" aria-labelledby="experience-title">
        <MotionReveal className="section-heading"><p className="eyebrow">Experience</p><AnimatedHeading id="experience-title">A practical engineering track record.</AnimatedHeading></MotionReveal>
        <div className="resume-layout">
          <div className="timeline-list">
            {timeline.map((role) => (
              <MotionReveal as="article" className="timeline-entry" key={`${role.title}-${role.date}`}>
                <div className="timeline-meta"><span>{role.date}</span><span>{role.company}</span></div>
                <div><h3>{role.title}</h3><ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
              </MotionReveal>
            ))}
          </div>
          <aside className="education-list">
            <h3>Education</h3>
            {education.map((course) => (
              <article key={course.title}>{course.result ? <span>{course.result}</span> : null}<h4>{course.title}</h4><p>{course.institution}</p><small><MapPin aria-hidden="true" size={13} /> {course.location}</small></article>
            ))}
          </aside>
        </div>
      </section>

      <section className="section section-skills" id="skills" aria-labelledby="skills-title">
        <MotionReveal className="section-heading section-heading-wide">
          <div><p className="eyebrow">Capabilities</p><AnimatedHeading id="skills-title">A modern, production-ready stack.</AnimatedHeading></div><p>Tools are chosen around the product—not the other way around.</p>
        </MotionReveal>
        <MotionReveal as="div"><ul className="skills-list">{techStack.map((skill) => { const Icon = skill.icon; return <li key={skill.name}><Icon aria-hidden="true" size={18} /><span>{skill.name}</span><small>{skill.orbit}</small></li>; })}</ul></MotionReveal>
      </section>

      <section className="section section-pricing" id="pricing" aria-labelledby="pricing-title">
        <MotionReveal className="section-heading section-heading-wide">
          <div><p className="eyebrow">Engagements</p><AnimatedHeading id="pricing-title">Clear starting points.</AnimatedHeading></div><p>Every scope is confirmed before work begins. These figures are starting estimates, not hidden packages.</p>
        </MotionReveal>
        <div className="pricing-table">
          {pricingPackages.map((service, index) => (
            <MotionReveal as="article" className={service.featured ? "service-card service-card-featured" : "service-card"} delay={(index % 2) * 0.08} key={service.name}>
              <div className="service-card-head"><div><span className="service-number">0{index + 1}</span><h3>{service.name}</h3></div>{service.featured ? <span className="service-badge">Most requested</span> : null}</div>
              <p className="service-price">{service.price}</p><p className="service-summary">{service.summary}</p>
              <ul>{service.features.map((feature) => <li key={feature}><Check aria-hidden="true" size={15} />{feature}</li>)}</ul>
              <div className="service-card-footer"><span className="service-time">Typical delivery · {service.timeline}</span><a href={`${contact.emailHref}?subject=${encodeURIComponent(`${service.name} enquiry`)}`}>Request quote <ArrowUpRight aria-hidden="true" size={15} /></a></div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="section section-testimonials" aria-labelledby="testimonials-title">
        <MotionReveal className="section-heading"><p className="eyebrow">Client notes</p><AnimatedHeading id="testimonials-title">What collaboration feels like.</AnimatedHeading></MotionReveal>
        <div className="quote-grid">{testimonials.map((testimonial) => <blockquote key={testimonial.name}><p>“{testimonial.quote}”</p><footer><strong>{testimonial.name}</strong><span>{testimonial.role}</span></footer></blockquote>)}</div>
      </section>

      <section className="section section-contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-intro">
          <p className="eyebrow">Contact</p><AnimatedHeading id="contact-title">Have a useful problem to solve?</AnimatedHeading><p>Tell me what you are building, where it is stuck, and what a good outcome looks like.</p>
          <div className="contact-links">{contactChannels.map((channel) => { const Icon = channel.icon; return <a key={channel.label} href={channel.href} target={channel.external ? "_blank" : undefined} rel={channel.external ? "noreferrer" : undefined}><Icon aria-hidden="true" size={17} />{channel.value}</a>; })}</div>
        </div>
        <form className="contact-form-pro" action={contact.emailHref} method="post" encType="text/plain">
          <label><span>Name</span><input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
          <label><span>Email</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          <label className="field-full"><span>Subject</span><input name="subject" type="text" required placeholder="Project, collaboration, or question" /></label>
          <label className="field-full"><span>Message</span><textarea name="message" required rows={6} placeholder="A short brief is perfect." /></label>
          <button className="button button-primary field-full" type="submit">Send message <ArrowUpRight aria-hidden="true" size={16} /></button>
        </form>
      </section>

      <footer className="site-footer">
        <div><a className="wordmark" href="#home"><span>GB</span> Gihan Bandara</a><p>Full-stack software engineer<br />Badulla, Sri Lanka</p></div>
        <div className="footer-links">{socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}</div><p>© 2026 Gihan Bandara</p>
      </footer>
    </main>
  );
}
