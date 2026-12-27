import { Award, Calendar, GraduationCap, Trophy } from "lucide-react";
import { achievements, education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-y border-line/60 bg-panel/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="education-heading">
          <SectionHeading
            eyebrow="Education & Achievements"
            title="Engineering Foundation"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 via-panel to-accent-2/10 p-7 sm:p-8">
              <div className="mb-5 inline-flex w-fit rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-frost">{education.degree}</h3>
              <p className="mt-1 font-medium text-accent">{education.department}</p>
              <p className="mt-3 leading-relaxed text-mist">{education.institution}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm font-medium text-frost">
                  <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                  {education.period}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-sm font-semibold text-frost">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  GPA: {education.gpa}
                </span>
              </div>
            </article>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2" role="list">
            {achievements.map((achievement, index) => (
              <li key={achievement.title}>
                <Reveal delay={(index % 2) * 100} className="h-full">
                  <article className="h-full rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40">
                    <Trophy className="mb-3 h-6 w-6 text-accent" aria-hidden="true" />
                    <h3 className="font-semibold leading-snug text-frost">{achievement.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">
                      {achievement.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
