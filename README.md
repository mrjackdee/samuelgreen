# Dr. Samuel Green, Jr. Website Rebuild

Production-ready static website for Dr. Samuel Green, Jr. Coaching & Consulting.

## What Was Rebuilt

- Modern Astro site with static HTML output.
- Elevated 2026 design pass with motion, interaction, cinematic hero treatment, and an interactive strategy planner.
- Redesigned pages for Home, Services, Event Design, Transformational Leadership, About, Writing, Contact, and Schedule.
- Legacy route support for `/event-design-1/`, `/services-2/`, `/contact-2/`, and selected legacy blog URLs.
- Local migrated images from the previous Squarespace site.
- SEO metadata, Open Graph tags, canonical URLs, sitemap generation, semantic HTML, and responsive layouts.
- Configurable external booking calendar URL stored in `src/data/site.ts`.
- Non-technical update instructions in `UPDATE_GUIDE.md`.

## Local Development

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Build the production site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Content Editing

Most reusable website content lives in:

```text
src/data/site.ts
```

The scheduling buttons use `bookingUrl` in `src/data/site.ts`. Replace that value with the confirmed live booking calendar before publishing.

Global styling lives in:

```text
src/styles/global.css
```

Migrated original images are stored in:

```text
public/images/source/
```

Optimized website images are stored in:

```text
public/images/optimized/
```

After adding or replacing source images, run:

```bash
npm run optimize:images
```

## Deployment

This site can deploy to Vercel, Netlify, or GitHub Pages.

Recommended: Vercel.

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New Project**.
3. Import the GitHub repository.
4. Use the default Astro settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Add the custom domain `www.samuelgreenjr.com`.

## Verification

Completed checks:

- `npm run optimize:images`
- `npm run build`
- `npm audit --audit-level=moderate`

Audit status: 0 known moderate-or-higher npm vulnerabilities.
