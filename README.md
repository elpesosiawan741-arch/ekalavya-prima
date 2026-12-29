# Ekalavya Prima

Website for **Ekalavya Prima** — people and organization solutions.

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Solutions (main services) | `solutions.html` |
| Programs & Careers | `programs.html` |
| About (with clients) | `about.html` |
| Contact (the only page with the form) | `contact.html` |

The Home page opens with a scroll animation of one person going from beginner to expert. Its text and drawings are in `index.html`; `journey.css` and `journey.js` move it.

The illustrations on every page are SVG files in `assets/scenes`, drawn by `node tools/scenes.js`.

`thank-you.html` is shown after the form is sent. The old `/opportunities` and `/experience` addresses redirect in `vercel.json`.

## Contact form

Submissions are sent via `/api/contact` (Vercel serverless) using the [Resend](https://resend.com) email API.

**Why Resend?** Hostinger SMTP is blocked from Vercel's cloud servers, so SMTP cannot send reliably from this setup.

**Recipients:**
- `hugo.saptosadewo@ekalavyaprima.com`
- `elpe@ekalavyaprima.com` (CC)

### Setup (one time)

1. Create a free account at [resend.com](https://resend.com)
2. Add and verify domain `ekalavyaprima.com` (add DNS records in Hostinger)
3. Create an API key
4. In **Vercel → Project → Settings → Environment Variables**, add:

| Variable | Value |
|----------|-------|
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_FROM` | `Ekalavya Prima <info@ekalavyaprima.com>` |
| `CONTACT_TO` | `hugo.saptosadewo@ekalavyaprima.com` |
| `CONTACT_CC` | `elpe@ekalavyaprima.com` |

5. Redeploy the project

### Avoid spam folder (important)

Resend sets up **SPF** and **DKIM** when you verify the domain, but **DMARC is not added automatically**. Missing DMARC is a common reason contact-form emails land in spam.

**Add this DNS record in Hostinger** (Domains → ekalavyaprima.com → DNS):

| Type | Name | Value |
|------|------|-------|
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:info@ekalavyaprima.com` |

Wait 15–30 minutes, then check authentication at [dns.email](https://dns.email) or in the Resend dashboard.

**Also do this once:**
1. Open a test email in spam and click **Not spam** / **Report as safe**
2. Add `info@ekalavyaprima.com` to contacts in Gmail/Outlook
3. Confirm all Resend DNS records in Hostinger match exactly what Resend shows (no old/conflicting SPF records)

After a few days of clean sending, reputation usually improves and inbox placement gets better.

## Local preview

```bash
npm run dev
```

## Deployment

Deploy to Vercel. Static HTML is served from the project root; `api/contact.js` runs as a serverless function.
