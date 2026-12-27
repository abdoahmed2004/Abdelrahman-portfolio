import { Mail, MapPin } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/60 bg-panel/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <p className="text-lg font-bold text-frost">{profile.name}</p>
            <p className="mt-1 text-sm text-mist">{profile.title}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-mist">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-2 gap-y-1" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-lg px-3 py-2 text-sm text-mist transition-colors hover:text-frost"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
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

          <p className="text-sm text-mist">
            © {year} {profile.name}. All rights reserved. Built with Next.js, TypeScript and
            Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
