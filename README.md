# Ekalavya Prima

Desktop website for **Ekalavya Prima** — people and organization solutions.

**Building People. Strengthening Organizations.**

## Contact form (serverless)

Submissions are sent via a Vercel serverless function at `/api/contact` using **Hostinger SMTP**.

**Recipients:**
- `hugo.saptosadewo@ekalavyaprima.com` (primary)
- `elpe@ekalavyaprima.com` (CC)

### Vercel environment variables

Add these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Variable | Example value |
|----------|---------------|
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `hugo.saptosadewo@ekalavyaprima.com` |
| `SMTP_PASS` | Your Hostinger email password |
| `CONTACT_FROM` | `Ekalavya Prima <hugo.saptosadewo@ekalavyaprima.com>` |
| `CONTACT_TO` | `hugo.saptosadewo@ekalavyaprima.com` |
| `CONTACT_CC` | `elpe@ekalavyaprima.com` |

Copy `.env.example` for reference. Use an email account that exists in your Hostinger panel.

## Local preview

```bash
npm run dev
```

## Deployment

Deploy to Vercel. Static HTML is served from the project root; `api/contact.js` runs as a serverless function.
