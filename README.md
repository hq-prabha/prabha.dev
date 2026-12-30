# prabha.dev

Personal website and technical writing for Prabhakaran, built with Astro 5 and deployed to GitHub Pages.

## Local Development

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Useful commands:

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Build production static site to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro type and content schema checks |

## Publishing Workflow from Obsidian

1. Draft and finish the post in Obsidian.
2. Copy the finished Markdown file to `src/content/posts/<slug>.md` (use a lowercase kebab-case filename; this becomes `/writing/<slug>`).
3. Copy any post images into `public/images/posts/` with URL-safe filenames (no spaces) and reference them as `![Alt text](/images/posts/<filename>)`.
4. Add frontmatter matching `src/content.config.ts` and remove any duplicate top-level `# H1` title (the post layout renders `title` as `<h1>`):

```yaml
---
title: "Post Title"
description: "One concise sentence summarizing the post."
pubDate: 2026-01-15
updatedDate: 2026-01-20 # optional
tags:
  - ai
  - engineering
featured: false
draft: false
---
```

5. Preview locally with `npm run dev`, verify the build with `npm run build`, then commit and push to `main` to deploy automatically.

### Supported Markdown Features

- **Callouts (Obsidian & MkDocs):** Both Obsidian blockquotes (`> [!note] Optional Title`, plus collapsible `> [!tip]-` or `> [!tip]+`) and MkDocs admonitions (`!!! note "Optional Title"`, plus collapsible `??? tip` or `???+ tip`). Supported types include `note`, `abstract`, `info`, `tip`, `success`, `question`, `warning`, `danger`, `example`, and `quote`.
- **Highlights:** Wrap text with double equals, such as `==highlighted phrase==`.
- **Mermaid diagrams:** Standard fenced `` ```mermaid `` code blocks.
- **KaTeX math:** Inline math with `$...$` and display math with `$$...$$`.
- **Expressive Code:** Fenced code blocks with syntax highlighting (`github-light` and `github-dark-dimmed` themes matching light/dark mode), copy buttons, titles, and line highlights.

## One-Time GitHub Pages Cutover Checklist

Follow these steps once to switch `prabha.dev` from the legacy MkDocs repo to this standalone Astro repo:

- [ ] Create a new **public** GitHub repository named `prabha-git/prabha.dev` (leave it empty without README or `.gitignore`).
- [ ] Review changes locally, commit all files (including `package-lock.json`), add the remote, and push `main`:
  ```bash
  git remote add origin git@github.com:prabha-git/prabha.dev.git
  git push -u origin main
  ```
- [ ] In `prabha-git/prabha.dev` on GitHub, open **Settings > Pages**, set **Build and deployment > Source** to **GitHub Actions**, and verify the **Deploy to GitHub Pages** workflow finishes cleanly.
- [ ] In the legacy `prabha-git/prabha-git.github.io` repository, open **Settings > Pages** and remove the custom domain `prabha.dev`.
- [ ] Back in `prabha-git/prabha.dev` **Settings > Pages**, set **Custom domain** to `prabha.dev`, wait for DNS verification and certificate provisioning, and enable **Enforce HTTPS** (`public/CNAME` preserves the domain on future deploys).
