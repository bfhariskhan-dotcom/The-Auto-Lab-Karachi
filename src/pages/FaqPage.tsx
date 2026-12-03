import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function FaqPage() {
  const { data } = useSite();
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs = data?.faqs || [];

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  }, [faqs]);

  const filtered = useMemo(() => {
    if (category === 'All') return faqs;
    return faqs.filter((f) => f.category === category);
  }, [faqs, category]);

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
            Frequently Asked Questions
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
            Workshop & Service <span className="text-[#e3262e]">Answers</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Clear answers on supported European brands, diagnostics, quotes, and visiting our Bagh-e-Malir workshop.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#e3262e] text-white'
                    : 'bg-[#141414] border border-white/10 text-neutral-300 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#121212] border border-white/10 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#ff4148] block mb-1">
                        {faq.category}
                      </span>
                      <span className="text-base font-medium text-white">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#ff4148] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-white/5 text-sm text-neutral-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-[#121212] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold uppercase">Still Have Questions?</h2>
              <p className="text-sm text-neutral-400">
                Speak directly with our technicians or send a workshop enquiry.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#e3262e] hover:bg-[#c81e25] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-md transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
