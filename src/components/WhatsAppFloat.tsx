import { useSite } from '../context/SiteContext';
import { WhatsAppSvg } from './SocialIcons';

export function WhatsAppFloat() {
  const { data } = useSite();
  const cleanNumber = (data?.settings.whatsapp || '923128731401').replace(/\D/g, '');
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    'Hello The Auto Lab Karachi, I would like to enquire about a vehicle service.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed left-4 bottom-4 sm:left-6 sm:bottom-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1fb958] text-white shadow-lg shadow-black/40 flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-white"
    >
      <WhatsAppSvg className="w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
}
