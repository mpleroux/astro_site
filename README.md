# Astro Site

My personal website, built with Astro. It includes a blog, web development projects, a resume, and a contact form, with a photo gallery planned. I used Astro's excellent [build a blog](https://docs.astro.build/en/tutorial/0-introduction/) tutorial as a starting point.

Live demo: [mleroux.me](https://mleroux.me/)

## Features

- Responsive design with mobile dropdown menu
- Dark theme throughout
- Tailwind CSS utility classes handle almost all styling
- SVG icons for social links
- Simple blog:
    - Markdown and MDX posts
    - Pagination
    - Tags
    - Code snippet styling
    - RSS feed
    - List of all blog posts
- Projects page featuring GitHub repos and live versions
- Resume
- Contact form:
    - Submits in the background and shows status messages on the page
    - Spam protection with a honeypot field and Netlify's spam filter
    - Recipient email address kept out of the repo

## Tech Stack

| Service | Description |
| -------- | ----------- |
| [Astro](https://astro.build/) | Lightweight web framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-checked scripts and components |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Netlify](https://www.netlify.com/) | Hosting and contact form submissions (Netlify Forms) |

## Improvements

- [ ] Custom photo gallery

## Run locally

Clone the repo, run two `npm` commands in the project directory, and visit [localhost:4321](http://localhost:4321).

```sh
npm install
npm run dev
```

The contact form only accepts submissions on a Netlify deploy. Locally it shows an error message when submitted.

## Screenshot

<img src="./public/screenshot.png" width="400" alt="Screenshot of Astro Site">
