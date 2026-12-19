const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const IconArrowBack = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M19 12H5m6 6-6-6 6-6" />
  </svg>
);

export const IconArrowForward = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export const IconArrowUpRight = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const IconAt = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </svg>
);

export const IconBadge = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="11.5" r="2" />
    <path d="M6.5 16a2.5 2.5 0 0 1 5 0M14 10h4M14 14h3" />
  </svg>
);

export const IconBolt = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
  </svg>
);

export const IconCheck = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.6}>
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export const IconCheckCircle = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12.5 2.5 2.5 4.5-5" />
  </svg>
);

export const IconClose = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconCrew = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 19a6 6 0 0 1 12 0" />
    <circle cx="17.5" cy="9.5" r="2.2" />
    <path d="M16 14.5a4 4 0 0 1 5 3.8" />
  </svg>
);

export const IconEye = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const IconEyeOff = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M9.9 4.2A10.4 10.4 0 0 1 12 4c6.4 0 10 8 10 8a17 17 0 0 1-3.2 4.3M6.6 6.6A17.6 17.6 0 0 0 2 12s3.6 8 10 8a10 10 0 0 0 5.4-1.6M14.1 14.1a3 3 0 0 1-4.2-4.2M3 3l18 18" />
  </svg>
);

export const IconFingerprint = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 11a2 2 0 0 1 2 2c0 2.5-.5 5-1.5 7M12 11a2 2 0 0 0-2 2c0 1.4-.2 2.8-.6 4M8.3 8.2A6 6 0 0 1 18 13c0 1.4-.2 3-.6 4.5M6 13c0-1.6.4-3 1.1-4.2M4.5 9.2A9 9 0 0 1 21 13M12 3a9 9 0 0 0-3 .5" />
  </svg>
);

export const IconInfo = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);

export const IconKey = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="8" cy="12" r="4" />
    <path d="M12 12h9m-3 0v3m-3-3v2" />
  </svg>
);

export const IconLock = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const IconLockReset = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
    <rect x="9" y="11.5" width="6" height="5" rx="1" />
    <path d="M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5" />
  </svg>
);

export const IconMailCheck = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7" />
    <path d="m3 6 9 6 9-6" />
    <path d="m16 19 2 2 4-4" />
  </svg>
);

export const IconMapPin = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
);

export const IconRadar = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <path d="M12 12l5-5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

export const IconShield = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z" />
  </svg>
);

export const IconShieldCheck = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconShieldLock = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z" />
    <rect x="9.5" y="11" width="5" height="4" rx="0.8" />
    <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
  </svg>
);

export const IconSliders = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="10" cy="12" r="2" />
    <circle cx="18" cy="18" r="2" />
  </svg>
);

export const IconSpinner = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} animate-spin`} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" className="opacity-25" />
    <path
      d="M21 12a9 9 0 0 0-9-9"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const IconTarget = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </svg>
);

export const IconTower = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="9" r="1.5" fill="currentColor" stroke="none" />
    <path d="M9.5 11.5a3.5 3.5 0 0 1 0-5M14.5 11.5a3.5 3.5 0 0 0 0-5M6.8 14a7 7 0 0 1 0-10M17.2 14a7 7 0 0 0 0-10M12 10.5V21M9 21h6" />
  </svg>
);

export const IconUser = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

export const IconCircleEmpty = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="8" />
  </svg>
);
