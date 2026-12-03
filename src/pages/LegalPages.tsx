import { useSite } from '../context/SiteContext';

export function PrivacyPolicyPage() {
  const { data } = useSite();
  if (!data) return null;

  return (
    <div className="bg-[#090909] text-white min-h-[70vh] py-16 sm:py-20">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
          Legal Information
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase">
          Privacy Policy
        </h1>
        <div className="bg-[#121212] border border-white/10 rounded-lg p-6 sm:p-8 space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
          <p>{data.settings.privacyPolicy}</p>
          <p>
            For questions regarding your saved enquiry or appointment records, contact us at{' '}
            <span className="text-white">{data.settings.email}</span> or{' '}
            <span className="text-white font-mono-data">{data.settings.phone}</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { data } = useSite();
  if (!data) return null;

  return (
    <div className="bg-[#090909] text-white min-h-[70vh] py-16 sm:py-20">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff4148]">
          Legal Information
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase">
          Terms & Conditions
        </h1>
        <div className="bg-[#121212] border border-white/10 rounded-lg p-6 sm:p-8 space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
          <p>{data.settings.termsConditions}</p>
          <p>
            Workshop Location: <span className="text-white">{data.settings.address}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
