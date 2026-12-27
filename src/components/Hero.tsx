import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-40 h-80 w-80 rounded-full bg-accent-2/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-24 pt-32 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-32 lg:pt-40">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {profile.title}
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-frost sm:text-5xl lg:text-6xl"
          >
            Engineering Ideas Into{" "}
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              Complete Software Solutions.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            {profile.supportingText}
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist">
            <span className="font-semibold text-frost">{profile.name}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {profile.location}
            </span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 text-sm font-semibold text-frost transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 text-sm font-semibold text-frost transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="rounded-xl border border-line bg-panel p-3 text-mist transition-colors hover:border-accent/50 hover:text-frost"
            >
              <GithubIcon />
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="rounded-xl border border-line bg-panel p-3 text-mist transition-colors hover:border-accent/50 hover:text-frost"
              >
                <LinkedinIcon />
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name} at ${profile.email}`}
              className="rounded-xl border border-line bg-panel p-3 text-mist transition-colors hover:border-accent/50 hover:text-frost"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-sm lg:max-w-none">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/25 via-transparent to-accent-2/25 blur-xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel">
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                width={900}
                height={1200}
                priority
                sizes="(max-width: 1024px) 24rem, 28rem"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent px-6 pb-5 pt-16">
                <span className="block text-lg font-bold text-frost">{profile.name}</span>
                <span className="block text-sm text-mist">{profile.title}</span>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
