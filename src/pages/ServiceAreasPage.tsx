import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { WORKSHOP_GOOGLE_MAPS_LINK } from '../data/galleryMedia';

export function ServiceAreasPage() {
  const { data } = useSite();
  if (!data) return null;
  const { settings } = data;

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Karachi Workshop Coverage
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Service <span className="text-[#e3262e]">Areas</span> in Karachi
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Our specialist facility at {settings.address} serves European car owners across Karachi’s residential and commercial hubs.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {settings.serviceAreas.map((area, idx) => (
              <div
                key={idx}
                className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-3"
              >
                <div className="w-9 h-9 rounded-md bg-[#e3262e]/15 border border-[#e3262e]/30 flex items-center justify-center text-[#ff4148]">
                  <MapPin className="w-4 h-4" />
                </div>
                <h2 className="font-display text-2xl font-bold uppercase text-white">{area}</h2>
                <p className="text-sm text-neutral-400">
                  Full computerized diagnostics, ECM/PCM programming, electrical fault tracing, and mechanical repair for European owners.
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#121212] border border-white/10 rounded-lg p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-bold uppercase">
                Book a Bay From Anywhere in Karachi
              </h2>
              <p className="text-sm text-neutral-400">
                Open Saturday – Thursday from 2:00 PM (Friday Off). Reserve online before driving in.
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
              <a
                href={WORKSHOP_GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
