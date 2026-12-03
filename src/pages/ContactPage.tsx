import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { QuoteForm } from '../components/QuoteForm';
import { SocialIconsRow } from '../components/SocialIcons';

export function ContactPage() {
  const { data } = useSite();
  if (!data) return null;
  const { settings } = data;

  const mapQuery = encodeURIComponent(settings.address);

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Contact The Auto Lab
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Visit or Message <span className="text-[#e3262e]">Our Team</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Reach us directly by phone, WhatsApp, or send a workshop enquiry below.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#121212] border border-white/10 rounded-lg divide-y divide-white/10">
                <div className="p-5 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Address
                    </p>
                    <p className="text-sm text-white mt-1">{settings.address}</p>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="text-sm text-white hover:text-[#ff4148] font-mono-data mt-1 inline-block"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm text-white hover:text-[#ff4148] mt-1 inline-block"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Appointment Schedule
                    </p>
                    <p className="text-sm text-white mt-1">{settings.hours}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Follow & Connect
                </p>
                <SocialIconsRow settings={settings} />
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm mode="contact" />
            </div>
          </div>

          {/* Embedded Map */}
          <div className="rounded-lg overflow-hidden border border-white/10 bg-[#121212]">
            <iframe
              title="The Auto Lab Karachi Workshop Map"
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-[360px] border-0 grayscale contrast-125 opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
