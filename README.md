# personal_website

A minimal personal webpage — static HTML/CSS/JS, no build step, no dependencies.
Structure mirrors the simple single-column style of yashpatil.me: name + bio,
social icons, and a projects list with expandable `[info]` detail boxes.

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly in a browser also works.)

## Editing the content

Everything lives in `index.html`. Search for `YOUR` / `example.com` — those are the
placeholder bits to replace:

- **Title / meta / theme color** — top of `<head>`
- **Name + bio** — the `<h1>` and the `.bio` paragraphs
- **Email line** — the `.email` paragraph
- **Social links + [Writing]/[Resume]** — one shared `.socials` row. Brand icons are
  filled circles (GitHub `#24292e`, Twitter `#00aced`, LinkedIn `#007fb1`) like the
  reference site; swap hrefs, remove what you don't want, or add your own. The resume
  link points to `./resume.pdf` — drop your own `resume.pdf` into this folder (or change/remove the link)
- **Projects** — duplicate a `<li class="project">…</li>` block per project. Each has a
  name, a one-line subtitle, and an `[info]` toggle that expands an inline details box
  (link, description paragraphs, image grid). Give each details box a unique
  `id="details-N"` and point the toggle's `aria-controls` at it.
  - Replace `<div class="img-placeholder">image</div>` with
    `<img src="images/your-photo.jpg" alt="…" />` and drop images into an `images/` folder.
- **[info] toggle label** — script.js swaps `[info]` ↔ `[close]` automatically
- **Footer** — `.footer` at the bottom

Re-theme the page via the CSS variables at the top of `styles.css` (`--text`,
`--link`, `--accent`, `--max-width`, …).

## Deploy

It's a static site — host the folder anywhere:

- **GitHub Pages**: push to a repo, enable Pages (deploy from branch, root)
- **Netlify / Vercel / Cloudflare Pages**: "deploy a plain HTML site", no build command,
  publish directory = repo root
- **Any web server**: copy `index.html`, `styles.css`, `script.js`, `favicon.svg` (and
  your `images/`, `resume.pdf`)

## Files

```
index.html   page structure + placeholder content
styles.css   all styling (CSS variables up top)
script.js    [info] expand/collapse + footer year
favicon.svg  placeholder icon — replace with your own
```
