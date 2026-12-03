import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, Cpu, Clock } from 'lucide-react';
import { QuoteForm } from '../components/QuoteForm';

export function QuotePage() {
  const [params] = useSearchParams();
  const defaultService = params.get('service') || '';

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Estimate & Inspection Request
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Request a <span className="text-[#e3262e]">Workshop</span> Quote
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Tell us your vehicle make, model, and symptoms. Optionally attach a photo of a warning light or engine bay component so our specialists can prepare accurate guidance.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-3">
              <Cpu className="w-5 h-5 text-[#ff4148]" />
              <h2 className="font-display text-2xl font-bold uppercase">
                Diagnosis Before Parts
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We confirm the underlying mechanical or electrical cause first so you never pay for guesswork replacements.
              </p>
            </div>
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#ff4148]" />
              <h2 className="font-display text-2xl font-bold uppercase">
                Clear Approval Flow
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Every inquiry receives a tracking reference and direct follow-up from our workshop team.
              </p>
            </div>
            <div className="bg-[#121212] border border-white/10 rounded-lg p-6 space-y-3">
              <Clock className="w-5 h-5 text-[#ff4148]" />
              <h2 className="font-display text-2xl font-bold uppercase">
                Fast Response Desk
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Need immediate scheduling? After submitting, you can send your reference straight to our WhatsApp line.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <QuoteForm mode="quote" defaultServiceSlug={defaultService} />
          </div>
        </div>
      </section>
    </div>
  );
}
