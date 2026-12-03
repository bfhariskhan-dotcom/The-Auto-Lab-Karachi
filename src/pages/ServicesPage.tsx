import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from '../components/BrandImage';
import { MotionReveal } from '../components/MotionReveal';

export function ServicesPage() {
  const { data } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);

  const services = data?.services || [];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category)));
    return ['All', ...unique];
  }, [services]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  const shown = filtered.slice(0, visibleCount);

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Specialist Services
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
            Diagnostic & Mechanical <span className="text-[#e3262e]">Services</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Dedicated inspection, electrical troubleshooting, engine repair, and mechanical maintenance for Mercedes-Benz, BMW, Audi, Porsche, and Volkswagen.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(6);
                }}
                className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#e3262e] text-white'
                    : 'bg-[#141414] border border-white/10 text-neutral-300 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {shown.map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.04}>
                <article className="h-full bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden flex flex-col justify-between transition-colors">
                  <Link to={`/services/${service.slug}`} className="block group">
                    <div className="aspect-[16/10] bg-[#181818] overflow-hidden">
                      <BrandImage
                        src={service.imageUrl}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 sm:p-6 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-neutral-400">
                        <span className="font-mono-data text-[#ff4148]">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                      </div>
                      <h2 className="font-display text-lg sm:text-2xl font-bold uppercase text-white group-hover:text-[#ff4148] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>
                  </Link>
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 flex flex-wrap items-center gap-3 border-t border-white/5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#ff4148] inline-flex items-center gap-1"
                    >
                      <span>View Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/quote?service=${encodeURIComponent(service.slug)}`}
                      className="text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white ml-auto"
                    >
                      Get Quote
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>

          {filtered.length > visibleCount && (
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-6 py-3 rounded-md border border-white/20 hover:border-[#e3262e] text-xs font-semibold uppercase tracking-wider text-white transition-colors cursor-pointer"
              >
                Load More Services
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
