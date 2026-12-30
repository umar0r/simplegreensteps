# Simple Green Steps blog

Posts are Markdown files. Pushing to `main` rebuilds and publishes the site on DigitalOcean App Platform.

## Write a post

Add a file to `src/posts` named `YYYY-MM-DD-your-post-name.md`. On GitHub's website, use **Add file > Create new file**. It will be published at `/your-post-name/`.

```
---
title: Your title
description: One sentence for the post list and search results.
date: 2027-01-05
tags: [Kitchen, Saving water]
image: /images/photo.jpg
imageAlt: What the photo shows
---

Your post goes here.
```

`tags`, `image` and `imageAlt` are optional. Add `draft: true` to keep a post off the live site.

## First-time setup (DigitalOcean App Platform)

1. Choose **Create > App Platform**, connect GitHub and pick this repository, branch `main`. Leave **Autodeploy** on.
2. Make sure the component type is **Static Site** (a Web Service is paid).
3. Set the build command to `npm run build` and the output directory to `_site`.
4. Check the plan shows $0, then create the app.

## Connect simplegreensteps.com

1. In the app's **Settings > Domains**, add `simplegreensteps.com` and `www.simplegreensteps.com`.
2. Add the DNS records it shows you at your domain registrar, replacing any old website records for `@` and `www`. Leave email records (`MX`, `TXT` and mail `CNAME`s) alone.

## Run it on your computer

Needs Node 22. Run `npm install`, then `npm start`. Drafts are shown.

## Change things

- Name and tagline: `src/_data/site.js`
- About page: `src/about.md`
- Colours and layout: `src/style.css`
