const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSmtpConfig() {
  const host = (process.env.SMTP_HOST || '').trim();
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  const port = Number((process.env.SMTP_PORT || '465').trim());

  if (!host || !user || !pass) {
    return null;
  }

  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return {
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    tls: { minVersion: 'TLSv1.2' },
    ...(port === 587 ? { requireTLS: true } : {}),
  };
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const smtp = getSmtpConfig();
    if (!smtp) {
      return res.status(500).json({
        error: 'Unable to send message right now. Please email hugo.saptosadewo@ekalavyaprima.com directly.',
      });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { name = '', email = '', phone = '', message = '', _honey = '' } = body;

    if (_honey) {
      return res.status(200).json({ ok: true });
    }

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      return res.status(400).json({ error: 'Please fill in all required fields.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const to = (process.env.CONTACT_TO || 'hugo.saptosadewo@ekalavyaprima.com').trim();
    const cc = (process.env.CONTACT_CC || 'elpe@ekalavyaprima.com').trim();
    const from = (process.env.CONTACT_FROM || `Ekalavya Prima <${smtp.auth.user}>`).trim();

    const html = `
      <h2>New Website Inquiry — Ekalavya Prima</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse">
        <tr><td><strong>Name / Company</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
        <tr><td><strong>Message</strong></td><td>${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr>
      </table>
    `;

    const transporter = nodemailer.createTransport(smtp);
    await transporter.sendMail({
      from,
      to: [to, cc],
      replyTo: email,
      subject: 'New Website Inquiry — Ekalavya Prima',
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      error: 'Failed to send message. Please try again later or email hugo.saptosadewo@ekalavyaprima.com directly.',
    });
  }
};
