const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildHtml({ name, email, phone, message }) {
  return `
    <h2>New Website Inquiry — Ekalavya Prima</h2>
    <table cellpadding="8" cellspacing="0" style="border-collapse:collapse">
      <tr><td><strong>Name / Company</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
      <tr><td><strong>Message</strong></td><td>${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr>
    </table>
  `;
}

function getTransports() {
  const host = (process.env.SMTP_HOST || '').trim();
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();

  if (!host || !user || !pass) {
    return [];
  }

  const configuredPort = Number((process.env.SMTP_PORT || '').trim());
  const ports = configuredPort ? [configuredPort] : [465, 587];

  return [...new Set(ports)].map((port) => ({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    tls: { minVersion: 'TLSv1.2' },
    ...(port === 587 ? { requireTLS: true } : {}),
  }));
}

async function sendViaSmtp(mailOptions) {
  const transports = getTransports();
  if (!transports.length) {
    return false;
  }

  let lastError;
  for (const config of transports) {
    try {
      const transporter = nodemailer.createTransport(config);
      await transporter.sendMail(mailOptions);
      return true;
    } catch (err) {
      lastError = err;
      console.error(`SMTP failed on port ${config.port}:`, err.message);
    }
  }

  throw lastError;
}

async function sendViaResend(mailOptions) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: mailOptions.from,
      to: mailOptions.to,
      cc: mailOptions.cc,
      reply_to: mailOptions.replyTo,
      subject: mailOptions.subject,
      html: mailOptions.html,
    }),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.message || 'Resend request failed');
  }

  return true;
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
    const smtpUser = (process.env.SMTP_USER || to).trim();
    const from = (process.env.CONTACT_FROM || `Ekalavya Prima <${smtpUser}>`).trim();
    const html = buildHtml({ name, email, phone, message });

    const mailOptions = {
      from,
      to: [to],
      cc: [cc],
      replyTo: email,
      subject: 'New Website Inquiry — Ekalavya Prima',
      html,
    };

    const hasSmtp = getTransports().length > 0;
    const hasResend = Boolean((process.env.RESEND_API_KEY || '').trim());

    if (!hasSmtp && !hasResend) {
      return res.status(500).json({
        error: 'Unable to send message right now. Please email hugo.saptosadewo@ekalavyaprima.com directly.',
      });
    }

    if (hasSmtp) {
      try {
        await sendViaSmtp(mailOptions);
        return res.status(200).json({ ok: true });
      } catch (smtpErr) {
        console.error('All SMTP attempts failed:', smtpErr);
        if (!hasResend) {
          throw smtpErr;
        }
      }
    }

    await sendViaResend(mailOptions);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      error: 'Failed to send message. Please try again later or email hugo.saptosadewo@ekalavyaprima.com directly.',
    });
  }
};
