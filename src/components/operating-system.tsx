"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Moon, Sun, Terminal, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import {
  contactChannels,
  education,
  environmentNodes,
  experience,
  identitySignals,
  metrics,
  projects,
  systemModules,
  techStack
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const SystemCore = dynamic(() => import("@/components/system-core").then((mod) => mod.SystemCore), {
  ssr: false,
  loading: () => <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(125,211,252,.16),transparent_58%)]" />
});

const fadeIn = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

function scrollToModule(target: string) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export interface OperatingSystemProps {}

export function OperatingSystem(_: Readonly<OperatingSystemProps>) {
  const { theme, setTheme } = useTheme();
  const [activeProject, setActiveProject] = useState(projects[0]);
  const { scrollYProgress } = useScroll();
  const scanOpacity = useTransform(scrollYProgress, [0, 0.2, 0.7, 1], [0.25, 0.1, 0.18, 0.32]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:64px_64px]"
        style={{ opacity: scanOpacity }}
      />
      <section className="relative isolate flex min-h-screen items-start overflow-hidden bg-background px-3 py-3 text-foreground sm:px-6 sm:py-5 lg:items-center lg:px-8">
        <SystemCore />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,hsl(var(--accent)/.08),transparent_24%),radial-gradient(circle_at_78%_22%,hsl(var(--primary)/.10),transparent_26%),linear-gradient(180deg,hsl(var(--background)),hsl(var(--background))_58%,hsl(var(--background)))]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-3 sm:gap-4 lg:grid-cols-[280px_1fr_320px]">
          <Panel className="order-2 flex flex-col justify-between p-3 sm:p-4 lg:order-1">
            <div>
              <div className="mb-3 flex items-center justify-between sm:mb-5">
                <Badge>GihanOS</Badge>
                <Button
                  aria-label="Toggle color mode"
                  size="icon"
                  variant="ghost"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  <Sun className="hidden h-4 w-4 dark:block" />
                  <Moon className="h-4 w-4 dark:hidden" />
                </Button>
              </div>
              <nav aria-label="System modules" className="grid grid-cols-2 gap-2 sm:block sm:space-y-2">
                {systemModules.map((module) => (
                  <button
                    key={module.target}
                    className="group flex w-full items-center justify-between rounded-md border border-border/40 bg-muted/15 px-2.5 py-2 text-left text-xs transition hover:border-border hover:bg-muted/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:border-transparent sm:bg-transparent sm:px-3 sm:py-3 sm:text-sm"
                    onClick={() => scrollToModule(module.target)}
                  >
                    <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <module.icon className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                      <span className="truncate">{module.label}</span>
                    </span>
                    <span className="hidden h-1.5 w-1.5 rounded-full bg-muted-foreground/40 transition group-hover:bg-primary sm:block" />
                  </button>
                ))}
              </nav>
            </div>
            <div className="mt-3 rounded-md border border-border/70 p-3 font-mono text-xs text-muted-foreground sm:mt-8">
              <div className="mb-2 flex items-center gap-2 text-foreground">
                <Zap className="h-3.5 w-3.5 text-primary" />
                runtime: production
              </div>
              <p>latency: focused</p>
              <p>interface: exploratory</p>
            </div>
          </Panel>

          <motion.div
            className="order-1 flex min-h-[calc(100svh-24px)] flex-col justify-between rounded-lg border border-border/50 bg-background/88 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-md sm:min-h-[560px] sm:p-5 lg:order-2 lg:min-h-[calc(100vh-40px)]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground sm:gap-3 sm:text-xs">
              <span className="max-w-[58vw] truncate sm:max-w-none">kernel://gihan.bandara/full-stack</span>
              <span className="rounded-full border border-primary/50 px-2 py-1 text-primary sm:px-3">READY</span>
            </div>
            <div className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center py-8 text-center sm:py-10">
              <motion.p className="mb-3 max-w-[18rem] font-mono text-[10px] uppercase tracking-[0.22em] text-primary sm:mb-4 sm:max-w-none sm:text-sm sm:tracking-[0.28em]" {...fadeIn}>
                engineer operating environment
              </motion.p>
              <motion.h1
                className="text-balance text-[clamp(3rem,17vw,5.2rem)] font-semibold leading-[0.92] sm:text-7xl lg:text-8xl"
                {...fadeIn}
                transition={{ ...fadeIn.transition, delay: 0.08 }}
              >
                Gihan Bandara
              </motion.h1>
              <motion.p
                className="mt-4 max-w-[22rem] text-balance text-sm leading-6 text-muted-foreground sm:mt-6 sm:max-w-2xl sm:text-lg sm:leading-7"
                {...fadeIn}
                transition={{ ...fadeIn.transition, delay: 0.16 }}
              >
                Full stack software developer building responsive web applications, REST APIs, database-backed systems, and maintainable production software.
              </motion.p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="min-h-16 rounded-md border border-border/60 bg-background/70 p-2.5 sm:p-3">
                  <p className="font-mono text-lg text-foreground sm:text-xl">{metric.value}</p>
                  <p className="text-[11px] leading-4 text-muted-foreground sm:text-xs">{metric.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <Panel className="order-3 p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between sm:mb-4">
              <Badge>live topology</Badge>
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_18px_hsl(var(--primary))]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {environmentNodes.map((node, index) => (
                <motion.div
                  key={node.label}
                  className="min-h-24 rounded-md border border-border/70 bg-muted/25 p-3 sm:aspect-square"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.2 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
                >
                  <node.icon className="mb-5 h-5 w-5 text-primary sm:mb-8" />
                  <p className="font-mono text-sm">{node.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">online</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-3 overflow-hidden rounded-md border border-border/70 bg-background/40 p-3 font-mono text-[11px] leading-5 text-muted-foreground sm:mt-4 sm:text-xs sm:leading-6">
              <p>{">"} scanning product constraints</p>
              <p>{">"} mapping database edges</p>
              <p>{">"} compiling interfaces</p>
              <p>{">"} shipping measurable systems</p>
            </div>
          </Panel>
        </div>
      </section>

      <ContentSections activeProject={activeProject} setActiveProject={setActiveProject} />
    </main>
  );
}

interface ContentSectionsProps {
  activeProject: (typeof projects)[number];
  setActiveProject: (project: (typeof projects)[number]) => void;
}

function ContentSections({ activeProject, setActiveProject }: Readonly<ContentSectionsProps>) {
  return (
    <div className="relative z-10 space-y-24 px-4 pb-24 sm:px-6 lg:px-8">
      <motion.section id="identity" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="01" title="Digital Identity Profile" />
        <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
          <Panel className="p-5">
            <div className="font-mono text-xs uppercase text-muted-foreground">identity packet</div>
            <div className="mt-8 space-y-4">
              {identitySignals.map((signal) => (
                <div key={signal.label} className="grid gap-2 border-b border-border/50 pb-4 sm:grid-cols-[130px_1fr]">
                  <span className="text-sm text-muted-foreground">{signal.label}</span>
                  <span className="text-lg font-medium">{signal.value}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel className="relative overflow-hidden p-5">
            <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle,hsl(var(--primary)/.16),transparent_60%)]" />
            <div className="relative">
              <p className="font-mono text-xs uppercase text-primary">profile synthesis</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">Engineer as a system designer.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                Gihan builds across the full product surface: interfaces that feel precise, backends that stay understandable,
                data models that hold up, and deployment paths that make shipping less dramatic.
              </p>
            </div>
          </Panel>
        </div>
      </motion.section>

      <motion.section id="experience" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="02" title="Career Growth Timeline" />
        <div className="grid gap-3">
          {experience.map((item, index) => (
            <div key={item.title} className="grid gap-3 lg:grid-cols-[140px_1fr]">
              <div className="font-mono text-2xl text-primary">{item.year}</div>
              <Panel className="p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">node {String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-3 text-muted-foreground">{item.signal}</p>
              </Panel>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section id="education" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="03" title="Knowledge Journey" />
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <Panel key={item.phase} className="p-5">
              <Badge>{item.phase}</Badge>
              <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-muted-foreground">{item.detail}</p>
            </Panel>
          ))}
        </div>
      </motion.section>

      <motion.section id="skills" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="04" title="Interactive Skill System" />
        <Panel className="overflow-hidden p-4 sm:p-6">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="group min-h-36 rounded-md border border-border/70 bg-muted/25 p-4 transition hover:bg-background/80"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div
                  className="mb-8 h-2 rounded-full bg-primary/20"
                  style={{ width: `${Math.max(46, tech.weight - index * 2)}%` }}
                />
                <p className="text-xl font-semibold">{tech.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">{tech.orbit}</p>
              </motion.div>
            ))}
          </div>
        </Panel>
      </motion.section>

      <motion.section id="projects" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="05" title="Case Study Matrix" />
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <Panel className="p-3">
            {projects.map((project) => (
              <button
                key={project.name}
                className={cn(
                  "mb-2 flex w-full items-center gap-3 rounded-md border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeProject.name === project.name ? "border-primary bg-primary/10" : "border-transparent hover:border-border hover:bg-muted/45"
                )}
                onClick={() => setActiveProject(project)}
              >
                <project.icon className="h-5 w-5 text-primary" />
                <span>
                  <span className="block font-medium">{project.name}</span>
                  <span className="text-xs text-muted-foreground">{project.category}</span>
                </span>
              </button>
            ))}
          </Panel>
          <Panel className="overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1fr_360px]">
              <div className="p-6">
                <Badge>{activeProject.category}</Badge>
                <h3 className="mt-5 text-4xl font-semibold">{activeProject.name}</h3>
                <a
                  className="mt-3 inline-flex font-mono text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href={activeProject.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activeProject.url.replace("https://", "")}
                </a>
                <p className="mt-4 text-lg leading-8 text-muted-foreground">{activeProject.summary}</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-border/70 p-4">
                    <p className="font-mono text-xs text-muted-foreground">business impact</p>
                    <p className="mt-3">{activeProject.impact}</p>
                  </div>
                  <div className="rounded-md border border-border/70 p-4">
                    <p className="font-mono text-xs text-muted-foreground">technology breakdown</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeProject.tech.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-border/70 bg-muted/25 p-4 lg:border-l lg:border-t-0">
                <ProjectMockup project={activeProject} />
              </div>
            </div>
          </Panel>
        </div>
      </motion.section>

      <motion.section id="contact" className="mx-auto max-w-7xl scroll-mt-8" {...fadeIn}>
        <SectionLabel index="06" title="Communication Terminal" />
        <Panel className="overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border/70 px-5 py-4">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="font-mono text-sm">gihanos://contact/session</span>
          </div>
          <div className="grid gap-0 lg:grid-cols-[1fr_360px]">
            <div className="space-y-5 p-5 font-mono text-sm">
              {contactChannels.map((channel) => (
                <div key={channel.command}>
                  <p className="text-primary">{">"} {channel.command}</p>
                  <p className="mt-2 text-muted-foreground">{channel.response}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border/70 bg-muted/25 p-5 lg:border-l lg:border-t-0">
              <p className="text-3xl font-semibold">Open a channel with a builder who likes hard problems.</p>
              <a
                className="mt-6 inline-flex rounded-md border border-primary/60 px-4 py-3 font-mono text-sm text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="mailto:Gihanbandaraa@gmail.com"
              >
                transmit message
              </a>
            </div>
          </div>
        </Panel>
      </motion.section>
    </div>
  );
}

interface SectionLabelProps {
  index: string;
  title: string;
}

function SectionLabel({ index, title }: Readonly<SectionLabelProps>) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-sm text-primary">{index}</span>
      <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

interface ProjectMockupProps {
  project: (typeof projects)[number];
}

function ProjectMockup({ project }: Readonly<ProjectMockupProps>) {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-md border border-border bg-background/70 p-4">
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-xs text-muted-foreground">{project.name.toLowerCase()}.app</span>
      </div>
      <div className="grid gap-3">
        <div className="rounded-md bg-primary/12 p-4">
          <project.icon className="mb-10 h-8 w-8 text-primary" />
          <p className="text-2xl font-semibold">{project.category}</p>
          <p className="mt-2 text-sm text-muted-foreground">operational control surface</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[72, 48, 88].map((height) => (
            <div key={height} className="rounded-md border border-border/70 p-3">
              <div className="mb-3 h-2 rounded-full bg-muted" />
              <motion.div
                className="rounded-sm bg-primary/70"
                initial={{ height: 12 }}
                whileInView={{ height }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              />
            </div>
          ))}
        </div>
        <div className="space-y-2 rounded-md border border-border/70 p-3">
          {project.tech.map((tech) => (
            <div key={tech} className="flex items-center justify-between text-xs">
              <span>{tech}</span>
              <span className="text-primary">linked</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
