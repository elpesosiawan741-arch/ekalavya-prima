# Ekalavya Prima

Desktop website for **Ekalavya Prima** — people and organization solutions.

**Building People. Strengthening Organizations.**

## Files

- `index.html` — Home
- `about.html`, `solutions.html`, `programs.html`, `opportunities.html`, `experience.html`, `contact.html`
- `styles.css`, `script.js`
- `api/contact.js` — Vercel serverless email handler
- `assets/` — logos, program posters, client logos, opportunity images

## Local preview

For static pages only:

```bash
npm start
```

For the contact form API locally:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Contact form (serverless)

Submissions are sent via a Vercel serverless function at `/api/contact` using [Resend](https://resend.com).

**Recipients:**
- `hugo.saptosadewo@ekalavyaprima.com` (primary)
- `elpe@ekalavyaprima.com` (CC)

### Vercel environment variables

Add these in your Vercel project settings:

| Variable | Value |
|----------|-------|
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_FROM` | `Ekalavya Prima <contact@ekalavyaprima.com>` (after domain verification) |
| `CONTACT_TO` | `hugo.saptosadewo@ekalavyaprima.com` |
| `CONTACT_CC` | `elpe@ekalavyaprima.com` |

Copy `.env.example` for reference. Verify `ekalavyaprima.com` in Resend before using a custom from address.

## Deployment

Deploy to Vercel with the project root as the output directory. Vercel will automatically deploy the `api/` serverless functions.
