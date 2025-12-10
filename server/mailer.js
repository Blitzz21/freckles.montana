import http from 'node:http';
import { randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.MAIL_PORT || 5001);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const MAX_BODY_BYTES = 7 * 1024 * 1024; // ~7MB to allow a 5MB base64 attachment

function buildTransport() {
  const { SMTP_URL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, SMTP_SERVICE } = process.env;

  if (!SMTP_URL && !SMTP_HOST) {
    throw new Error('MAILER: Missing SMTP_URL or SMTP_HOST in environment.');
  }

  const transportConfig = SMTP_URL || {
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true' || Number(SMTP_PORT) === 465,
    service: SMTP_SERVICE,
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    pool: true,
    disableFileAccess: true,
    disableUrlAccess: true,
  };

  return nodemailer.createTransport(transportConfig);
}

const transporterPromise = (async () => {
  const transporter = buildTransport();
  await transporter.verify();
  return transporter;
})();

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function sanitize(value) {
  return typeof value === 'string' ? value.trim().slice(0, 800) : '';
}

function escapeHtml(value) {
  return sanitize(value).replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] || ch
  ));
}

function validateQuote(payload) {
  const errors = {};
  if (!sanitize(payload.name)) errors.name = 'Name is required';
  const email = sanitize(payload.email);
  if (!email) errors.email = 'Email is required';
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Email is invalid';
  if (!sanitize(payload.garmentType)) errors.garmentType = 'Garment type is required';
  const qty = Number(payload.quantity);
  if (!Number.isFinite(qty) || qty <= 0) errors.quantity = 'Quantity must be a positive number';

  if (payload.attachment) {
    const { content, filename, mimeType } = payload.attachment;
    if (typeof content !== 'string' || content.length === 0) {
      errors.attachment = 'Attachment content missing';
    } else if (Buffer.byteLength(content, 'base64') > 5 * 1024 * 1024) {
      errors.attachment = 'Attachment exceeds 5MB';
    }
    if (filename && filename.length > 200) errors.attachment = 'Attachment filename too long';
    if (mimeType && mimeType.length > 200) errors.attachment = 'Attachment type invalid';
  }

  return errors;
}

function buildMessage(payload) {
  const name = sanitize(payload.name);
  const business = sanitize(payload.business);
  const email = sanitize(payload.email);
  const phone = sanitize(payload.phone);
  const decorationType = sanitize(payload.decorationType);
  const garmentType = sanitize(payload.garmentType);
  const quantity = sanitize(String(payload.quantity));
  const dueDate = sanitize(payload.dueDate);
  const notes = sanitize(payload.notes);

  const lines = [
    `Name: ${name}`,
    business && `Business: ${business}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    decorationType && `Decoration: ${decorationType}`,
    `Garment: ${garmentType}`,
    `Quantity: ${quantity}`,
    dueDate && `Due Date: ${dueDate}`,
    notes && `Notes: ${notes}`,
  ].filter(Boolean);

  const text = lines.join('\n');

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    ${business ? `<p><strong>Business:</strong> ${escapeHtml(business)}</p>` : ''}
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
    ${decorationType ? `<p><strong>Decoration:</strong> ${escapeHtml(decorationType)}</p>` : ''}
    <p><strong>Garment:</strong> ${escapeHtml(garmentType)}</p>
    <p><strong>Quantity:</strong> ${escapeHtml(quantity)}</p>
    ${dueDate ? `<p><strong>Due Date:</strong> ${escapeHtml(dueDate)}</p>` : ''}
    ${notes ? `<p><strong>Notes:</strong><br>${escapeHtml(notes)}</p>` : ''}
  `;

  const attachment = payload.attachment ? [{
    filename: payload.attachment.filename || 'artwork',
    content: Buffer.from(payload.attachment.content, 'base64'),
    contentType: payload.attachment.mimeType || 'application/octet-stream',
    encoding: 'base64',
  }] : undefined;

  const fromAddress = sanitize(process.env.MAIL_FROM || process.env.SMTP_USER || '');
  const toAddress = sanitize(process.env.MAIL_TO || fromAddress);

  if (!fromAddress || !toAddress) {
    throw new Error('MAILER: MAIL_FROM/SMTP_USER and MAIL_TO environment variables are required.');
  }

  return {
    envelope: { from: fromAddress, to: toAddress },
    from: fromAddress,
    to: toAddress,
    replyTo: email,
    subject: `Quote request from ${name || 'customer'} (${garmentType || 'unspecified'})`,
    text,
    html,
    attachments: attachment,
    messageId: `<quote-${randomUUID()}@${process.env.MAIL_DOMAIN || 'quotes.local'}>`,
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}

const server = http.createServer(async (req, res) => {
  try {
    setCors(res);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      return res.end();
    }

    if (req.method === 'GET' && req.url === '/healthz') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok' }));
    }

    if (req.method === 'POST' && (req.url === '/api/quote' || req.url === '/api/quote/')) {
      const rawBody = await readBody(req);
      let payload = {};
      try {
        payload = rawBody ? JSON.parse(rawBody) : {};
      } catch (parseErr) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
      const errors = validateQuote(payload);
      if (Object.keys(errors).length) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ errors }));
      }

      const transporter = await transporterPromise;
      const info = await transporter.sendMail(buildMessage(payload));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ messageId: info.messageId }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  } catch (error) {
    const statusCode = error.statusCode || 500;
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Unable to send quote right now.' }));
    console.error('[MAILER] Error handling request:', error);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[MAILER] Listening on ${PORT}`);
});

