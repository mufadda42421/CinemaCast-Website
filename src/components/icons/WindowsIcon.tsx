type IconProps = {
  className?: string;
};

export function WindowsIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M3 5.5 10.5 4.4v7H3v-5.9Zm8.4-1.2L21 3v8.4h-9.6V4.3ZM3 12.4h7.5v7L3 18.3v-5.9Zm8.4 0H21V21l-9.6-1.3v-7.3Z" />
    </svg>
  );
}
