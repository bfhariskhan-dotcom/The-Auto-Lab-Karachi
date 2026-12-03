import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Wrench,
  Cpu,
  MessageSquare,
  Star,
  Quote,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { HeroSlider } from '../components/HeroSlider';
import { BrandsShowcase } from '../components/BrandsShowcase';
import { GalleryGrid } from '../components/GalleryGrid';
import { MotionReveal } from '../components/MotionReveal';
import { BrandImage } from '../components/BrandImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { QuoteForm } from '../components/QuoteForm';
import { SocialIconsRow } from '../components/SocialIcons';
import { CEO_VISION_IMAGE } from '../data/galleryMedia';

const CLIENT_WORKSHOP_PHOTOS = [
  {
    src: 'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
    alt: 'The Auto Lab Karachi workshop bay',
  },
  {
    src: 'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
    alt: 'Under-hood European vehicle inspection at The Auto Lab',
  },
  {
    src: 'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
    alt: 'Engine bay servicing inside The Auto Lab Karachi',
  },
  {
    src: 'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
    alt: 'Precision chassis and mechanical check at The Auto Lab',
  },
];

export function HomePage() {
  const { data } = useSite();
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  if (!data) return null;
  const { settings, services, projects, testimonials, faqs } = data;

  const whyItems = [
    {
      icon: Cpu,
      title: 'Focused Expertise',
      desc: 'Dedicated German & European specialists.',
    },
    {
      icon: Wrench,
      title: 'Modern Tooling',
      desc: 'OEM scanners & ECM/PCM programming bays.',
    },
    {
      icon: MessageSquare,
      title: 'Clear Estimates',
      desc: 'Full fault walkthrough before any repair.',
    },
    {
      icon: ShieldCheck,
      title: 'Detail Driven',
      desc: 'Clean wiring, factory specs & road testing.',
    },
  ];

  const processSteps = [
    {
      num: '01.',
      title: 'Book Appointment',
      desc: 'Reserve your bay slot via WhatsApp or form.',
    },
    {
      num: '02.',
      title: 'Diagnose & Inspect',
      desc: 'OEM scan & physical bay check.',
    },
    {
      num: '03.',
      title: 'Clear Estimate',
      desc: 'Approve parts & pricing upfront.',
    },
    {
      num: '04.',
      title: 'Repair & Verify',
      desc: 'Clean mechanical work & road test.',
    },
  ];

  const featuredProject = projects[0];

  return (
    <div className="bg-[#090909] text-white">
      {/* 1. Hero Slider with Instant Desk Quick Booking & WhatsApp */}
      <HeroSlider />

      {/* 2. Car Brands & Logos Marquee Showcase (No Links — Pure Showpiece) */}
      <BrandsShowcase />

      {/* 3. Services Overview — 2 per row on mobile, 4 on desktop (8 services) */}
      <section className="py-14 sm:py-20 bg-[#0c0c0c]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Workshop Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Complete Care. <span className="text-[#e3262e]">Specialist</span> Precision.
                </h2>
                <p className="text-sm text-neutral-400">
                  Diagnostics, ECM/PCM programming, mechanical care & bodywork.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white border border-white/20 hover:border-[#e3262e] px-4 py-2.5 rounded-md transition-colors self-start md:self-auto whitespace-nowrap"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {services.slice(0, 8).map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.04}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_-10px_rgba(227,38,46,0.28)]"
                >
                  <div className="aspect-[4/3] bg-[#181818] overflow-hidden relative">
                    <BrandImage
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-70" />
                  </div>
                  <div className="p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <span className="font-mono-data text-[#ff4148]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.category}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-xl font-bold uppercase text-white group-hover:text-[#ff4148] transition-colors leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-snug">
                      {service.shortDescription}
                    </p>
                    <div className="pt-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 group-hover:text-[#ff4148]">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Us Split Section — Featuring Client's Original Workshop Mosaic */}
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <MotionReveal direction="right" className="lg:col-span-6">
              <div className="relative">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {CLIENT_WORKSHOP_PHOTOS.map((photo, idx) => (
                    <div
                      key={idx}
                      className={`rounded-lg overflow-hidden border border-white/10 bg-[#121212] ${
                        idx === 0 || idx === 3 ? 'aspect-[4/3]' : 'aspect-[4/3] sm:translate-y-3'
                      }`}
                    >
                      <BrandImage
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-4 -right-4 w-2/3 h-2/3 rounded-lg border border-[#e3262e]/40 -z-10"
                />
              </div>
            </MotionReveal>

            <MotionReveal direction="left" className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  About The Auto Lab
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Dedicated <span className="text-[#e3262e]">European</span> Care.
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Karachi’s specialist workshop in Bagh-e-Malir for accurate diagnostics and clean mechanical work.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {settings.aboutValues.map((val, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-200 bg-[#121212] border border-white/10 rounded-md px-3.5 py-2.5"
                  >
                    <Check className="w-4 h-4 text-[#e3262e] shrink-0" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-[#e3262e] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                >
                  <span>Book Appointment</span>
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 5. CEO's Vision Section */}
      <section className="py-14 sm:py-20 bg-[#0d0d0d] border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <MotionReveal direction="right" className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Leadership & Commitment
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  CEO’s <span className="text-[#e3262e]">Vision</span>
                </h2>
              </div>

              <div className="bg-[#131313] border border-white/10 rounded-lg p-5 sm:p-6 space-y-4 relative">
                <Quote className="w-6 h-6 text-[#e3262e]/70" />
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  “Our vision is to raise independent automotive care in Karachi to factory standards—investing in proper OEM ECM/PCM programming equipment, appointment-based bay focus, and honest diagnostics with zero guesswork.”
                </p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Chief Executive Officer</p>
                    <p className="text-xs text-[#ff4148] uppercase tracking-wider">
                      The Auto Lab Karachi
                    </p>
                  </div>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white transition-colors"
                  >
                    <span>Our Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal direction="left" className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#121212] aspect-[4/3] shadow-2xl">
                <BrandImage
                  src={CEO_VISION_IMAGE}
                  alt="CEO Vision — The Auto Lab Karachi"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent" />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us & Process */}
      <section className="py-14 sm:py-20 bg-[#090909]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-8">
            <MotionReveal>
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Our Standard
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Built Around <span className="text-[#e3262e]">Accuracy.</span>
                </h2>
              </div>
            </MotionReveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {whyItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <MotionReveal key={item.title} delay={idx * 0.05}>
                    <div className="h-full bg-[#131313] border border-white/10 hover:border-[#e3262e]/50 rounded-lg p-4 sm:p-5 space-y-2.5 transition-all duration-300 hover:-translate-y-1">
                      <div className="w-9 h-9 rounded-md bg-[#e3262e]/15 border border-[#e3262e]/30 text-[#ff4148] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-lg sm:text-2xl font-bold uppercase text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400">{item.desc}</p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="pt-8 border-t border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  How It Works
                </p>
                <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase">
                  Four Workshop Steps
                </h3>
              </div>
              <Link
                to="/book"
                className="text-xs font-semibold uppercase tracking-wider text-[#ff4148] hover:text-white inline-flex items-center gap-1"
              >
                <span>Schedule Visit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {processSteps.map((step, i) => (
                <MotionReveal key={step.num} delay={i * 0.05}>
                  <div className="h-full bg-[#111111] border border-white/10 rounded-lg p-4 sm:p-5 space-y-1.5">
                    <span className="font-mono-data text-xs text-[#ff4148] font-medium">
                      {step.num}
                    </span>
                    <h4 className="font-display text-lg sm:text-xl font-bold uppercase text-white">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-400">{step.desc}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Workshop Gallery (Captionless Photo & Short Video Grid) */}
      <section className="py-14 sm:py-20 bg-[#0d0d0d] border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Inside Our Workshop
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Workshop <span className="text-[#e3262e]">Gallery</span>
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-[#e3262e] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-md transition-colors self-start md:self-auto"
              >
                <span>View Gallery</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </MotionReveal>

          <GalleryGrid limit={4} />

          {featuredProject && featuredProject.beforeImageUrl && featuredProject.afterImageUrl && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6 border-t border-white/10">
              <MotionReveal direction="right" className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Workshop Comparison
                </p>
                <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase">
                  Bay & Engine Care
                </h3>
                <p className="text-sm text-neutral-400">
                  Slide to inspect real Karachi workshop work.
                </p>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#181818] border border-white/15 hover:border-[#e3262e] px-4 py-2.5 rounded-md transition-colors"
                >
                  <span>Open Full Gallery</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MotionReveal>
              <MotionReveal direction="left" className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeUrl={featuredProject.beforeImageUrl}
                  afterUrl={featuredProject.afterImageUrl}
                  title={featuredProject.title}
                />
              </MotionReveal>
            </div>
          )}
        </div>
      </section>

      {/* 8. Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-14 sm:py-20 bg-[#090909]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <MotionReveal>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Client Reviews
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Trusted in Karachi
                </h2>
              </div>
            </MotionReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <MotionReveal key={t.id} delay={i * 0.05}>
                  <article className="h-full bg-[#131313] border border-white/10 rounded-lg p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-[#ff4148]" aria-label={`${t.rating} stars`}>
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-neutral-300 leading-relaxed">“{t.reviewText}”</p>
                    </div>
                    <div className="pt-3 border-t border-white/10">
                      <p className="text-sm font-semibold text-white">{t.customerName}</p>
                      <p className="text-xs text-neutral-400">{t.vehicle}</p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Service Areas & FAQ */}
      <section className="py-14 sm:py-20 bg-[#0d0d0d] border-y border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                Karachi Coverage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                Areas We Serve
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {settings.serviceAreas.map((area, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-md text-sm text-neutral-200"
                >
                  <MapPin className="w-4 h-4 text-[#e3262e] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <Link
              to="/service-areas"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff4148] hover:text-white"
            >
              <span>Workshop Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Quick Answers
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                  Frequently Asked
                </h2>
              </div>
              <Link
                to="/faq"
                className="text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white"
              >
                All FAQs
              </Link>
            </div>

            <div className="space-y-2.5">
              {faqs.slice(0, 5).map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-[#121212] border border-white/10 rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium text-white">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#ff4148] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-neutral-400 leading-relaxed border-t border-white/5 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Promotional CTA Banner */}
      <section className="py-10 bg-[#090909]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <MotionReveal>
            <div className="bg-gradient-to-r from-[#191112] via-[#131313] to-[#111111] border border-white/15 rounded-xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Appointment-Based Service
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-none">
                  Ready for <span className="text-[#e3262e]">Expert Care?</span>
                </h2>
                <p className="text-sm text-neutral-300">
                  Schedule diagnostics, ECM programming, or bodywork in Bagh-e-Malir.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
                >
                  <span>Request Quote</span>
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 11. Contact & Direct WhatsApp Quote Section */}
      <section className="py-14 sm:py-20 bg-[#0c0c0c] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                  Get In Touch
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                  Send to <span className="text-[#e3262e]">WhatsApp.</span>
                </h2>
                <p className="text-sm text-neutral-400">
                  Submit your car details directly to our workshop WhatsApp.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-3.5 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Workshop Address
                    </p>
                    <p className="text-sm text-white mt-0.5">{settings.address}</p>
                  </div>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Phone & WhatsApp
                    </p>
                    <p className="text-sm text-white mt-0.5 font-mono-data">{settings.phone}</p>
                  </div>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Appointment Schedule
                    </p>
                    <p className="text-sm text-white mt-0.5">{settings.hours}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Follow Us
                </p>
                <SocialIconsRow settings={settings} />
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm mode="quote" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
