import { Award, Briefcase, Calendar, GraduationCap, Trophy, Users } from "lucide-react";
import { experienceGroups } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const groupIcons = [Briefcase, Users, GraduationCap];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-y border-line/60 bg-panel/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeading
            eyebrow="Professional Experience"
            title="Experience & Leadership"
            description="Production development, teaching, community leadership and structured technical training."
          />
        </div>

        <div className="space-y-16">
          {experienceGroups.map((group, groupIndex) => {
            const GroupIcon = groupIcons[groupIndex] ?? Briefcase;
            return (
              <div key={group.group}>
                <Reveal>
                  <h3 className="mb-8 flex items-center gap-3 text-xl font-bold text-frost">
                    <span className="inline-flex rounded-xl border border-accent/30 bg-accent/10 p-2.5 text-accent">
                      <GroupIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {group.group}
                  </h3>
                </Reveal>

                <ol className="relative space-y-6 border-l border-line pl-0 sm:ml-4" role="list">
                  {group.items.map((item, index) => (
                    <li key={`${item.role}-${item.organisation}`} className="relative pl-8 sm:pl-10">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink"
                      />
                      <Reveal delay={index * 70}>
                        <article className="rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40 sm:p-7">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h4 className="text-lg font-semibold text-frost">{item.role}</h4>
                              <p className="mt-0.5 font-medium text-accent">{item.organisation}</p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel-2 px-3 py-1 text-xs font-medium text-mist">
                              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                              {item.period}
                            </span>
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                            {item.description}
                          </p>
                          {item.highlights.length > 0 ? (
                            <ul className="mt-4 flex flex-wrap gap-2" role="list" aria-label="Highlights">
                              {item.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="rounded-full border border-line bg-panel-2 px-3 py-1 text-xs font-medium text-frost/85"
                                >
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {item.achievement ? (
                            <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-frost">
                              <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                              <span>
                                <strong className="font-semibold">Key achievement: </strong>
                                {item.achievement}
                              </span>
                            </p>
                          ) : null}
                        </article>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <p className="mx-auto flex max-w-3xl items-start justify-center gap-2 text-center text-sm text-mist">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            Training and community activities are labelled as such — they are not presented as
            full-time employment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
