import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { valid: false, error: 'Please provide a valid name (2–120 characters).' };
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }
  if (subject.length < 3 || subject.length > 200) {
    return { valid: false, error: 'Please provide a valid subject (3–200 characters).' };
  }
  if (message.length < 10 || message.length > 5000) {
    return { valid: false, error: 'Please provide a message (10–5000 characters).' };
  }

  return { valid: true, data: { name, email, subject, message } };
}

/**
 * Shared contact delivery handler used by both Express (`server/index.js`)
 * and Vercel serverless (`api/contact.js`).
 */
export async function processContactSubmission(body) {
  const validation = validateContactPayload(body);
  if (!validation.valid) {
    return { status: 400, payload: { ok: false, error: validation.error } };
  }

  const { name, email, subject, message } = validation.data;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'pragadeash@gmail.com';
  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT || process.env.VITE_FORMSPREE_ENDPOINT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  // Option 1: Forward through Formspree if configured
  if (formspreeEndpoint) {
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        subject,
        _subject: `[Portfolio] ${subject}`,
        message,
      }),
    });

    if (!res.ok) {
      return {
        status: 502,
        payload: { ok: false, error: 'Formspree rejected the message submission.' },
      };
    }

    return {
      status: 200,
      payload: { ok: true, provider: 'formspree', message: 'Message delivered via Formspree.' },
    };
  }

  // Option 2: Direct SMTP delivery via Nodemailer (e.g. Gmail App Password)
  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New message from your portfolio:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#050505; color:#ffffff; padding:24px; border-radius:12px;">
          <h2 style="color:#FF2638; margin:0 0 12px;">New Portfolio Contact Message</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border-color:#222; margin:16px 0;" />
          <p style="white-space:pre-wrap; line-height:1.6;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return {
      status: 200,
      payload: { ok: true, provider: 'smtp', message: 'Email sent successfully.' },
    };
  }

  return {
    status: 503,
    payload: {
      ok: false,
      error:
        'Email delivery is not configured yet. Add EmailJS keys (VITE_EMAILJS_*), Formspree endpoint (VITE_FORMSPREE_ENDPOINT), or SMTP credentials (SMTP_USER & SMTP_PASS) in your .env file.',
    },
  };
}
