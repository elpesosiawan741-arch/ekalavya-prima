function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const COMPANY = {
  name: 'PT Ekalavya Prima',
  address: 'Jl. Utan Kayu Raya No.66A, RT.13, Utan Kayu Utara, Kec. Matraman, Kota Jakarta Timur, DKI Jakarta 13120',
  website: 'https://www.ekalavyaprima.com',
};

function buildText({ name, email, phone, message }) {
  return [
    'New website inquiry — Ekalavya Prima',
    '',
    `Name / Company: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    '',
    'Message:',
    message,
    '',
    '---',
    'This message was sent from the contact form at ekalavyaprima.com.',
    'Reply directly to the sender using the email address above.',
    '',
    COMPANY.name,
    COMPANY.address,
    COMPANY.website,
  ].join('\n');
}

function buildHtml({ name, email, phone, message }) {
  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#f5f4f6;font-family:Arial,sans-serif;color:#1d1d22">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4f6;padding:24px 12px">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5e3e8;border-radius:12px;overflow:hidden">
          <tr>
            <td style="padding:28px 32px;background:#2A166F;color:#ffffff">
              <p style="margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.85">Website Contact Form</p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700">New inquiry from ${escapeHtml(name)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;width:160px;font-size:13px;color:#666672">Name / Company</td>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;font-size:15px">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;font-size:13px;color:#666672">Email</td>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;font-size:15px"><a href="mailto:${escapeHtml(email)}" style="color:#2A166F">${escapeHtml(email)}</a></td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;font-size:13px;color:#666672">Phone</td>
                  <td style="padding:10px 0;border-bottom:1px solid #eceaf0;font-size:15px">${escapeHtml(phone)}</td>
                </tr>
                <tr>
                  <td style="padding:16px 0 8px;font-size:13px;color:#666672;vertical-align:top">Message</td>
                  <td style="padding:16px 0 8px;font-size:15px;line-height:1.6">${escapeHtml(message).replace(/\n/g, '<br>')}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px;background:#fafafa;border-top:1px solid #eceaf0;font-size:12px;line-height:1.7;color:#666672">
              <p style="margin:0 0 8px">This message was sent from the contact form at <a href="${COMPANY.website}" style="color:#2A166F">${COMPANY.website.replace('https://', '')}</a>. Reply directly to the sender using the email address above.</p>
              <p style="margin:0"><strong>${COMPANY.name}</strong><br>${COMPANY.address}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function normalizeFromAddress(rawFrom) {
  const value = (rawFrom || '').trim();
  const fallbackEmail = (process.env.CONTACT_FROM_EMAIL || 'info@ekalavyaprima.com').trim();

  if (!value) {
    return `Ekalavya Prima <${fallbackEmail}>`;
  }

  if (value.includes('@')) {
    return value;
  }

  return `${value} <${fallbackEmail}>`;
}

async function sendViaResend({ from, to, cc, replyTo, subject, html, text }) {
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
      text,
      tags: [{ name: 'category', value: 'contact-form' }],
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
    const payload = { name: name.trim(), email: email.trim(), phone: phone.trim(), message: message.trim() };
    const subject = `Website inquiry from ${payload.name} — Ekalavya Prima`;

    await sendViaResend({
      from,
      to,
      cc,
      replyTo: payload.email,
      subject,
      html: buildHtml(payload),
      text: buildText(payload),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      error: 'Failed to send message. Please try again later or email hugo.saptosadewo@ekalavyaprima.com directly.',
    });
  }
};
