const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const IconGrid = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const IconCameraPlus = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 8a2 2 0 0 1 2-2h2l1.4-2h5.2L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
    <circle cx="12" cy="12.5" r="3" />
    <path d="M19 3v4M17 5h4" />
  </svg>
);

export const IconDocument = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);

export const IconMap = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
);

export const IconBell = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21a2 2 0 0 0 4 0" />
  </svg>
);

export const IconUserCog = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="9.5" cy="8" r="3.5" />
    <path d="M3 20a6.5 6.5 0 0 1 11.5-4" />
    <circle cx="17.5" cy="17.5" r="2.2" />
    <path d="M17.5 13.8v1M17.5 20.2v1M13.8 17.5h1M20.2 17.5h1" />
  </svg>
);

export const IconLogout = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5M21 12H9" />
  </svg>
);

export const IconSatellite = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m13 7 4 4-6 6-4-4 6-6Z" />
    <path d="m16 4 4 4M4 16l4 4M7 17l-2 2M17 7l2-2M12 20a8 8 0 0 1-8-8" />
  </svg>
);

export const IconRouter = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="13" width="18" height="7" rx="2" />
    <path d="M7 16.5h.01M11 16.5h.01M15 16.5h3M12 13V8M8.5 6.5a5 5 0 0 1 7 0M6 4a8.5 8.5 0 0 1 12 0" />
  </svg>
);

export const IconMenu = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconClock = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconMegaphone = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m3 11 14-5v12L3 13v-2Z" />
    <path d="M7 14v4a2 2 0 0 0 2 2h1" />
    <path d="M20 9v6" />
  </svg>
);

export const IconAward = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="9" r="5" />
    <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
  </svg>
);

export const IconUploadCloud = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M7 18a4.5 4.5 0 0 1-.8-8.9A6 6 0 0 1 18 10a4 4 0 0 1-.5 8H16" />
    <path d="M12 12v9m-3-6 3-3 3 3" />
  </svg>
);

export const IconAlertTriangle = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3 2.5 20h19L12 3Z" />
    <path d="M12 9v5M12 17h.01" />
  </svg>
);

export const IconSearch = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const IconCalendar = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const IconDownload = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 4v11m-4-4 4 4 4-4M4 19h16" />
  </svg>
);

export const IconTrash = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
  </svg>
);

export const IconCrack = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 16 9 10l3 4 4-7 4 5" />
  </svg>
);

export const IconEdgeBreak = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 6h16v6l-4-2-3 4-3-2-3 3-3-2V6Z" />
    <path d="M4 18h16" />
  </svg>
);

export const IconChevronLeft = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);

export const IconChevronRight = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const IconPlus = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconClipboardCheck = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="5" y="4" width="14" height="17" rx="2" />
    <path d="M9 4V3h6v1M9 13l2 2 4-4" />
  </svg>
);

export const IconWrench = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 2.5-2.5Z" />
  </svg>
);

export const IconCompass = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
  </svg>
);

export const IconLayers = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
  </svg>
);
