import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from '../components/BrandImage';
import { MotionReveal } from '../components/MotionReveal';
import { CEO_VISION_IMAGE } from '../data/galleryMedia';

export function AboutPage() {
  const { data } = useSite();
  if (!data) return null;
  const { settings } = data;

  return (
    <div className="bg-[#090909] text-white">
      <section className="py-16 sm:py-24 border-b border-white/10 bg-[#0d0d0d]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            About The Auto Lab
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
            European Automotive Care <span className="text-[#e3262e]">In Karachi</span>
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl leading-relaxed">
            {settings.aboutStory}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <MotionReveal direction="right" className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#121212] aspect-[3/4] max-w-[440px] mx-auto w-full shadow-2xl">
              <BrandImage
                src={CEO_VISION_IMAGE}
                alt="CEO — The Auto Lab Karachi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </MotionReveal>

          <MotionReveal direction="left" className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#ff4148] text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>CEO’s Vision</span>
              </div>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                {settings.aboutVision}
              </p>
            </div>

            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#ff4148] text-xs font-semibold uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                {settings.aboutMission}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {settings.aboutValues.map((val, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-[#121212] border border-white/10 rounded-md px-4 py-3 text-sm text-neutral-200"
                >
                  <Check className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 bg-[#0d0d0d] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#ff4148] font-semibold">
              <MapPin className="w-4 h-4" />
              <span>Workshop Location</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              {settings.address}
            </h2>
            <p className="text-sm text-neutral-400">{settings.hours}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
            >
              <span>Book an Inspection</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
