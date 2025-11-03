import express from 'express';
import cors from 'cors';
import sgMail from '@sendgrid/mail';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Load .env in development (if present)
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// in-memory map for OTPs: email -> { code, expiresAt }
const otps = new Map();

// configure sendgrid if available
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  console.log('SendGrid configured');
}

// helper: send email via SendGrid, Gmail (env) or generic SMTP
async function sendEmail({ to, subject, text, html }) {
  // Prefer SendGrid if configured
  if (process.env.SENDGRID_API_KEY) {
    const msg = {
      to,
      from: process.env.SENDGRID_FROM || 'HelpHive <no-reply@helphive.local>',
      subject,
      text,
      html
    };
    await sgMail.send(msg);
    return;
  }

  // Gmail via env vars (recommended: use app password)
  if (process.env.GMAIL_USER && process.env.GMAIL_PASS) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
      }
    });
    await transporter.sendMail({ from: process.env.GMAIL_USER, to, subject, text, html });
    return;
  }

  // Fallback to generic SMTP if provided
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    await transporter.sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to, subject, text, html });
    return;
  }

  // If none configured, throw so callers can handle
  throw new Error('No email provider configured. Set SENDGRID_API_KEY or GMAIL_USER/GMAIL_PASS or SMTP_* env vars.');
}

app.post('/api/send-otp', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email' });
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 1000 * 60 * 5;
    otps.set(email.toLowerCase(), { code, expiresAt });

    const subject = 'Your HelpHive OTP';
    const text = `Your OTP code is ${code}. It expires in 5 minutes.`;
    const html = `<p>Your OTP code is <strong>${code}</strong>. It expires in 5 minutes.</p>`;

    try {
      await sendEmail({ to: email, subject, text, html });
      // if provider works, don't return the code in production
      if (process.env.NODE_ENV === 'production') {
        return res.json({ success: true });
      }
      return res.json({ success: true, code });
    } catch (e) {
      console.error('Email send failed:', e.message);
      // If email sending failed but we're in development, still return code for testing
      if (process.env.NODE_ENV !== 'production') {
        return res.json({ success: true, code, warning: 'Email send failed, returned for dev' });
      }
      return res.status(500).json({ success: false, message: 'Failed to send email' });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post('/api/verify-otp', (req, res) => {
  try {
    const { email, code } = req.body || {};
    if (!email || !code) return res.status(400).json({ success: false, message: 'Missing params' });
    const entry = otps.get(email.toLowerCase());
    if (!entry) return res.json({ success: false, message: 'OTP expired or not found' });
    if (entry.expiresAt < Date.now()) {
      otps.delete(email.toLowerCase());
      return res.json({ success: false, message: 'OTP expired' });
    }
    if (entry.code !== code.toString()) return res.json({ success: false, message: 'Invalid OTP' });
    otps.delete(email.toLowerCase());
    return res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`Auth server listening on ${PORT}`);
  console.log('ENV provider keys:', {
    hasSendGrid: !!process.env.SENDGRID_API_KEY,
    hasSmtp: !!process.env.SMTP_HOST
  });
});
