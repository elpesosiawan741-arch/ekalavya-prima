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

function normalizeFromAddress(rawFrom) {
  const value = (rawFrom || '').trim();
  const fallbackEmail = (process.env.CONTACT_FROM_EMAIL || 'contact@ekalavyaprima.com').trim();

  if (!value) {
    return `Ekalavya Prima <${fallbackEmail}>`;
  }

  if (value.includes('@')) {
    return value;
  }

  return `${value} <${fallbackEmail}>`;
}

async function sendViaResend({ from, to, cc, replyTo, subject, html }) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured');
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      cc: [cc],
      reply_to: replyTo,
      subject,
      html,
    }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || result.error || 'Resend request failed');
  }

  return result;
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
    const from = normalizeFromAddress(process.env.CONTACT_FROM);
    const html = buildHtml({ name, email, phone, message });

    await sendViaResend({
      from,
      to,
      cc,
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
