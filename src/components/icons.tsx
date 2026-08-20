/* یک خانوادهٔ آیکون واحد — stroke 1.8، گوشه‌های گرد */
import React from "react";

type P = { className?: string };

const S = ({ className = "h-5 w-5", children, filled = false }: P & { children: React.ReactNode; filled?: boolean }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke={filled ? "none" : "currentColor"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconSearch = (p: P) => (
  <S {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" /></S>
);
export const IconBasket = (p: P) => (
  <S {...p}><path d="M5.5 9h13l-1.2 10a2 2 0 0 1-2 1.8h-6.6a2 2 0 0 1-2-1.8L5.5 9Z" /><path d="M8.5 9V7.5a3.5 3.5 0 0 1 7 0V9" /><path d="M10 13v3M14 13v3" /></S>
);
export const IconUser = (p: P) => (
  <S {...p}><circle cx="12" cy="8" r="3.6" /><path d="M5 19.5c1.4-3 4-4.5 7-4.5s5.6 1.5 7 4.5" /></S>
);
export const IconMenu = (p: P) => (
  <S {...p}><path d="M4 7h16M4 12h16M4 17h10" /></S>
);
export const IconClose = (p: P) => (
  <S {...p}><path d="M6 6l12 12M18 6L6 18" /></S>
);
export const IconChevronDown = (p: P) => (
  <S {...p}><path d="m6 9 6 6 6-6" /></S>
);
/* در RTL جهت «جلو» به سمت چپ است */
export const IconArrow = (p: P) => (
  <S {...p}><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></S>
);
export const IconArrowLeft = (p: P) => (
  <S {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></S>
);
export const IconPlus = (p: P) => (
  <S {...p}><path d="M12 5v14M5 12h14" /></S>
);
export const IconMinus = (p: P) => (
  <S {...p}><path d="M5 12h14" /></S>
);
export const IconTrash = (p: P) => (
  <S {...p}><path d="M4 7h16" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /><path d="M6.5 7 7.3 19a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9L17.5 7" /><path d="M10 11v6M14 11v6" /></S>
);
export const IconCheck = (p: P) => (
  <S {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></S>
);
export const IconShield = (p: P) => (
  <S {...p}><path d="M12 3.5 5 6v5.3c0 4.4 2.9 7.6 7 9.2 4.1-1.6 7-4.8 7-9.2V6l-7-2.5Z" /><path d="m9 11.8 2.2 2.2L15.5 9.5" /></S>
);
export const IconTruck = (p: P) => (
  <S {...p}><path d="M3 7h11v9H3z" /><path d="M14 10h3.5l3 3v3H14" /><circle cx="7" cy="18.5" r="1.8" /><circle cx="17" cy="18.5" r="1.8" /></S>
);
export const IconLeaf = (p: P) => (
  <S {...p}><path d="M5 19C5 9 12 4.5 20 4c-.5 8-5 15-15 15Z" /><path d="M5 19c2-5.5 6-9.5 11-12" /></S>
);
export const IconRefresh = (p: P) => (
  <S {...p}><path d="M4 12a8 8 0 0 1 14-5.3L20 8.5" /><path d="M20 4v4.5h-4.5" /><path d="M20 12a8 8 0 0 1-14 5.3L4 15.5" /><path d="M4 20v-4.5h4.5" /></S>
);
export const IconPhone = (p: P) => (
  <S {...p}><path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" /></S>
);
export const IconMail = (p: P) => (
  <S {...p}><rect x="4" y="6" width="16" height="13" rx="2" /><path d="m5 8 7 5.5L19 8" /></S>
);
export const IconPin = (p: P) => (
  <S {...p}><path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" /><circle cx="12" cy="10.5" r="2.3" /></S>
);
export const IconStar = (p: P) => (
  <S {...p} filled><path d="M12 3.6 14.6 9l5.9.6-4.4 3.9 1.3 5.8L12 16.2l-5.4 3.1 1.3-5.8-4.4-3.9L9.4 9 12 3.6Z" /></S>
);
export const IconFilter = (p: P) => (
  <S {...p}><path d="M4 6h16M7 12h10M10 18h4" /></S>
);
export const IconSort = (p: P) => (
  <S {...p}><path d="M7 5v14M7 5 4 8m3-3 3 3" /><path d="M17 19V5m0 14-3-3m3 3 3-3" /></S>
);
export const IconTag = (p: P) => (
  <S {...p}><path d="m12.6 3.5 7.9 7.9a2 2 0 0 1 0 2.8l-6.3 6.3a2 2 0 0 1-2.8 0l-7.9-7.9V4.5a1 1 0 0 1 1-1h8.1Z" /><circle cx="8.5" cy="8.5" r="1.4" /></S>
);
export const IconPercent = (p: P) => (
  <S {...p}><path d="M18.5 5.5 5.5 18.5" /><circle cx="7.5" cy="7.5" r="2.2" /><circle cx="16.5" cy="16.5" r="2.2" /></S>
);
export const IconBox = (p: P) => (
  <S {...p}><path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5v-8Z" /><path d="M4 8.5 12 13l8-4.5M12 13v8" /></S>
);
export const IconCard = (p: P) => (
  <S {...p}><rect x="3.5" y="6" width="17" height="13" rx="2.5" /><path d="M3.5 10.5h17M7 15.5h4" /></S>
);
export const IconDownload = (p: P) => (
  <S {...p}><path d="M12 4v10m0 0 4-4m-4 4-4-4" /><path d="M4 15.5v2A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5v-2" /></S>
);
export const IconWallet = (p: P) => (
  <S {...p}><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" /><path d="M20 10h-4.5a2 2 0 0 0 0 4H20" /></S>
);
export const IconFlame = (p: P) => (
  <S {...p}><path d="M12 3.5c1 2.5 4.5 4.4 4.5 8.5a4.5 4.5 0 0 1-9 0c0-1.6.6-2.8 1.4-4 .3 1 .8 1.7 1.6 2.2C10.3 7.7 10.8 5.4 12 3.5Z" /><path d="M12 21v-2" /></S>
);
export const IconLock = (p: P) => (
  <S {...p}><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /><path d="M12 14.5v2" /></S>
);
export const IconClock = (p: P) => (
  <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></S>
);
export const IconPackage = (p: P) => (
  <S {...p}><rect x="4.5" y="7" width="15" height="13" rx="1.5" /><path d="M4.5 11h15M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7" /></S>
);
export const IconMortar = (p: P) => (
  <S {...p}><path d="M4.5 10h15c0 3.6-2.2 6.4-5.5 7.3V20h-4v-2.7c-3.3-.9-5.5-3.7-5.5-7.3Z" /><path d="M12 10V5.5M12 5.5 17 4" /></S>
);
export const IconScale = (p: P) => (
  <S {...p}><path d="M12 4v16M7 20h10" /><path d="M12 4 6 6.5 12 9l6-2.5L12 4Z" /><path d="M6 6.5 4 12a2.5 2.5 0 0 0 4 0L6 6.5ZM18 6.5 16 12a2.5 2.5 0 0 0 4 0l-2-5.5Z" /></S>
);
export const IconInstagram = (p: P) => (
  <S {...p}><rect x="4.5" y="4.5" width="15" height="15" rx="4" /><circle cx="12" cy="12" r="3.4" /><circle cx="16.6" cy="7.4" r="0.6" /></S>
);
export const IconSend = (p: P) => (
  <S {...p}><path d="m20 4-9.5 9.5" /><path d="M20 4 14 20l-3.5-6.5L4 10 20 4Z" /></S>
);
export const IconAlert = (p: P) => (
  <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 8v4.5M12 15.8v.2" /></S>
);
export const IconInfo = (p: P) => (
  <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 7.8v.2" /></S>
);
export const IconHistory = (p: P) => (
  <S {...p}><path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3" /><path d="M4.5 12H3m1.5 0L3 10.5M12 8v4l2.8 1.7" /></S>
);
export const IconLogout = (p: P) => (
  <S {...p}><path d="M14 5H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h6" /><path d="m17 8 4 4-4 4M21 12H10" /></S>
);
export const IconSpinner = ({ className = "h-5 w-5" }: P) => (
  <svg className={`${className} animate-[spin_0.8s_linear_infinite]`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
