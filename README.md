# Karl Boma — Data Science Portfolio

A modern, minimal personal portfolio built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Prerequisites

- Node.js 18 or higher
- npm (or yarn / pnpm)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Swapping In Your Real Content

All placeholder content lives in the component files under `/components`. Here's where to find each piece:

### Name
Search and replace `Karl Boma` across:
- `components/Nav.tsx` — logo text
- `components/Hero.tsx` — headline
- `app/layout.tsx` — page `<title>`
- `components/Contact.tsx` — footer and email handle

### Photo
1. Drop your photo (e.g. `photo.jpg`) into the `public/` folder.
2. In `components/About.tsx`, replace the placeholder `<div>` with:
   ```tsx
   import Image from 'next/image'
   // ...
   <Image
     src="/photo.jpg"
     alt="Your Name"
     width={240}
     height={280}
     className="rounded-2xl object-cover"
   />
   ```

### Contact Links
In `components/Contact.tsx`, update the `socials` array with your real GitHub, LinkedIn, and email URLs.

### Resume PDF
1. Add your resume to `public/resume.pdf`.
2. In `components/Resume.tsx`, change the Download button's `href` from `"#"` to `"/resume.pdf"`.
   Add `download` and `target="_blank"` attributes if desired.

### Projects
In `components/Projects.tsx`, update the `projects` array. For each card, fill in:
- `title`, `description`, `tag`
- `github` — your GitHub repo URL
- `demo` — live demo URL (or remove the link if none)

### Experience
In `components/Experience.tsx`, update the `experiences` array with your actual roles, dates, org names, and bullet points.

### Education & Certifications
In `components/Resume.tsx`, update the education block fields and the `milestones` array with your own certifications and awards.

### Skills
In `components/Skills.tsx`, edit the `categories` array to add or remove skill pills and adjust category names.

---

## Deploying to Vercel

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository. Vercel will auto-detect Next.js.
4. Click **Deploy** — no configuration needed.
5. Your site will be live at a `*.vercel.app` URL within ~60 seconds.
6. Optionally add a custom domain in the Vercel dashboard under **Settings → Domains**.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework, App Router, SSR |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Scroll animations, hover effects |
| [lucide-react](https://lucide.dev/) | Icon library |
| [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) | Self-hosted Inter font |

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout, font, metadata
│   ├── page.tsx         # Single page — assembles all sections
│   └── globals.css      # Tailwind directives, custom scrollbar
├── components/
│   ├── Nav.tsx          # Fixed frosted-glass navbar
│   ├── Hero.tsx         # Full-viewport hero with gradient headline
│   ├── About.tsx        # Photo placeholder + bio + stats
│   ├── Skills.tsx       # Pill badges grouped by category
│   ├── Experience.tsx   # Vertical timeline
│   ├── Projects.tsx     # 3-column card grid
│   ├── Resume.tsx       # Education + certifications timeline
│   └── Contact.tsx      # Contact form + social links + footer
├── public/              # Static assets (add photo.jpg, resume.pdf here)
└── README.md
```
