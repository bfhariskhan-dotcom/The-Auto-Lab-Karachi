import type { SiteSettings } from '../types';

export function WhatsAppSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.651 1.787 6.677L2.667 29.333l6.821-1.787A13.28 13.28 0 0 0 16.004 29.333C23.367 29.333 29.333 23.36 29.333 16c0-7.36-5.966-13.333-13.329-13.333zm7.752 18.859c-.325.915-1.915 1.747-2.643 1.856-.676.101-1.531.144-2.469-.155-.569-.181-1.298-.421-2.231-.824-3.925-1.696-6.489-5.643-6.685-5.904-.195-.261-1.595-2.123-1.595-4.048 0-1.925 1.008-2.872 1.365-3.264.357-.392.781-.491 1.043-.491.261 0 .523.003.752.013.241.011.564-.091.883.675.325.784 1.107 2.707 1.203 2.904.096.197.16.427.032.688-.128.261-.192.424-.387.653-.195.229-.411.512-.587.688-.195.195-.397.408-.171.797.227.392 1.008 1.664 2.165 2.696 1.488 1.328 2.741 1.739 3.133 1.933.392.195.621.163.851-.099.229-.261.979-1.141 1.24-1.533.261-.392.523-.325.88-.195.357.131 2.275 1.072 2.667 1.267.392.195.653.293.749.456.096.163.096.947-.229 1.862z" />
    </svg>
  );
}

export function FacebookSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.5h2.8l.4-3.3h-3.2V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.33v2.45H7.3v3.3h2.82V22h3.38z" />
    </svg>
  );
}

export function InstagramSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.75 5.45A4.46 4.46 0 0 1 15.65 2.5h-3.15v13.05a2.65 2.65 0 0 1-2.65 2.55 2.65 2.65 0 0 1-2.65-2.65 2.65 2.65 0 0 1 3.45-2.53V9.68a5.8 5.8 0 0 0-6.6 5.77 5.8 5.8 0 0 0 5.8 5.8 5.8 5.8 0 0 0 5.8-5.8V8.83a7.5 7.5 0 0 0 4.38 1.4V7.08c-.95 0-2.4-.52-3.28-1.63z" />
    </svg>
  );
}

export function YouTubeSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2C0 8.07 0 12 0 12s0 3.93.5 5.8a3 3 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13C24 15.93 24 12 24 12s0-3.93-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

export function LinkedInSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export function SocialIconsRow({ settings }: { settings: SiteSettings }) {
  const cleanWa = settings.whatsapp.replace(/\D/g, '');
  const btnClass =
    'w-10 h-10 rounded-lg bg-[#141414] border border-white/15 text-neutral-200 hover:bg-[#e3262e] hover:border-[#e3262e] hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5';

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {settings.instagramUrl && (
        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={btnClass}
        >
          <InstagramSvg className="w-5 h-5" />
        </a>
      )}
      {settings.facebookUrl && (
        <a
          href={settings.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className={btnClass}
        >
          <FacebookSvg className="w-5 h-5" />
        </a>
      )}
      {settings.tiktokUrl && (
        <a
          href={settings.tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className={btnClass}
        >
          <TikTokSvg className="w-5 h-5" />
        </a>
      )}
      {cleanWa && (
        <a
          href={`https://wa.me/${cleanWa}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className={btnClass}
        >
          <WhatsAppSvg className="w-5 h-5" />
        </a>
      )}
      {settings.youtubeUrl && (
        <a
          href={settings.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className={btnClass}
        >
          <YouTubeSvg className="w-5 h-5" />
        </a>
      )}
      {settings.linkedinUrl && (
        <a
          href={settings.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={btnClass}
        >
          <LinkedInSvg className="w-5 h-5" />
        </a>
      )}
    </div>
  );
}
