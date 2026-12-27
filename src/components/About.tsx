import { ChevronRight } from "lucide-react";
import { lifecycle, profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeading
            eyebrow="About Me"
            title="A Software Engineer, Not Just a Coder"
            description="I work across the complete software development lifecycle — understanding the problem first, then engineering the right solution."
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-mist sm:text-lg">
              {profile.summary.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <p>
                The result I aim for on every project is the same: software that is{" "}
                <strong className="font-semibold text-frost">maintainable, scalable and reliable</strong>{" "}
                — whether it is a production mobile app on the app stores, a backend API, or an
                IoT system that predicts machine failures.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              How I work — the full lifecycle
            </h3>
            <ol className="relative space-y-0 border-l border-line pl-0">
              {lifecycle.map((step, index) => (
                <li key={step.title} className="relative pb-6 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-panel text-[11px] font-bold text-accent"
                  >
                    {index + 1}
                  </span>
                  <h4 className="flex items-center gap-1 font-semibold text-frost">
                    {step.title}
                    {index < lifecycle.length - 1 ? (
                      <ChevronRight className="h-4 w-4 text-accent/60" aria-hidden="true" />
                    ) : null}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{step.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
