import {
  Blocks,
  Bug,
  Check,
  Cpu,
  Database,
  Monitor,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { expertise, skillGroups } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const iconMap: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  monitor: Monitor,
  server: Server,
  database: Database,
  cpu: Cpu,
  bug: Bug,
  blocks: Blocks,
};

export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-20 border-y border-line/60 bg-panel/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="expertise-heading">
          <SectionHeading
            eyebrow="Engineering Expertise"
            title="Across the Whole Stack — and Beyond It"
            description="Mobile, web, backend, databases, embedded hardware and testing: the disciplines needed to deliver complete systems, not isolated screens."
          />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {expertise.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Blocks;
            return (
              <li key={area.title}>
                <Reveal delay={(index % 3) * 100} className="h-full">
                  <article className="group h-full rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40">
                    <div className="mb-4 inline-flex rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-frost">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{area.description}</p>
                    <ul className="mt-4 space-y-1.5" role="list">
                      {area.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm text-mist">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight text-frost">
            Technical Skills
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-mist">
            Grouped by discipline. Listed honestly according to real experience — no invented
            percentages.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={(index % 3) * 80} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-panel p-6">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-2" role="list" aria-label={`${group.category} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-panel-2 px-3 py-1.5 text-xs font-medium text-frost/90 transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
