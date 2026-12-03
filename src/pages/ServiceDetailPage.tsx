import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandImage } from '../components/BrandImage';
import { QuoteForm } from '../components/QuoteForm';
import { WhatsAppSvg } from '../components/SocialIcons';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();

  if (!data) return null;

  const service = data.services.find((s) => s.slug === slug);
  const related = data.services.filter((s) => s.slug !== slug).slice(0, 3);
  const cleanWa = data.settings.whatsapp.replace(/\D/g, '');

  if (!service) {
    return (
      <div className="bg-[#090909] text-white min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase">Service Not Found</h1>
        <p className="text-sm text-neutral-400">
          The requested service page could not be located.
        </p>
        <Link
          to="/services"
          className="px-5 py-2.5 rounded-md bg-[#e3262e] text-xs font-semibold uppercase tracking-wider text-white"
        >
          Browse All Services
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#090909] text-white">
      {/* Service Hero */}
      <section className="relative min-h-[420px] flex items-end overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <BrandImage
            src={service.imageUrl}
            alt={service.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/80 to-[#090909]/40" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 py-14 space-y-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Services</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#ff4148]">
            <span>{service.category}</span>
            {service.priceNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-neutral-300">{service.priceNote}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight [text-wrap:balance]">
            {service.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-200 max-w-2xl leading-relaxed">
            {service.shortDescription}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to={`/book?service=${encodeURIComponent(service.slug)}`}
              className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
            >
              <span>Book This Service</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                `Hello The Auto Lab Karachi, I would like to ask about ${service.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb958] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors"
            >
              <WhatsAppSvg className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Details & Quote Form */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            {/* Overview */}
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-bold uppercase">Service Overview</h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {service.overview}
              </p>
            </div>

            {/* Features & Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.features.length > 0 && (
                <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-4">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    What Is Included
                  </h3>
                  <ul className="space-y-2.5">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-300">
                        <Check className="w-4 h-4 text-[#e3262e] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.benefits.length > 0 && (
                <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-4">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    Why It Matters
                  </h3>
                  <ul className="space-y-2.5">
                    {service.benefits.map((ben, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Service Process */}
            {service.processSteps.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl font-bold uppercase">Workshop Process</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {service.processSteps.map((step, i) => (
                    <div
                      key={i}
                      className="bg-[#121212] border border-white/10 rounded-lg p-5 space-y-2"
                    >
                      <span className="font-mono-data text-xs text-[#ff4148]">
                        0{i + 1}.
                      </span>
                      <h3 className="font-display text-xl font-bold uppercase">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-neutral-400">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service FAQs */}
            {service.faqs.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-bold uppercase">
                  Service Questions
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="bg-[#121212] border border-white/10 rounded-lg p-5 space-y-2"
                    >
                      <h3 className="text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-neutral-400">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service Areas Note */}
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#e3262e] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                  Performed at Our Karachi Facility
                </h3>
                <p className="text-sm text-neutral-400">
                  {data.settings.address} · Serving {data.settings.serviceAreas.slice(0, 4).join(', ')} and surrounding areas.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sticky Quote Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4148]">
                  Request an Estimate
                </p>
                <h2 className="font-display text-3xl font-bold uppercase">
                  Enquire About {service.title}
                </h2>
              </div>
              <QuoteForm mode="quote" defaultServiceSlug={service.slug} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-14 bg-[#0d0d0d] border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
            <h2 className="font-display text-3xl font-bold uppercase">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="group bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg p-5 space-y-2 transition-colors"
                >
                  <p className="text-xs text-[#ff4148]">{rel.category}</p>
                  <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#ff4148]">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
