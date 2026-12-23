import { DOWNLOAD_URL } from "@/lib/site";
import { WindowsIcon } from "@/components/icons/WindowsIcon";

type DownloadButtonProps = {
  label?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showIcon?: boolean;
};

const SIZES: Record<NonNullable<DownloadButtonProps["size"]>, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-5 py-3 text-[0.92rem]",
  lg: "px-7 py-4 text-[0.98rem]",
  xl: "px-7 py-4.5 text-base sm:px-10 sm:py-5 sm:text-lg",
};

const ICON_SIZES: Record<NonNullable<DownloadButtonProps["size"]>, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-4.5 w-4.5",
  xl: "h-5 w-5 sm:h-6 sm:w-6",
};

/**
 * Official Windows installer button. Every download CTA on the site uses this
 * component so the installer URL stays in one place.
 */
export function DownloadButton({
  label = "Download for Windows",
  size = "md",
  className = "",
  showIcon = true,
}: DownloadButtonProps) {
  return (
    <a
      href={DOWNLOAD_URL}
      download
      rel="noopener noreferrer"
      className={`btn-primary ${SIZES[size]} ${className}`}
    >
      {showIcon ? <WindowsIcon className={ICON_SIZES[size]} /> : null}
      <span className="relative z-10">{label}</span>
    </a>
  );
}
