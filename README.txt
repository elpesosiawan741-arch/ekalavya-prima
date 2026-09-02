EKALAVYA PRIMA — DESKTOP WEBSITE V1

Desktop-only prototype. No mobile optimization is included in this version.

FILES
- index.html
- about.html
- solutions.html
- programs.html
- opportunities.html
- experience.html
- contact.html
- styles.css
- script.js
- assets/

LOCAL PREVIEW
Open index.html in a desktop browser. For best behavior, serve the folder with any static HTTP server.

CONTACT FORM
The contact form posts to /api/contact (Vercel serverless), which sends email via Resend API to hugo.saptosadewo@ekalavyaprima.com with CC to elpe@ekalavyaprima.com. Set RESEND_API_KEY and CONTACT_FROM in Vercel (see .env.example). Hostinger SMTP does not work from Vercel.

CLOUDFLARE PAGES
This folder can be uploaded as a static site. The build command can be left blank and the output directory is the project root. Point ekalavyaprima.com to the deployed Pages project after review.

PROGRAM ASSET NOTE
The final MSDM poster is included. Three earlier program poster uploads were not available as distinct files in the current runtime, so temporary visual placeholders are used. Replace these files in assets/ before production:
- program-interpretasi-placeholder.png
- program-mining-placeholder.png
- program-sampling-placeholder.png
The HTML/CSS does not need to change when replacing them.
