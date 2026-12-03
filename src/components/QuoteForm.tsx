import React, { useState } from 'react';
import { CheckCircle2, Upload, ArrowUpRight, AlertCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface QuoteFormProps {
  mode?: 'quote' | 'contact';
  defaultServiceSlug?: string;
  compact?: boolean;
}

export function QuoteForm({
  mode = 'quote',
  defaultServiceSlug = '',
  compact = false,
}: QuoteFormProps) {
  const { data } = useSite();
  const services = data?.services || [];
  const whatsappNumber = (data?.settings.whatsapp || '923128731401').replace(/\D/g, '');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [serviceSlug, setServiceSlug] = useState(defaultServiceSlug);
  const [preferredDate, setPreferredDate] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentDataUrl, setAttachmentDataUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    waUrl: string;
  } | null>(null);

  function triggerWhatsApp(url: string) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPG, PNG, or WEBP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Image attachment must be under 2 MB.');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      setAttachmentName(file.name);
      setAttachmentDataUrl(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const matchedService = services.find((s) => s.slug === serviceSlug);
    const svcTitle = matchedService?.title || serviceSlug || 'General Enquiry';
    let referenceCode = `AL-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mode,
          name,
          phone,
          email,
          vehicle,
          serviceSlug,
          serviceTitle: svcTitle,
          preferredDate,
          location,
          message,
          attachmentName,
          attachmentDataUrl,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not submit inquiry');
        if (json.referenceCode) referenceCode = json.referenceCode;
      }
    } catch (err) {
      if (err instanceof Error && err.message.startsWith('Please')) {
        setError(err.message);
        setSubmitting(false);
        return;
      }
      // On static hosting (Hostinger), continue directly to WhatsApp dispatch
    }

    const waText = [
      'Hello The Auto Lab Karachi!',
      `Ref: ${referenceCode}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      vehicle ? `Vehicle: ${vehicle}` : '',
      `Service: ${svcTitle}`,
      preferredDate ? `Date: ${preferredDate}` : '',
      location ? `Location: ${location}` : '',
      `Details: ${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
    triggerWhatsApp(waUrl);

    setConfirmation({
      referenceCode,
      waUrl,
    });

    setName('');
    setPhone('');
    setEmail('');
    setVehicle('');
    setPreferredDate('');
    setLocation('');
    setMessage('');
    setAttachmentName('');
    setAttachmentDataUrl('');
    setSubmitting(false);
  }

  if (confirmation) {
    return (
      <div className="bg-[#121212] border border-white/15 rounded-lg p-6 sm:p-8 space-y-5">
        <div className="w-12 h-12 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono-data uppercase tracking-wider text-emerald-400">
            Reference {confirmation.referenceCode}
          </p>
          <h3 className="font-display text-3xl uppercase text-white">
            Sent to WhatsApp & Saved
          </h3>
          <p className="text-sm text-neutral-300">
            If WhatsApp did not open automatically, click below to send your enquiry straight to our workshop desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={confirmation.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
          >
            <span>Open WhatsApp Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="px-5 py-3 rounded-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#121212] border border-white/10 rounded-lg p-5 sm:p-7 space-y-4"
    >
      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#e3262e]/15 border border-[#e3262e]/40 text-sm text-red-200">
          <AlertCircle className="w-4 h-4 text-[#ff4148] shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${mode}-name`} className="block text-xs font-medium text-neutral-300 mb-1.5">
            Your Name *
          </label>
          <input
            id={`${mode}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor={`${mode}-phone`} className="block text-xs font-medium text-neutral-300 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03XX XXXXXXX"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor={`${mode}-vehicle`} className="block text-xs font-medium text-neutral-300 mb-1.5">
            Vehicle Make & Model
          </label>
          <input
            id={`${mode}-vehicle`}
            type="text"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="e.g. Mercedes C200 / BMW 520i"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor={`${mode}-service`} className="block text-xs font-medium text-neutral-300 mb-1.5">
            Service Needed
          </label>
          <select
            id={`${mode}-service`}
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e3262e]"
          >
            <option value="">Select a service</option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.slug}>
                {svc.title}
              </option>
            ))}
            <option value="other">Other Mechanical / Inspection</option>
          </select>
        </div>

        {!compact && (
          <>
            <div>
              <label htmlFor={`${mode}-email`} className="block text-xs font-medium text-neutral-300 mb-1.5">
                Email (Optional)
              </label>
              <input
                id={`${mode}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
              />
            </div>

            <div>
              <label htmlFor={`${mode}-location`} className="block text-xs font-medium text-neutral-300 mb-1.5">
                Karachi Area
              </label>
              <input
                id={`${mode}-location`}
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. DHA, Malir Cantt, Gulshan"
                className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <label htmlFor={`${mode}-message`} className="block text-xs font-medium text-neutral-300 mb-1.5">
          Issue or Service Details *
        </label>
        <textarea
          id={`${mode}-message`}
          required
          rows={compact ? 3 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe warning lights or maintenance needed..."
          className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
        />
      </div>

      {!compact && (
        <div>
          <label className="flex items-center gap-3 px-4 py-2.5 rounded-md border border-dashed border-white/20 hover:border-[#e3262e]/60 bg-[#090909] cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-[#ff4148] shrink-0" />
            <span className="text-xs text-neutral-300 truncate">
              {attachmentName ? attachmentName : 'Optional: Attach vehicle or dashboard photo'}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-md transition-colors cursor-pointer"
        >
          <span>{submitting ? 'Sending...' : 'Send Directly on WhatsApp'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
