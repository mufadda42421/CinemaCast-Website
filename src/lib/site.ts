export const DOWNLOAD_URL =
  "https://github.com/mufadda42421/CinemaCast/releases/download/v1.1.0/CinemaCast_1.0.0_x64-setup.exe";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://cinemacast.example";

export const SITE_NAME = "CinemaCast";

export const SITE_TITLE = "CinemaCast — Private Cinema Streaming Solution";

export const SITE_DESCRIPTION =
  "Discover CinemaCast, a cinema-focused local streaming solution with QR-based access, mobile browser playback and cinema network management.";

export const SITE_TAGLINE = "Your Cinema. Your Private Streaming Network.";

export const APP_VERSION = "1.0.0";

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Security", href: "/#security" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Copyright Notice", href: "/copyright" },
] as const;
