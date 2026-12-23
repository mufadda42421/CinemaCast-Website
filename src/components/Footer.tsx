import Link from "next/link";
import { Logo } from "@/components/Logo";
import { APP_VERSION, DOWNLOAD_URL, LEGAL_LINKS, NAV_LINKS } from "@/lib/site";
import { WindowsIcon } from "@/components/icons/WindowsIcon";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-night-2/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <Logo idPrefix="footer-logo" />
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Making cinema experiences more connected.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70">
              <WindowsIcon className="h-3 w-3 text-accent" />
              Windows Desktop Application
            </p>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Product */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Product
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={DOWNLOAD_URL}
                  download
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent transition-colors duration-200 hover:text-white"
                >
                  <WindowsIcon className="h-3.5 w-3.5" />
                  Download for Windows
                </a>
              </li>
              <li className="text-sm text-mist">Version {APP_VERSION}</li>
              <li>
                <a
                  href="/#features"
                  className="text-sm text-mist transition-colors duration-200 hover:text-white"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="/#security"
                  className="text-sm text-mist transition-colors duration-200 hover:text-white"
                >
                  Security
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-mist transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline mt-12" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-mist sm:flex-row sm:items-center">
          <p>© 2026 CinemaCast. All rights reserved.</p>
          <p className="text-white/55">CinemaCast is proprietary software.</p>
        </div>
      </div>
    </footer>
  );
}
