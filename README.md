# Shafiul Naeem Rifat — Portfolio

A Next.js 15 portfolio, exported as static HTML for SEO and fast loading, and deployed on Netlify.

## Edit your content: `data/portfolio.json`

All content lives in **one JSON file**. You never need to touch the code.

| What you want | Where in `portfolio.json` |
|---|---|
| Add a skill | `skills[].items`: add a string, e.g. `"Docker"` |
| Add a skill category | `skills`: add `{ "category": "...", "icon": "server", "items": [...] }` |
| Add a project | `projects`: add `{ "title", "url", "description", "tech": [...], "featured": true/false }` |
| Add a job | `experience`: add a new object at the **top** (newest first) |
| Open-source package | `openSource` |
| Name, bio, socials, photo, CV | `profile` |
| SEO title, description, keywords, domain | `site` |

Skill icons available: `server`, `layout`, `database`, `cloud`, `sparkles`, `layers`, `code`, `globe`, `briefcase`.

The project filter buttons, stats (project count etc.) and the SEO data are all generated from this file automatically.

To replace your photo or CV, overwrite `public/assets/profile.jpg` or `public/assets/Shafiul-Naeem-Rifat-CV.pdf`.

## Update the CV

The CV (`public/assets/Shafiul-Naeem-Rifat-CV.pdf`) is generated from the same `portfolio.json`, styled like the website:

```bash
npm run cv
```

Run it after editing the JSON, then commit the new PDF. It needs Google Chrome installed.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # builds the static site into /out
```

## Deploy to Netlify

1. Push this folder to a GitHub repo.
2. In Netlify, choose **Add new site → Import from Git** and pick the repo.
   `netlify.toml` already sets the build command (`npm run build`) and the publish folder (`out`).
3. After the first deploy, put your real site URL in `site.url` in `portfolio.json`
   (or set a `SITE_URL` environment variable in Netlify). The sitemap, canonical URL and social preview image all use it.

Every time you edit `portfolio.json` and push, Netlify rebuilds the site automatically.

Without GitHub: run `npm run build` and drag the `out` folder onto https://app.netlify.com/drop.

## SEO included

- Server-rendered HTML: all text is in the page source, so Google can read it
- Title, description, keywords, canonical URL
- Open Graph and Twitter cards, with an auto-generated 1200×630 share image (`/opengraph-image`)
- JSON-LD `Person` and `WebSite` structured data (skills, employer, education, social profiles)
- `sitemap.xml`, `robots.txt`, web manifest
- After deploying, submit `https://YOUR-SITE/sitemap.xml` in [Google Search Console](https://search.google.com/search-console)
