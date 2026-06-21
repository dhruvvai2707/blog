# Dhruv — Essays & Case Notes

Your personal blog. Two streams: **Legal** (the focus) and **Personal** (books / life),
colour-coded throughout. Each article is a single Markdown file — add one, and it
publishes itself. Free to host.

---

## Publishing it (no coding tools needed — you can do all of this in a browser)

You do **not** need to install anything on your computer. GitHub + Netlify build the
site in the cloud for free.

1. **Make a GitHub account** at github.com (free), then create a **new repository**.
2. **Upload these files.** On the empty repo page click *uploading an existing file*,
   then drag in everything from this folder **except** `node_modules` and `dist`
   (they aren't included here anyway — they get rebuilt automatically). Commit.
3. **Connect Netlify.** Go to netlify.com (free), sign in with GitHub →
   *Add new site* → *Import an existing project* → pick your repo. Netlify reads the
   included `netlify.toml`, so the build settings fill in automatically. Click deploy.
4. A minute later you have a live site at something like `your-name.netlify.app`.

That's it. Every time you change a file on GitHub, Netlify rebuilds the site for you.

## Adding an article (works from your phone)

1. On GitHub, open the folder `src/pages/articles/`.
2. *Add file → Create new file*. Name it `something-memorable.md`
   (the filename becomes the web address).
3. Paste the block from **`article-template.md`** (in this folder), write your piece
   in Markdown below the dashes, set `category:` to `legal` or `personal`, and commit.
4. Netlify rebuilds in ~1 minute and it's live. No laptop required.

## Making it yours (5-minute edits)

- **Your name / wordmark:** `src/layouts/Base.astro` — the `siteTitle` value and the
  `<a class="wordmark">` and footer text.
- **Home headline & intro:** `src/pages/index.astro`.
- **About page & your email:** `src/pages/about.astro`.
- **Colours:** the two stream colours live at the top of `src/layouts/Base.astro`
  (`--legal` oxblood, `--personal` teal). Change those two lines to recolour everything.

## A custom domain (optional, ~$12/year)

When you're ready for `yourname.com` instead of `.netlify.app`: buy a domain
(Cloudflare or Namecheap are cheap), then in Netlify → *Domain settings* → add it.
Update the `site:` line in `astro.config.mjs` to match. Nothing else changes.

## Running it locally (only if you're at a laptop with Node.js)

```
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # production build into /dist
```

---

The three articles already in `src/pages/articles/` are samples — keep them as
formatting references, edit them, or delete them once you've added your own.
