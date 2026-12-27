import {
  ArrowRight,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Server,
  Smartphone,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const iconMap: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  layers: Layers,
  server: Server,
  globe: Globe,
  dashboard: LayoutDashboard,
  database: Database,
  wrench: Wrench,
  zap: Zap,
  cpu: Cpu,
  lightbulb: Lightbulb,
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="services-heading">
          <SectionHeading
            eyebrow="Services"
            title="What I Can Build for You"
            description="For startups, businesses and freelance clients who need complete, working software — designed, built, tested and shipped."
          />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Layers;
            return (
              <li key={service.title}>
                <Reveal delay={(index % 3) * 90} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40">
                    <div className="mb-4 inline-flex w-fit rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold leading-snug text-frost">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{service.description}</p>
                    <p className="mt-4 border-t border-line/70 pt-4 text-sm leading-relaxed text-frost/85">
                      <span className="font-semibold text-accent">Benefit: </span>
                      {service.benefit}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}

          <li>
            <Reveal delay={180} className="h-full">
              <a
                href="#contact"
                className="group flex h-full flex-col items-start justify-center rounded-2xl border border-accent/40 bg-gradient-to-br from-accent/15 to-accent-2/15 p-6 transition-colors hover:border-accent/70"
              >
                <h3 className="text-lg font-semibold text-frost">Have a project in mind?</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Tell me about the problem you want to solve — I will reply with honest next steps.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Start a conversation
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
