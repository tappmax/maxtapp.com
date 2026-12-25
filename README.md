# maxtapp.com

Max Tapp’s personal site, built with React, TypeScript, and Astro. It builds to static HTML and CSS in `dist/`. The site source lives on the `astro-site` branch of `tappmax/maxtapp.com`.

## Edit and preview

Use Node.js 24. Run `npm ci`, `npm run dev`, and open the local URL Astro prints. Run `npm run check` and `npm run build` before publishing.

## Publish writing and projects

1. In GitHub, select the `astro-site` branch and open `src/content/journal/`.
2. Use **Add file → Upload files** to upload a Markdown file with the fields from `starter-template.md`. Give it a permanent filename such as `my-first-post.md`, and set `published: true` when it’s ready.
3. Commit to `astro-site`. The Pages workflow builds and deploys that branch. Open the Actions tab to see the result.

A published `src/content/journal/my-first-post.md` gets `/journal/my-first-post/` plus an RSS and sitemap entry. A project in `src/content/projects/` appears on `/projects/` and gets its own URL. Give it a `githubUrl` and a `downloadUrl` pointing to its GitHub release or installer. Entries default to drafts, and future-dated entries require a build on or after their UTC date. This repository is public, so keep private writing, media, and unreleased binaries on your device until they can be shared. [Uploading files to GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

Add your own photos next to the Markdown that uses them and reference them with relative paths and descriptive alt text. The home page is text-only.

## Video publishing

For now, upload the clip to YouTube and Instagram, then add a single Markdown entry in `src/content/studio/` with the published links. The entry gets a permanent page you can share. Larger video files live with the video host.

A future upload pipeline can accept a single approved clip, upload it to each platform, record the returned URLs, and create or update the Studio Markdown entry. The YouTube upload API uses account authorization and can restrict uploads from unaudited API projects to private viewing. Instagram's publishing API requires an eligible professional account and appropriate permissions. [YouTube upload API](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) · [Instagram publishing](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/content-publishing/)

## Point maxtapp.com at the new host

The review build uses the GitHub Pages project URL, `https://tappmax.github.io/maxtapp.com/`, with the production domain in canonical tags and indexing disabled. The site build also works at the domain root. The hosting provider can be changed later using the same `dist/` output.

1. Before cutting over, back up WordPress files and its database, export content, and save the current DNS records. Check old URLs you want to preserve. The new site includes redirects for `/portfolio/`, `/works/`, `/work/`, and `/contact/`.
2. Verify domain ownership for GitHub Pages, then add `maxtapp.com` in the repository’s Pages settings. Keep the registration and nameservers at DreamHost. Set repository Actions variable `SITE_BASE_PATH` to `/`, then run **Publish website** again so links work at the domain root. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. In DreamHost, update the web records for the apex and `www` using the records GitHub currently lists. Preserve MX and mail authentication records. If DreamHost requires the DNS Only workflow, confirm the backup and hosting plan before removing its default web records. [DreamHost DNS Only](https://help.dreamhost.com/hc/en-us/articles/360056398191-Setting-your-domain-to-DNS-Only)
4. Verify HTTPS at both domain names, `www` redirection, the site sitemap, and incoming and outgoing domain email. Keep the backup and hosting plan until these checks pass.
