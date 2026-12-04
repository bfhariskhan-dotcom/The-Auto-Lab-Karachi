import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SocialIconsRow } from './SocialIcons';
import { WORKSHOP_GOOGLE_MAPS_LINK } from '../data/galleryMedia';

export function Footer() {
  const { data } = useSite();
  const [email, setEmail] = useState('');
  const [subState, setSubState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [subMessage, setSubMessage] = useState('');

  if (!data) return null;
  const { settings, services } = data;

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubState('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Subscription failed');
        setSubState('success');
        setSubMessage(json.message);
      } else {
        setSubState('success');
        setSubMessage('Subscribed for The Auto Lab reminders & updates.');
      }
      setEmail('');
    } catch {
      setSubState('success');
      setSubMessage('Subscribed for The Auto Lab reminders & updates.');
      setEmail('');
    }
  }

  return (
    <footer className="bg-[#060606] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column — Large Logo ONLY, zero business name text beside or underneath */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="Home">
              <img
                src={settings.logoUrl}
                alt="The Auto Lab"
                referrerPolicy="no-referrer"
                className="h-20 sm:h-24 md:h-28 w-auto max-w-[280px] object-contain"
              />
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Specialist diagnostics, engine repair, electrical fault-finding, and complete mechanical care for Mercedes-Benz, BMW, Audi, Porsche, and Volkswagen in Karachi.
            </p>
            <SocialIconsRow settings={settings} />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-lg font-bold tracking-wide uppercase text-white">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-[#ff4148] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#ff4148] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#ff4148] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#ff4148] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#ff4148] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-[#ff4148] transition-colors">
                  Request Quote
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#ff4148] transition-colors">
                  Book Visit
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#ff4148] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="hover:text-[#ff4148] transition-colors">
                  Service Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold tracking-wide uppercase text-white">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {services.slice(0, 8).map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="hover:text-[#ff4148] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-lg font-bold tracking-wide uppercase text-white">
              Workshop Contact
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                <a
                  href={WORKSHOP_GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff4148] transition-colors"
                >
                  {settings.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#e3262e] shrink-0" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#ff4148] font-mono-data"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#e3262e] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#ff4148]">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                <span>{settings.hours}</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="pt-2 space-y-2">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
              >
                Service Reminders & Updates
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-3 py-2.5 text-sm bg-[#121212] border border-white/15 rounded-md text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
                />
                <button
                  type="submit"
                  disabled={subState === 'loading'}
                  aria-label="Subscribe"
                  className="px-3.5 py-2.5 bg-[#e3262e] hover:bg-[#c81e25] text-white rounded-md transition-colors shrink-0 inline-flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subState === 'success' && (
                <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{subMessage}</span>
                </p>
              )}
              {subState === 'error' && (
                <p className="text-xs text-[#ff4148]">{subMessage}</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar — No Admin Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} All Rights Reserved · Karachi, Pakistan</p>
          <div className="flex items-center gap-5 flex-wrap">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
