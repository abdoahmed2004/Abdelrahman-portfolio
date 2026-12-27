# Abdelrahman Ahmed — Software Engineer Portfolio

Professional portfolio website for **Abdelrahman Ahmed**, Software Engineer |
Mobile & Full-Stack Developer (Aswan, Egypt).

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 +
Lucide icons**. Scroll animations use a lightweight IntersectionObserver
component (no animation library). The site is fully static — no database,
no backend, no environment variables required.

## Run it locally (Windows)

You need [Node.js](https://nodejs.org) 20.9 or newer (Node 24 recommended).
Check with `node -v` in a terminal.

Open **PowerShell** (or Windows Terminal / Command Prompt), then run these
commands one by one. Replace the folder path with wherever you keep the
project:

```powershell
cd C:\Users\YourName\Documents\abdelrahman-portfolio
npm install
npm run dev
```

Wait until the terminal shows `Ready` and a local address, then open
**http://localhost:3000** in your browser.

- `cd ...` moves the terminal into the project folder (the folder that
  contains `package.json`).
- `npm install` downloads the dependencies into `node_modules` (only needed
  the first time, or after `package.json` changes).
- `npm run dev` starts the development server. Edits to the code refresh the
  browser automatically. Press `Ctrl + C` in the terminal to stop it.

## Production build

```powershell
npm run build
npm run start
```

`npm run build` creates the optimised production build (and checks all
TypeScript). `npm run start` serves it at http://localhost:3000.
Run `npm run lint` to check code quality with ESLint.

## Project structure

```
abdelrahman-portfolio/
├── public/
│   ├── Abdelrahman_Ahmed_CV.pdf      ← downloadable CV
│   └── images/
│       └── abdelrahman.jpg           ← portrait photo
├── src/
│   ├── app/
│   │   ├── layout.tsx                ← SEO / Open Graph metadata, skip link
│   │   ├── page.tsx                  ← assembles all sections
│   │   ├── globals.css               ← Tailwind 4 theme + reveal animation
│   │   ├── icon.svg                  ← favicon (AA monogram)
│   │   ├── robots.ts / sitemap.ts    ← SEO files
│   ├── components/
│   │   ├── Navbar.tsx  Hero.tsx  About.tsx  Expertise.tsx  Services.tsx
│   │   ├── Experience.tsx  Projects.tsx  Education.tsx  Contact.tsx
│   │   ├── Footer.tsx  Reveal.tsx  SectionHeading.tsx  SocialIcons.tsx
│   └── data/
│       └── portfolio.ts              ← ★ ALL content lives here
├── .env.example
├── next.config.ts  postcss.config.mjs  tsconfig.json  eslint.config.mjs
└── package.json
```

## Updating content (the one file you edit)

Everything — profile, social links, expertise, skills, services, experience,
projects, education — is in **`src/data/portfolio.ts`**. Edit that file only;
components render whatever is there.

- **Add your LinkedIn URL:** set `profile.linkedin` to your real profile URL.
  While it is `""` (empty), every LinkedIn button is automatically hidden —
  no fake link is ever shown.
- **Add Daffa store links:** in the `daffa` project, fill in `googlePlay`
  and/or `appStore`. Empty links are hidden.
- **Add project GitHub/demo links:** fill in `github` / `liveDemo` on any
  project. Empty links are hidden.
- **Add a new project:** copy an existing object in the `projects` array,
  change the fields, set `featured: true` to show it in the large featured
  row. The detail modal, architecture diagram and links are generated
  automatically.
- **Replace the CV:** overwrite `public/Abdelrahman_Ahmed_CV.pdf` with the
  new PDF (keep the same file name) — the Download CV button keeps working.
- **Replace the photo:** overwrite `public/images/abdelrahman.jpg`
  (portrait orientation works best; it is cropped to a 3:4 frame).
- **Update the site URL after deploying:** set `profile.siteUrl` to your
  real Vercel URL so Open Graph links and the sitemap are correct.

## Contact form

The form is real, with two modes:

1. **Default (no setup):** submitting opens the visitor's email app with a
   pre-filled message addressed to `abdokhater2000@gmail.com`. The button is
   labelled "Send via Email App" so visitors know exactly what happens.
2. **Optional Formspree:** create a free form at
   [formspree.io](https://formspree.io), then set the environment variable
   `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id`
   (locally in a `.env.local` file — see `.env.example` — and in Vercel's
   project settings for production). The form then sends directly without
   opening an email app.

## Push to GitHub

Create a new **empty** repository on GitHub (e.g. `abdelrahman-portfolio` —
do not initialise it with a README), then in the project folder:

```powershell
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/abdoahmed2004/abdelrahman-portfolio.git
git push -u origin main
```

(If this folder already contains a `.git` directory with an initial commit,
skip `git init` / `git add` / `git commit` and just add the remote and push.)

## Deploy free on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up / log in with your
   GitHub account (the free **Hobby** plan is enough — check current plan
   eligibility and limits on Vercel's pricing page).
2. Click **Add New… → Project** and **Import** the
   `abdelrahman-portfolio` GitHub repository.
3. Vercel auto-detects the framework preset **Next.js**. Leave the build
   settings at their defaults:
   - Build command: `next build` (default)
   - Output directory: default
   - Install command: `npm install` (default)
4. **Environment variables:** none are required. (Only add
   `NEXT_PUBLIC_FORMSPREE_ENDPOINT` if you set up Formspree.)
5. Click **Deploy**. After about a minute you get a free public URL like
   `https://abdelrahman-portfolio.vercel.app`.
6. Open the URL and check every section, the CV download, and the contact
   form.
7. Update `profile.siteUrl` in `src/data/portfolio.ts` to the real URL,
   commit and push (see below).

**Automatic deployments:** once connected, every `git push` to the `main`
branch triggers a new production deployment on Vercel automatically.
Pushes to other branches create preview deployments with their own URLs.

To publish an update later:

```powershell
git add .
git commit -m "Describe your change"
git push
```

Do not buy a domain or subscribe to a paid plan unless you decide you need
one — the free `*.vercel.app` domain works fine to start.

> **Hobby plan caveat:** Vercel's free Hobby plan is intended for personal,
> non-commercial use. A portfolio that advertises freelance services can be
> read as commercial use, so check Vercel's current fair-use guidelines
> before relying on Hobby long-term. Free alternatives that allow this use
> include **Cloudflare Pages** and **Netlify**: connect the same GitHub
> repository, framework preset Next.js, build command `npm run build`,
> and deploy — pushes then auto-deploy the same way. No code changes are
> needed to switch hosts.

## ⚠️ Confirm before publishing

These items were **deliberately left off the public site** because the exact
details are not yet confirmed. Confirm them first, then add them to
`src/data/portfolio.ts` if accurate:

- **CodeAlpha App Development Internship** — confirm exact participation,
  role and dates before listing it as an internship.
- **AlexBank internship** — acceptance is not the same as a completed
  internship; only publish once actually completed, with correct dates.
- **Login Code — Software Engineer / Mobile Developer** — confirm exact role
  title and dates before publishing.
- **Full-Stack Management System project** — not shown as a completed
  project; add it only once the implementation is actually finished
  (or mark it clearly as "In Progress").

## ⚠️ Discrepancies to confirm in the CVs

The three CV versions disagree on a few facts. The site currently uses the
values from the portfolio brief; please confirm which are correct and make
the CVs consistent:

- **Location:** Aswan (portfolio brief) vs Cairo (some CV variants).
  Site currently says **Aswan, Egypt**.
- **GPA:** 3.74/4.00 (brief) vs 3.75 in two CVs. Site currently says **3.74**.
- **Degree title:** Software Engineering (brief) vs Computer Science in two
  CVs. Site currently says **Bachelor of Software Engineering, Software
  Engineering Department, AAST (2022–2026)**.
- **LinkedIn URL:** CVs contain a `YOUR-LINKEDIN` placeholder. Add the real
  URL to `profile.linkedin` in `src/data/portfolio.ts` (and fix the CVs).
- **Phone number:** intentionally **not published** on the website.

## Tech stack versions

- Next.js 16.5.3 (App Router, Turbopack build)
- React 19.3.1
- TypeScript ~6.0.3 (pinned: `eslint-config-next` 16.5 supports
  TypeScript `<6.1`)
- Tailwind CSS 4.3.5 (`@import "tailwindcss"` + `@tailwindcss/postcss`)
- lucide-react 1.96.0
- ESLint 9.39.5 (ESLint 10 is not yet supported by `eslint-config-next`'s
  bundled plugins)
