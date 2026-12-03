import { CAR_BRANDS } from '../data/carBrands';
import { MotionReveal } from './MotionReveal';

const ROW_ONE = CAR_BRANDS.slice(0, 22);
const ROW_TWO = CAR_BRANDS.slice(22);

function BrandCard({ name, logoUrl }: { name: string; logoUrl: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 bg-[#141414] border border-white/10 hover:border-[#e3262e]/70 hover:bg-[#1c1011] rounded-lg transition-all duration-200 shrink-0 select-none group">
      <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center overflow-hidden shrink-0">
        <img
          src={logoUrl}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200"
        />
      </div>
      <span className="text-xs sm:text-sm font-medium text-neutral-200 group-hover:text-white whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export function BrandsShowcase() {
  return (
    <section className="py-12 sm:py-16 bg-[#0a0a0a] border-y border-white/10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mb-8">
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
                Supported Makes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                Brands We <span className="text-[#e3262e]">Diagnose & Care</span> For
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
              European specialists with multi-brand diagnostic support across modern imports.
            </p>
          </div>
        </MotionReveal>
      </div>

      {/* Dual-Track Opposing Smooth Marquee Showcase (No Links — Pure Showpiece) */}
      <div className="space-y-3.5 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />

        <div className="marquee-wrapper overflow-hidden">
          <div className="animate-marquee gap-3 sm:gap-4 pr-3 sm:pr-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-3 sm:gap-4 shrink-0">
                {ROW_ONE.map((brand, idx) => (
                  <BrandCard key={`r1-${dup}-${idx}`} name={brand.name} logoUrl={brand.logoUrl} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-wrapper overflow-hidden">
          <div className="animate-marquee-reverse gap-3 sm:gap-4 pr-3 sm:pr-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-3 sm:gap-4 shrink-0">
                {ROW_TWO.map((brand, idx) => (
                  <BrandCard key={`r2-${dup}-${idx}`} name={brand.name} logoUrl={brand.logoUrl} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
