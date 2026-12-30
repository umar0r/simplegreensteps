# Simple Green Steps blog

Posts are Markdown files. Pushing to `main` rebuilds and publishes the site on GitHub Pages.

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

`tags`, `image` and `imageAlt` are optional. Add `draft: true` to keep a post off the live site (it is still visible in the repository if that is public).

## First-time setup

1. In **Settings > Pages**, set **Source** to **GitHub Actions**.
2. In **Actions > Publish blog**, choose **Run workflow**.

## Connect simplegreensteps.com

1. In **Settings > Pages**, enter `simplegreensteps.com` under **Custom domain**.
2. At your domain registrar, remove old `A`, `AAAA` or `CNAME` records for `@` and `www`, leaving email (`MX`, `TXT`) records alone. Then add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-GITHUB-USERNAME.github.io |

3. When the DNS check passes, tick **Enforce HTTPS**.
4. Run the **Publish blog** workflow again, so links use the new address.

## Run it on your computer

Needs Node 20 or later. Run `npm install`, then `npm start`. Drafts are shown.

## Amazon fee checker

`tools/amazon-fees/index.html` is a standalone calculator, published at `/amazon-fees/`. Nothing on the blog links to it and it asks search engines not to list it, but anyone with the address can open it. To update Amazon's fees, edit the block marked `RATES` in that file.

## Change things

- Name and tagline: `src/_data/site.js`
- About page: `src/about.md`
- Colours and layout: `src/style.css`
