# maxtapp.com

Max Tapp’s personal site, built with React, TypeScript, and Astro. It builds to static HTML and CSS in `dist/`. The site source lives on the `astro-site` branch of `tappmax/maxtapp.com`.

## Edit and preview

Use Node.js 24. Run `npm ci`, `npm run dev`, and open the local URL Astro prints. Run `npm run check` and `npm run build` before publishing.

The site uses Mr Eaves Sans for body text and Mrs Eaves for headings. The Adobe Fonts Web Project should include the regular, italic, bold, and bold italic styles of both families. Set the GitHub Actions repository variable `ADOBE_FONTS_KIT_ID` to its project ID and trigger a build on `astro-site`. For local previews set `PUBLIC_ADOBE_FONTS_KIT_ID` in `.env`. [Mr Eaves Sans](https://fonts.adobe.com/fonts/mr-eaves-sans) · [Mrs Eaves](https://fonts.adobe.com/fonts/mrs-eaves)

## Publish from GitHub

1. Open the [Journal folder on `astro-site`](https://github.com/tappmax/maxtapp.com/tree/astro-site/src/content/journal).
2. Use **Add file → Upload files** to upload a Markdown file with the fields from `starter-template.md`. Give it a permanent filename such as `my-first-post.md`, and set `published: true` when it’s ready.
3. Commit to `astro-site`. The Pages workflow builds and deploys that branch. Open the Actions tab to see the result.

A published `src/content/journal/my-first-post.md` gets `/journal/my-first-post/` plus an RSS and sitemap entry. A project in `src/content/projects/` appears on `/projects/` and gets its own URL. Give it a `githubUrl` and a `downloadUrl` pointing to its GitHub release or installer. Entries default to drafts, and future-dated entries require a build on or after their UTC date. This repository is public, so keep private writing, media, and unreleased binaries on your device until they can be shared. [Uploading files to GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

For a photo post, upload `src/content/journal/post-name/index.md` and the photos in the same folder. Set `slug: post-name` in the Markdown frontmatter, and use standard Markdown such as `![Drum kit ready for rehearsal](./rehearsal.webp)`. Astro bundles these images with the post. Use the same approach under `src/content/studio/` for a clip or recording page. The home page is text-only.

## Choose where media goes

GitHub is the editorial interface. The repository stores website Markdown and public web photos. Draft releases hold media awaiting distribution, and JSON requests record the selected platforms and returned URLs. The site itself stays static.

1. For a website-only post, publish its Markdown and selected web photos. For a social-only release, omit `entry` from the request. For both, add the Markdown and reference its collection and slug in the request.
2. Create a [draft GitHub release](https://github.com/tappmax/maxtapp.com/releases/new) named for the content, with a tag such as `media-first-drum-clip`. Attach the master and any platform-specific cuts. Use **Save draft** to keep the release restricted to collaborators with push access. [GitHub releases API](https://docs.github.com/en/rest/releases/releases)
3. Copy [`publishing/request.template.json`](https://github.com/tappmax/maxtapp.com/blob/astro-site/publishing/request.template.json) into `publishing/requests/<slug>.json`. Keep only the platforms you want, name the matching attachments, and set the title, description, or caption. These requests are public repository files, so commit only metadata you’re comfortable sharing. The Actions summary shows the requested destinations and whether their URLs have been recorded.
4. Until the accounts are connected, post in YouTube or Instagram and paste the returned URL into the corresponding `publishedUrl` field. The next build automatically adds those links to the associated site entry, if there is one.

The request format and website workflow are ready for an independent operator. `npm run content:check` validates the same request files locally and in Actions. The website workflow has no social credentials and does not upload media.

### Connecting the publishing workflow later

Add a separate, manually triggered GitHub Actions workflow with a protected `social-publishing` environment. A dispatch should identify one request, show the destination plan, and require approval before obtaining credentials or uploading. The workflow file must exist on the repository’s default branch for manual dispatch. At setup, choose whether to make `astro-site` the default branch or add the workflow to the current default branch. [Workflow dispatch events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch)

Have the job fetch the named draft-release assets, run only the selected platform adapters, and persist the external video or media ID as soon as a platform accepts an upload. Use the request filename, release tag, and platform as the retry key. Before retrying after an ambiguous response, reconcile with the platform. Record each successful `publishedUrl` independently so a failure on one platform does not repeat another upload. The website reads those recorded URLs at build time. Use a reviewed PR to save results to `astro-site` so the merge triggers the website build.

YouTube needs upload authorization and may restrict uploads from unaudited API projects to private viewing. Instagram needs an eligible professional account, publishing permissions, and media supplied through its supported import or upload method. Keep tokens in the GitHub Actions environment and any temporary hosted media outside the public site build. [YouTube upload API](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) · [Instagram publishing](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/content-publishing/)

## Point maxtapp.com at the new host

The review build uses the GitHub Pages project URL, `https://tappmax.github.io/maxtapp.com/`, with the production domain in canonical tags and indexing disabled. The site build also works at the domain root. The hosting provider can be changed later using the same `dist/` output.

1. Before cutting over, back up WordPress files and its database, export content, and save the current DNS records. Check old URLs you want to preserve. The new site includes redirects for `/portfolio/`, `/works/`, `/work/`, and `/contact/`.
2. Verify domain ownership for GitHub Pages, then add `maxtapp.com` in the repository’s Pages settings. Keep the registration and nameservers at DreamHost. Set repository Actions variable `SITE_BASE_PATH` to `/`, then rerun the latest **Publish website** run on `astro-site` so links work at the domain root. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. In DreamHost, update the web records for the apex and `www` using the records GitHub currently lists. Preserve MX and mail authentication records. If DreamHost requires the DNS Only workflow, confirm the backup and hosting plan before removing its default web records. [DreamHost DNS Only](https://help.dreamhost.com/hc/en-us/articles/360056398191-Setting-your-domain-to-DNS-Only)
4. Verify HTTPS at both domain names, `www` redirection, the site sitemap, and incoming and outgoing domain email. Keep the backup and hosting plan until these checks pass.
