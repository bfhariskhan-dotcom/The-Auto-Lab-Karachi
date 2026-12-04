import { useSearchParams } from 'react-router-dom';
import { MapPin, Clock, Phone, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AppointmentForm } from '../components/AppointmentForm';
import { WORKSHOP_GOOGLE_MAPS_LINK } from '../data/galleryMedia';

export function BookPage() {
  const [params] = useSearchParams();
  const defaultService = params.get('service') || '';
  const { data } = useSite();

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Bay Scheduling
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Book a <span className="text-[#e3262e]">Workshop</span> Visit
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Reserve a dedicated diagnostic or mechanical inspection slot starting from 2:00 PM (Saturday – Thursday, Friday Off).
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold uppercase">Workshop Details</h2>
              <div className="space-y-3 text-sm text-neutral-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{data?.settings.address}</p>
                    <a
                      href={WORKSHOP_GOOGLE_MAPS_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff4148] hover:text-white"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                  <span>{data?.settings.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#e3262e] shrink-0" />
                  <span className="font-mono-data">{data?.settings.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-2">
              <h3 className="font-display text-xl font-bold uppercase">
                Appointment-Based Bays
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Bays operate Saturday through Thursday starting from 2:00 PM (closed Fridays) so each vehicle receives focused attention.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AppointmentForm defaultServiceSlug={defaultService} />
          </div>
        </div>
      </section>
    </div>
  );
}
