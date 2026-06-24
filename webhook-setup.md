# WA Blast Manager Webhook Setup

GitHub Pages can host Privacy Policy, Terms, and Data Deletion pages, but it cannot run a WhatsApp webhook because Meta needs a live HTTPS endpoint that dynamically returns `hub.challenge`.

This repository includes a Vercel-compatible webhook at:

```txt
/api/webhook
```

## Fast setup with Vercel

1. Go to `https://vercel.com/new`.
2. Import this GitHub repository: `Sonofmecury/wa-blast-manager-meta-pages`.
3. Deploy the project.
4. Open the Vercel project settings and add this environment variable:

```txt
WA_BLAST_VERIFY_TOKEN=wa_blast_manager_verify_2026
```

5. Redeploy after adding the environment variable.

Your callback URL will look like:

```txt
https://your-vercel-project.vercel.app/api/webhook
```

## Meta fields

In Meta Developer Dashboard, open:

```txt
WhatsApp > Configuration > Webhooks
```

Use:

```txt
Callback URL: https://your-vercel-project.vercel.app/api/webhook
Verify token: wa_blast_manager_verify_2026
```

After verification succeeds, subscribe to:

```txt
messages
```

## If Meta asks for App Domains

Keep the GitHub Pages domain for the policy pages:

```txt
sonofmecury.github.io
```

If Meta rejects the webhook domain, also add the Vercel domain without `https://`, for example:

```txt
your-vercel-project.vercel.app
```

## What this webhook does

- `GET /api/webhook` verifies the callback URL by returning Meta's challenge.
- `POST /api/webhook` receives WhatsApp webhook payloads and returns `200 OK`.
- The desktop app can still send messages independently through the WhatsApp Cloud API.

