# Ekalavya Prima

Desktop website for **Ekalavya Prima** — people and organization solutions.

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
| `CONTACT_FROM` | `Ekalavya Prima <contact@ekalavyaprima.com>` |
| `CONTACT_TO` | `hugo.saptosadewo@ekalavyaprima.com` |
| `CONTACT_CC` | `elpe@ekalavyaprima.com` |

5. Redeploy the project

### Testing before domain verification

Use `CONTACT_FROM=Ekalavya Prima <onboarding@resend.dev>` — Resend only allows sending to your own verified email until the domain is verified.

## Local preview

```bash
npm run dev
```

## Deployment

Deploy to Vercel. Static HTML is served from the project root; `api/contact.js` runs as a serverless function.
