"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Cpu,
  ExternalLink,
  Layers,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GithubIcon } from "./SocialIcons";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.googlePlay
      ? { label: "Google Play", href: project.googlePlay, icon: Play }
      : null,
    project.appStore ? { label: "App Store", href: project.appStore, icon: Smartphone } : null,
    project.liveDemo ? { label: "Live Demo", href: project.liveDemo, icon: ExternalLink } : null,
  ].filter(Boolean) as { label: string; href: string; icon: typeof Play }[];

  if (!project.github && links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2.5">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-4 py-2 text-sm font-semibold text-frost transition-colors hover:border-accent/50 hover:text-accent"
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
        </a>
      ) : null}
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-4 py-2 text-sm font-semibold text-frost transition-colors hover:border-accent/50 hover:text-accent"
        >
          <link.icon className="h-4 w-4" aria-hidden="true" />
          {link.label}
        </a>
      ))}
    </div>
  );
}

function ArchitectureDiagram({ project }: { project: Project }) {
  return (
    <div>
      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
        <Layers className="h-4 w-4" aria-hidden="true" />
        Technical Architecture
      </h4>
      <ol className="space-y-0" role="list" aria-label={`${project.name} architecture, top layer first`}>
        {project.architecture.map((layer, index) => (
          <li key={layer.layer}>
            <div className="rounded-xl border border-line bg-panel-2 px-4 py-3.5">
              <p className="text-sm font-semibold text-frost">{layer.layer}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5" role="list">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-panel px-2.5 py-1 text-xs text-mist"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {index < project.architecture.length - 1 ? (
              <div aria-hidden="true" className="flex justify-center py-1 text-accent/70">
                <ArrowDown className="h-4 w-4" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-panel p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {project.category}
            </p>
            <h3 id="project-dialog-title" className="mt-2 text-2xl font-bold text-frost">
              {project.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 rounded-lg border border-line bg-panel-2 p-2 text-mist transition-colors hover:text-frost"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-7 text-sm leading-relaxed text-mist sm:text-base">
          <section aria-label="Overview">
            <h4 className="mb-2 font-semibold text-frost">Overview</h4>
            <p>{project.overview}</p>
          </section>
          <section aria-label="Problem">
            <h4 className="mb-2 font-semibold text-frost">The Problem</h4>
            <p>{project.problem}</p>
          </section>
          <section aria-label="My contribution">
            <h4 className="mb-2 font-semibold text-frost">My Contribution</h4>
            <p>{project.contribution}</p>
          </section>
          <section aria-label="Key features">
            <h4 className="mb-3 font-semibold text-frost">Key Features</h4>
            <ul className="space-y-2" role="list">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <ArchitectureDiagram project={project} />

          <section aria-label="Technologies">
            <h4 className="mb-3 font-semibold text-frost">Technologies</h4>
            <ul className="flex flex-wrap gap-2" role="list">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-frost"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  featured?: boolean;
}) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-panel transition-colors hover:border-accent/50 ${
        featured ? "border-accent/30" : "border-line"
      }`}
    >
      {/* Visual cover: typographic / diagrammatic, no fake screenshots */}
      <div
        aria-hidden="true"
        className={`relative flex items-end overflow-hidden bg-gradient-to-br p-6 ${
          featured
            ? "min-h-44 from-accent/25 via-panel-2 to-accent-2/25"
            : "min-h-32 from-panel-2 to-ink"
        }`}
      >
        <div className="dot-grid absolute inset-0 opacity-50" />
        {project.slug === "machinify" ? (
          <Cpu className="absolute right-5 top-5 h-10 w-10 text-accent/50" />
        ) : (
          <Smartphone className="absolute right-5 top-5 h-10 w-10 text-accent/50" />
        )}
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {project.category}
          </p>
          <p className={`mt-1 font-bold text-frost ${featured ? "text-2xl" : "text-xl"}`}>
            {project.name}
          </p>
        </div>
        <span className="absolute left-6 top-5 rounded-full border border-line bg-ink/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-frost/90">
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="sr-only">{project.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-mist">{project.overview}</p>
        <ul className="mt-5 flex flex-wrap gap-2" role="list" aria-label="Technologies used">
          {project.technologies.slice(0, featured ? 9 : 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-panel-2 px-2.5 py-1 text-xs font-medium text-frost/85"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Project Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="projects-heading">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Real Systems, Built End to End"
            description="A production mobile application on both app stores, and an IoT + machine-learning system that predicts machine failures — plus additional applications across mobile and web."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 120} className="h-full">
              <ProjectCard project={project} onOpen={setSelected} featured />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight text-frost">
            More Software Projects
          </h3>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 90} className="h-full">
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {selected ? <ProjectModal project={selected} onClose={close} /> : null}
    </section>
  );
}
