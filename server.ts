import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';
import { db, initDatabase } from './server/db.ts';

initDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '6mb' }));

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapService(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    shortDescription: String(row.short_description),
    overview: String(row.overview),
    imageUrl: String(row.image_url),
    features: safeJsonParse<string[]>(String(row.features_json || '[]'), []),
    benefits: safeJsonParse<string[]>(String(row.benefits_json || '[]'), []),
    processSteps: safeJsonParse<{ title: string; description: string }[]>(
      String(row.process_json || '[]'),
      []
    ),
    faqs: safeJsonParse<{ question: string; answer: string }[]>(
      String(row.faqs_json || '[]'),
      []
    ),
    priceNote: String(row.price_note || ''),
    published: Boolean(row.published),
    sortOrder: Number(row.sort_order || 0),
  };
}

function mapProject(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    vehicleMake: String(row.vehicle_make),
    summary: String(row.summary),
    scope: String(row.scope),
    imageUrl: String(row.image_url),
    gallery: safeJsonParse<string[]>(String(row.gallery_json || '[]'), []),
    beforeImageUrl: String(row.before_image_url || ''),
    afterImageUrl: String(row.after_image_url || ''),
    servicesInvolved: safeJsonParse<string[]>(
      String(row.services_involved_json || '[]'),
      []
    ),
    completedDate: String(row.completed_date || ''),
    published: Boolean(row.published),
    sortOrder: Number(row.sort_order || 0),
  };
}

function mapSlide(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    eyebrow: String(row.eyebrow),
    headline: String(row.headline),
    highlightWord: String(row.highlight_word),
    description: String(row.description),
    primaryCtaLabel: String(row.primary_cta_label),
    primaryCtaHref: String(row.primary_cta_href),
    secondaryCtaLabel: String(row.secondary_cta_label),
    secondaryCtaHref: String(row.secondary_cta_href),
    imageUrl: String(row.image_url),
    sortOrder: Number(row.sort_order || 0),
    published: Boolean(row.published),
  };
}

function mapTestimonial(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    customerName: String(row.customer_name),
    vehicle: String(row.vehicle),
    rating: Number(row.rating),
    reviewText: String(row.review_text),
    imageUrl: String(row.image_url || ''),
    serviceSlug: String(row.service_slug || ''),
    published: Boolean(row.published),
  };
}

function mapFaq(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    question: String(row.question),
    answer: String(row.answer),
    category: String(row.category),
    sortOrder: Number(row.sort_order || 0),
    published: Boolean(row.published),
  };
}

function getSettings() {
  const row = db
    .prepare('SELECT value FROM site_settings WHERE key = ?')
    .get('public_settings') as { value: string } | undefined;
  return row ? safeJsonParse(row.value, {}) : {};
}

// ================= PUBLIC API ROUTES =================

app.get('/api/bootstrap', (_req, res) => {
  const settings = getSettings();
  const heroSlides = db
    .prepare('SELECT * FROM hero_slides WHERE published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map((r) => mapSlide(r as Record<string, unknown>));
  const services = db
    .prepare('SELECT * FROM services WHERE published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map((r) => mapService(r as Record<string, unknown>));
  const projects = db
    .prepare('SELECT * FROM projects WHERE published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map((r) => mapProject(r as Record<string, unknown>));
  const testimonials = db
    .prepare('SELECT * FROM testimonials WHERE published = 1 ORDER BY id DESC')
    .all()
    .map((r) => mapTestimonial(r as Record<string, unknown>));
  const faqs = db
    .prepare('SELECT * FROM faqs WHERE published = 1 ORDER BY sort_order ASC, id ASC')
    .all()
    .map((r) => mapFaq(r as Record<string, unknown>));

  res.json({ settings, heroSlides, services, projects, testimonials, faqs });
});

app.get('/api/appointments/availability', (req, res) => {
  const date = typeof req.query.date === 'string' ? req.query.date.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    res.status(400).json({ error: 'Invalid date format. Expected YYYY-MM-DD.' });
    return;
  }
  const settings = getSettings() as { availableTimeSlots?: string[] };
  const allSlots = Array.isArray(settings.availableTimeSlots)
    ? settings.availableTimeSlots
    : ['10:00 AM', '11:30 AM', '01:00 PM', '03:00 PM', '04:30 PM', '06:00 PM'];

  const rows = db
    .prepare(
      "SELECT appointment_time FROM appointments WHERE appointment_date = ? AND status != 'Cancelled'"
    )
    .all(date) as { appointment_time: string }[];
  const booked = new Set(rows.map((r) => r.appointment_time));
  res.json({
    date,
    slots: allSlots.map((slot) => ({ time: slot, available: !booked.has(slot) })),
  });
});

const inquirySchema = z.object({
  type: z.enum(['quote', 'contact']).default('quote'),
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(40),
  email: z.string().trim().email('Please enter a valid email').or(z.literal('')).default(''),
  vehicle: z.string().trim().max(120).default(''),
  serviceSlug: z.string().trim().max(120).default(''),
  serviceTitle: z.string().trim().max(160).default(''),
  preferredDate: z.string().trim().max(40).default(''),
  location: z.string().trim().max(160).default(''),
  budgetRange: z.string().trim().max(80).default(''),
  message: z.string().trim().min(5, 'Please describe your vehicle or enquiry').max(3000),
  attachmentName: z.string().trim().max(160).default(''),
  attachmentDataUrl: z
    .string()
    .max(3_000_000)
    .refine(
      (val) => !val || val.startsWith('data:image/'),
      'Only image attachments are supported'
    )
    .default(''),
});

app.post('/api/inquiries', (req, res) => {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid submission' });
    return;
  }
  const data = parsed.data;
  const referenceCode = `AL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const result = db
    .prepare(
      `INSERT INTO inquiries (
        reference_code, type, name, phone, email, vehicle, service_slug,
        service_title, preferred_date, location, budget_range, message,
        attachment_name, attachment_data_url, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`
    )
    .run(
      referenceCode,
      data.type,
      data.name,
      data.phone,
      data.email,
      data.vehicle,
      data.serviceSlug,
      data.serviceTitle,
      data.preferredDate,
      data.location,
      data.budgetRange,
      data.message,
      data.attachmentName,
      data.attachmentDataUrl
    );

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    referenceCode,
    message: 'Your inquiry has been recorded. Our workshop team will contact you shortly.',
  });
});

const appointmentSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(40),
  email: z.string().trim().email('Please enter a valid email').or(z.literal('')).default(''),
  vehicle: z.string().trim().min(2, 'Please enter your vehicle make/model').max(120),
  serviceSlug: z.string().trim().max(120).default(''),
  serviceTitle: z.string().trim().max(160).default(''),
  appointmentDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please select a valid date'),
  appointmentTime: z.string().trim().min(3, 'Please select a time slot').max(40),
  location: z.string().trim().max(160).default('Bagh-e-Malir Workshop'),
  notes: z.string().trim().max(2000).default(''),
});

app.post('/api/appointments', (req, res) => {
  const parsed = appointmentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid booking data' });
    return;
  }
  const data = parsed.data;

  const conflict = db
    .prepare(
      "SELECT id FROM appointments WHERE appointment_date = ? AND appointment_time = ? AND status != 'Cancelled'"
    )
    .get(data.appointmentDate, data.appointmentTime);
  if (conflict) {
    res.status(409).json({
      error: 'That date and time slot has already been booked. Please pick another available slot.',
    });
    return;
  }

  const bookingCode = `BK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const result = db
    .prepare(
      `INSERT INTO appointments (
        booking_code, name, phone, email, vehicle, service_slug, service_title,
        appointment_date, appointment_time, location, notes, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`
    )
    .run(
      bookingCode,
      data.name,
      data.phone,
      data.email,
      data.vehicle,
      data.serviceSlug,
      data.serviceTitle,
      data.appointmentDate,
      data.appointmentTime,
      data.location,
      data.notes
    );

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    bookingCode,
    appointmentDate: data.appointmentDate,
    appointmentTime: data.appointmentTime,
    message: 'Workshop appointment reserved successfully.',
  });
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
});

app.post('/api/newsletter', (req, res) => {
  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid email' });
    return;
  }
  const email = parsed.data.email.toLowerCase();
  const existing = db
    .prepare('SELECT id FROM newsletter_subscribers WHERE email = ?')
    .get(email);
  if (existing) {
    res.json({ message: 'You are already subscribed to workshop updates.' });
    return;
  }
  db.prepare('INSERT INTO newsletter_subscribers (email) VALUES (?)').run(email);
  res.status(201).json({ message: 'Subscribed to The Auto Lab Karachi updates.' });
});

// ================= VITE / STATIC SERVING =================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Auto Lab server listening on port ${PORT}`);
  });
}

startServer();
