# Astro Site

Personal website and blog, deployed to Netlify at [mleroux.me](https://mleroux.me). Built from Astro's "build a blog" tutorial and expanded with a projects page, resumé page, contact page, and tag-based post browsing.

## Stack

- **Astro 7** — static output only, no SSR adapter, no `output: "server"`
- **Vite 8** — bundled with Astro 7, no `overrides` needed in package.json
- **Tailwind v4** via `@tailwindcss/vite` plugin (no separate Tailwind config file)
- **MDX** via `@astrojs/mdx`
- **TypeScript**, checked via `@astrojs/check`

## Commands

```sh
npm run dev         # start dev server at localhost:4321
npm run build        # astro check && astro build
npm run preview       # preview the production build
npm run check         # prettier --check .
npm run format        # prettier --write .
npm run typecheck      # astro check
```

## Project structure

- `src/pages/` — routes. Notable: `blog/[...page].astro` (paginated index), `posts/[...slug].astro` (individual posts), `tags/` (tag index + per-tag pages), `contact.astro`, `rss.xml.ts`
- `src/blog/` — blog post content
- `src/layouts/` — `BaseLayout.astro`, `MarkdownPostLayout.astro`
- `src/components/` — `Header.astro`, `Navigation.astro`, `Menu.astro`, `BlogPost.astro`, `ProjectCard.astro`, `TagList.astro`, `ContactForm.astro`
- `src/content.config.ts` — content collections config
- `src/styles/` — global CSS, Tailwind `@theme` tokens
- `src/scripts/` — `menu.ts` (mobile nav toggle), `contact-form.ts` (background submit for the contact form)
- `src/utils/`, `src/assets/`

## Key config notes

- `astro.config.mjs` sets `site: "https://mleroux.me"` — required for RSS feed links
- Site is **dark-mode only** (as of 2026-08-03): no theme toggle, no `.dark` class, no `@custom-variant dark`. `ThemeIcon.astro` and `/public/scripts/theme-init.js` were removed. Theme tokens in `global.css`'s `@theme` block hold the former dark-mode values directly as the only defaults.
- Shiki uses a single `theme: "dark-plus"` with `wrap: true` (no `themes: { light, dark }` split, so `defaultColor` is inapplicable and intentionally omitted)

## Contact form

- Uses **Netlify Forms** (added 2026-12-18), not a third-party form service or a Netlify Function
- `ContactForm.astro` is a static form named `contact` with `data-netlify="true"`. Netlify detects it in the built HTML at deploy and injects the hidden `form-name` field, so don't add one by hand
- `contact-form.ts` posts the fields to `/` as `application/x-www-form-urlencoded` (Netlify doesn't accept JSON) and shows sending, success, and error messages in the `#contact-status` element (`role="status"`), with no redirect
- Spam: Netlify's built-in Akismet filter plus a honeypot field (`netlify-honeypot="bot-field"`)
- The `email` field becomes the notification's Reply-To; the hidden `subject` field sets the email subject
- The recipient address is set only in Netlify's dashboard (Forms → Submission notifications) and never appears in the repo
- Submissions only work on a Netlify deploy. Locally, `npm run dev` shows the error message on submit, which is expected

## Deployment

- Host: Netlify
- No `netlify.toml` in the project root
- Build command: `astro build`
- Form detection is enabled in the Netlify dashboard (Forms), which the contact form needs
