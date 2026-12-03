import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowUpRight, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from './BrandImage';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export function HeroSlider() {
  const { data } = useSite();
  const swiperRef = useRef<SwiperType | null>(null);
  const slides = data?.heroSlides || [];
  const services = data?.services || [];
  const whatsappNumber = (data?.settings.whatsapp || '923128731401').replace(/\D/g, '');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [serviceSlug, setServiceSlug] = useState('');
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [submitting, setSubmitting] = useState(false);
  const [sentRef, setSentRef] = useState<string | null>(null);

  if (!slides.length) return null;

  function triggerWhatsApp(url: string) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function handleQuickBook(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const matched = services.find((s) => s.slug === serviceSlug);
    const svcName = matched?.title || 'Workshop Inspection';

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'quote',
          name,
          phone,
          vehicle,
          serviceSlug,
          serviceTitle: svcName,
          preferredDate: bookingDate,
          message: `Quick Booking Request for ${vehicle || 'European Vehicle'} on ${bookingDate}`,
        }),
      });
      const json = await res.json();
      const refCode = json.referenceCode || 'BOOKING';
      setSentRef(refCode);

      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello The Auto Lab Karachi!\nRef: ${refCode}\nName: ${name}\nPhone: ${phone}\nVehicle: ${vehicle}\nService: ${svcName}\nPreferred Date: ${bookingDate}`
      )}`;
      triggerWhatsApp(waUrl);
    } catch {
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello The Auto Lab Karachi!\nName: ${name}\nPhone: ${phone}\nVehicle: ${vehicle}\nService: ${svcName}\nPreferred Date: ${bookingDate}`
      )}`;
      triggerWhatsApp(waUrl);
      setSentRef('WHATSAPP');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="relative w-full bg-[#090909] overflow-hidden">
      {/* Main Hero Slider with Lighter Scrim & Concise Single-Line Content */}
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade, Navigation]}
          effect="fade"
          speed={700}
          loop={slides.length > 1}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="w-full h-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
                <div className="absolute inset-0">
                  <BrandImage
                    src={slide.imageUrl}
                    alt={`${slide.headline} ${slide.highlightWord}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover"
                  />
                  {/* Lighter scrim so workshop photography shines cleanly */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/78 via-[#090909]/38 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090909] to-transparent" />
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 py-14 sm:py-20">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4148]">
                        <span className="w-7 h-[2px] bg-[#e3262e]" aria-hidden="true" />
                        <span>{slide.eyebrow}</span>
                      </div>

                      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.98] tracking-tight text-white">
                        {slide.headline}{' '}
                        <span className="text-[#e3262e]">{slide.highlightWord}</span>
                      </h1>

                      <p className="text-sm sm:text-base text-neutral-200 max-w-lg">
                        {slide.description}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-3">
                        <Link
                          to={slide.primaryCtaHref}
                          className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
                        >
                          <span>{slide.primaryCtaLabel}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        {slide.secondaryCtaLabel && (
                          <Link
                            to={slide.secondaryCtaHref}
                            className="inline-flex items-center gap-2 bg-black/50 border border-white/25 hover:border-[#e3262e] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
                          >
                            <span>{slide.secondaryCtaLabel}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                    <div className="hidden lg:block lg:col-span-5" />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Desktop Quick Booking & Direct WhatsApp Card Overlay on Right */}
        <div className="hidden lg:block absolute inset-y-0 right-0 left-0 pointer-events-none z-20">
          <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-end">
            <div className="pointer-events-auto w-full max-w-[400px] bg-[#0d0d0d]/92 backdrop-blur-md border border-white/15 rounded-xl p-6 shadow-2xl space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff4148]">
                  Instant Desk
                </p>
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  Quick Booking & WhatsApp
                </h2>
              </div>

              {sentRef ? (
                <div className="space-y-4 py-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Saved · Ref {sentRef}</span>
                  </div>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      `Hello The Auto Lab Karachi! Ref: ${sentRef} — ${vehicle || 'Car Service'}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-md transition-colors"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSentRef(null)}
                    className="w-full text-xs text-neutral-400 hover:text-white cursor-pointer"
                  >
                    Book Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickBook} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full bg-[#151515] border border-white/15 rounded-md px-3 py-2 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#e3262e]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Phone *"
                      className="w-full bg-[#151515] border border-white/15 rounded-md px-3 py-2 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#e3262e]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="Car Make & Model (e.g. Mercedes C200) *"
                    className="w-full bg-[#151515] border border-white/15 rounded-md px-3 py-2 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#e3262e]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <select
                      value={serviceSlug}
                      onChange={(e) => setServiceSlug(e.target.value)}
                      aria-label="Select service"
                      className="w-full bg-[#151515] border border-white/15 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                    >
                      <option value="">Select Service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      aria-label="Preferred date"
                      className="w-full bg-[#151515] border border-white/15 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-md transition-colors cursor-pointer"
                  >
                    <span>{submitting ? 'Sending...' : 'Book & Send on WhatsApp'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        {slides.length > 1 && (
          <div className="hidden md:flex items-center gap-2 absolute left-8 bottom-6 z-20">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-md bg-black/60 border border-white/15 hover:border-[#e3262e] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className="w-9 h-9 rounded-md bg-black/60 border border-white/15 hover:border-[#e3262e] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Mobile / Tablet Starting Quick Booking Form */}
      <div className="lg:hidden bg-[#0e0e0e] border-t border-white/10 px-4 py-6">
        <div className="max-w-lg mx-auto bg-[#141414] border border-white/15 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff4148]">
                Instant Desk
              </p>
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Quick Booking & WhatsApp
              </h2>
            </div>
            <Link
              to="/book"
              className="text-xs font-semibold uppercase tracking-wider text-neutral-300 underline whitespace-nowrap"
            >
              Full Calendar
            </Link>
          </div>

          {sentRef ? (
            <div className="space-y-3.5 py-2">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5" />
                <span>Saved · Ref {sentRef}</span>
              </div>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello The Auto Lab Karachi! Ref: ${sentRef} — ${vehicle || 'Car Service'}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-md transition-colors"
              >
                <span>Open WhatsApp Chat</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setSentRef(null)}
                className="w-full text-xs text-neutral-400 hover:text-white cursor-pointer"
              >
                Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuickBook} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name *"
                  className="w-full bg-[#090909] border border-white/15 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="WhatsApp *"
                  className="w-full bg-[#090909] border border-white/15 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="Car Model *"
                  className="w-full bg-[#090909] border border-white/15 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                />
                <select
                  value={serviceSlug}
                  onChange={(e) => setServiceSlug(e.target.value)}
                  aria-label="Service"
                  className="w-full bg-[#090909] border border-white/15 rounded-md px-2.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#e3262e]"
                >
                  <option value="">Service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-md cursor-pointer transition-colors"
              >
                <span>{submitting ? 'Sending...' : 'Book & Send on WhatsApp'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
