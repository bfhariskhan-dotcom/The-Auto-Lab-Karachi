import { useSite } from '../context/SiteContext';

export function AnnouncementBar() {
  const { data } = useSite();
  const items = data?.settings.announcementItems?.length
    ? data.settings.announcementItems
    : [
        'Mercedes-Benz · BMW · Audi · Porsche · Volkswagen Specialists in Karachi',
        'LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, Karachi',
        'Computerized OEM Diagnostics & Complete Mechanical Repairs',
      ];

  return (
    <div className="bg-[#c91e25] text-white border-b border-black/20 overflow-hidden h-8 flex items-center select-none marquee-wrapper">
      <div className="animate-marquee text-xs font-medium tracking-wide whitespace-nowrap">
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center shrink-0">
            {items.map((text, idx) => (
              <span key={`${dupIdx}-${idx}`} className="inline-flex items-center">
                <span className="px-6">{text}</span>
                <span className="text-white/50" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
