# WA Blast Manager Meta Pages

This folder is a GitHub Pages-ready static site for Meta App Review fields.

## Pages included

- `index.html`
- `privacy.html`
- `terms.html`
- `data-deletion.html`
- `assets/app-icon.svg`

## Recommended GitHub Pages setup

1. Create a new public GitHub repository.
2. Upload all files from this folder to the root of that repository.
3. In GitHub, open `Settings` → `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and the root folder `/`.
6. Save and wait for GitHub Pages to publish.

Your site URL will usually be:

- `https://<your-github-username>.github.io/<repository-name>/`

Then use these Meta fields:

- Privacy Policy URL: `https://<your-github-username>.github.io/<repository-name>/privacy.html`
- Terms of Service URL: `https://<your-github-username>.github.io/<repository-name>/terms.html`
- Data Deletion Instructions URL: `https://<your-github-username>.github.io/<repository-name>/data-deletion.html`

## App Domain

If you use a GitHub Pages URL like:

- `https://yourname.github.io/wa-blast-manager-meta-pages/`

then the domain to enter in Meta is:

- `yourname.github.io`

Do not include `https://` in the App Domains field.

## WhatsApp Webhook

GitHub Pages cannot be used as the WhatsApp callback URL because Meta requires a dynamic HTTPS endpoint that returns `hub.challenge`.

This repo now includes a Vercel-compatible webhook endpoint:

- Callback URL after Vercel deploy: `https://<your-vercel-project>.vercel.app/api/webhook`
- Verify token: `wa_blast_manager_verify_2026`

See `webhook-setup.md` for the deployment steps.
