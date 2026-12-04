import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface SlotItem {
  time: string;
  available: boolean;
}

function getInitialNonFridayDate(): string {
  const d = new Date();
  if (d.getDay() === 5) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export function AppointmentForm({ defaultServiceSlug = '' }: { defaultServiceSlug?: string }) {
  const { data } = useSite();
  const services = data?.services || [];
  const whatsappNumber = (data?.settings.whatsapp || '923128731401').replace(/\D/g, '');

  const todayStr = getInitialNonFridayDate();

  const [serviceSlug, setServiceSlug] = useState(defaultServiceSlug);
  const [appointmentDate, setAppointmentDate] = useState(todayStr);
  const [appointmentTime, setAppointmentTime] = useState('');
  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [isFridayClosed, setIsFridayClosed] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    bookingCode: string;
    date: string;
    time: string;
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

  useEffect(() => {
    if (!appointmentDate) return;
    let active = true;
    setLoadingSlots(true);
    setAppointmentTime('');

    const pickedDay = new Date(`${appointmentDate}T12:00:00`).getDay();
    if (pickedDay === 5) {
      setIsFridayClosed(true);
      setSlots([]);
      setLoadingSlots(false);
      return;
    }
    setIsFridayClosed(false);

    const fallbackTimes = data?.settings.availableTimeSlots || [
      '02:00 PM',
      '03:30 PM',
      '05:00 PM',
      '06:30 PM',
      '08:00 PM',
      '09:30 PM',
    ];

    fetch(`/api/appointments/availability?date=${encodeURIComponent(appointmentDate)}`)
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Static fallback');
        }
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        if (json.closed) {
          setIsFridayClosed(true);
          setSlots([]);
        } else if (Array.isArray(json.slots)) {
          setSlots(json.slots);
        } else {
          setSlots(fallbackTimes.map((time) => ({ time, available: true })));
        }
      })
      .catch(() => {
        if (active) {
          setSlots(fallbackTimes.map((time) => ({ time, available: true })));
        }
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [appointmentDate, data?.settings.availableTimeSlots]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (isFridayClosed) {
      setError('Workshop is closed on Fridays. Please choose Saturday through Thursday.');
      return;
    }
    if (!appointmentTime) {
      setError('Please select an available time slot.');
      return;
    }

    setSubmitting(true);
    const matchedService = services.find((s) => s.slug === serviceSlug);
    const svcTitle = matchedService?.title || 'Workshop Inspection';
    let bookingCode = `BK-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          vehicle,
          serviceSlug,
          serviceTitle: svcTitle,
          appointmentDate,
          appointmentTime,
          location: 'LS-20 Block A, Bagh-e-Malir, Karachi',
          notes,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not confirm booking');
        if (json.bookingCode) bookingCode = json.bookingCode;
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('already booked')) {
        setError(err.message);
        setSubmitting(false);
        return;
      }
      // On static hosting (Hostinger), continue directly to WhatsApp confirmation
    }

    const waText = [
      'Hello The Auto Lab Karachi! Booking Request:',
      `Code: ${bookingCode}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Vehicle: ${vehicle}`,
      `Service: ${svcTitle}`,
      `Date: ${appointmentDate}`,
      `Time: ${appointmentTime}`,
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
    triggerWhatsApp(waUrl);

    setConfirmation({
      bookingCode,
      date: appointmentDate,
      time: appointmentTime,
      waUrl,
    });

    setName('');
    setPhone('');
    setEmail('');
    setVehicle('');
    setNotes('');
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
            Booking Code {confirmation.bookingCode}
          </p>
          <h3 className="font-display text-3xl uppercase text-white">
            Workshop Visit Reserved
          </h3>
          <p className="text-sm text-neutral-300">
            Scheduled for <strong className="text-white">{confirmation.date}</strong> at{' '}
            <strong className="text-white">{confirmation.time}</strong> · Bagh-e-Malir Workshop.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={confirmation.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
          >
            <span>Send on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="px-5 py-3 rounded-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            Book Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#121212] border border-white/10 rounded-lg p-6 sm:p-8 space-y-6"
    >
      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#e3262e]/15 border border-[#e3262e]/40 text-sm text-red-200">
          <AlertCircle className="w-4 h-4 text-[#ff4148] shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="book-service" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Service Required
          </label>
          <select
            id="book-service"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e3262e]"
          >
            <option value="">General Inspection & Diagnostics</option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.slug}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="book-date" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Select Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="book-date"
              type="date"
              min={todayStr}
              required
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              className="w-full bg-[#090909] border border-white/15 rounded-md pl-10 pr-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#e3262e]"
            />
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#ff4148]" />
            <span>Select Bay Time Slot (Sat – Thu, From 2:00 PM) *</span>
          </span>
          {loadingSlots && <span className="text-xs text-neutral-400">Checking availability...</span>}
        </div>
        {isFridayClosed ? (
          <div className="p-4 rounded-md bg-[#e3262e]/10 border border-[#e3262e]/40 text-xs sm:text-sm text-red-200">
            Our workshop is closed on Fridays (Open Saturday – Thursday from 2:00 PM). Please pick another date.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {slots.map((slot) => {
              const selected = appointmentTime === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => setAppointmentTime(slot.time)}
                  className={`py-2.5 px-3 rounded-md text-xs font-medium font-mono-data transition-colors border ${
                    !slot.available
                      ? 'bg-[#0b0b0b] border-white/5 text-neutral-600 line-through cursor-not-allowed'
                      : selected
                        ? 'bg-[#e3262e] border-[#e3262e] text-white'
                        : 'bg-[#090909] border-white/15 text-neutral-200 hover:border-[#e3262e]/70 cursor-pointer'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="book-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Full Name *
          </label>
          <input
            id="book-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor="book-phone" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="book-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03XX XXXXXXX"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor="book-email" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Email (Optional)
          </label>
          <input
            id="book-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>

        <div>
          <label htmlFor="book-vehicle" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Vehicle Make & Model *
          </label>
          <input
            id="book-vehicle"
            type="text"
            required
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="e.g. Audi A4 / BMW F30"
            className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="book-notes" className="block text-xs font-medium text-neutral-300 mb-1.5">
          Notes (Optional)
        </label>
        <textarea
          id="book-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Symptoms or inspection notes..."
          className="w-full bg-[#090909] border border-white/15 rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-md transition-colors cursor-pointer"
      >
        <span>{submitting ? 'Confirming...' : 'Confirm & Send on WhatsApp'}</span>
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </form>
  );
}
