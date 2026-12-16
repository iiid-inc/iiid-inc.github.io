# iiid.us

Website for IIID, Inc. Static site, Astro 5 + Tailwind 4, deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
```

Node 20.3+ is enough for Astro 5.

## Editing content

Content is markdown, not HTML. You should not need to touch a `.astro` file to
change what the site says.

| What | Where |
| --- | --- |
| Company name, email, phone, UEI, tagline | `src/config.ts` |
| Nav links | `src/config.ts` |
| Team members | `src/content/people/*.md` |
| Publications | `src/content/publications/*.md` |
| Colors and fonts | `src/styles/global.css` |
| Homepage and science copy | `src/pages/index.astro`, `src/pages/keystone.astro` |

Front matter is validated at build time by `src/content.config.ts`, so a typo in
a field name fails the build rather than silently dropping content.

To add a person: drop a `.md` file in `src/content/people/`, put the photo in
`src/assets/`, set `order` to place them in the list.

To add a publication: drop a `.md` file in `src/content/publications/`. Set
`order` for position, `openAccess: true` for the badge, and `status` to one of
`published`, `in press`, `in proof`, `submitted`.

To host an article PDF (open-access licenses only): put it in `public/papers/` and
add a `PDF` button with `url: /papers/<file>.pdf`.

## Deployment

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and
publishes to GitHub Pages. In the repo settings, Pages source must be set to
**GitHub Actions**.

`public/CNAME` holds the custom domain. Do not delete it — GitHub Pages reads it
on every deploy.

## DNS at Porkbun

Point the domain at Pages with these records, and **leave the MX, SPF, DKIM and
DMARC TXT records alone** — deleting them kills email forwarding on the domain.

```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
CNAME www  iiid-inc.github.io.
```

Verify the current GitHub Pages apex IPs against GitHub's documentation before
entering them; they have changed before.

## Content model

The `people` / `publications` collection layout is adapted from the
[ldqis](https://github.com/ajbarea/ldqis) lab-site template (MIT).
