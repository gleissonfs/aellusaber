type IconProps = {
  className?: string;
};

const baseProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M12.04 2C6.55 2 2.1 6.45 2.1 11.94c0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.48 0 9.94-4.45 9.94-9.94A9.9 9.9 0 0 0 12.04 2Zm0 18.14h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.26-4.36c0-4.55 3.7-8.25 8.26-8.25a8.2 8.2 0 0 1 8.24 8.26c0 4.55-3.7 8.24-8.28 8.24Zm4.52-6.17c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.13.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

export function BookOpen({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 6.5c-1.7-1.3-3.8-2-6.5-2H4v13h1.5c2.7 0 4.8.7 6.5 2 1.7-1.3 3.8-2 6.5-2H20v-13h-1.5c-2.7 0-4.8.7-6.5 2Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

export function Users({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
      <circle cx="10" cy="8" r="3.2" />
      <path d="M20 20v-1.4a3.5 3.5 0 0 0-2.6-3.38" />
      <path d="M15.4 5.1a3.2 3.2 0 0 1 0 6.2" />
    </svg>
  );
}

export function Award({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="9" r="5" />
      <path d="m8.5 13.2-1 7.3L12 18l4.5 2.5-1-7.3" />
    </svg>
  );
}

export function Sparkles({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      <path d="m5 14 .6 1.7L7.3 16l-1.7.6L5 18.3l-.6-1.7L2.7 16l1.7-.3L5 14Z" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  );
}

export function Brain({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M9.5 4.5A2.8 2.8 0 0 0 7 7.3c-1.4.5-2.4 1.8-2.4 3.4 0 .8.3 1.6.8 2.2A3.4 3.4 0 0 0 8 18.6c.3 1 1.2 1.7 2.3 1.7h.2V4.5h-1Z" />
      <path d="M14.5 4.5A2.8 2.8 0 0 1 17 7.3c1.4.5 2.4 1.8 2.4 3.4 0 .8-.3 1.6-.8 2.2a3.4 3.4 0 0 1-2.6 5.7c-.3 1-1.2 1.7-2.3 1.7h-.2V4.5h1Z" />
      <path d="M12 4.5v16" />
    </svg>
  );
}

export function Clipboard({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1.2" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </svg>
  );
}

export function Calendar({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function Clock({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function Video({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3" y="6" width="13" height="12" rx="2.5" />
      <path d="m16 10 5-3v10l-5-3" />
    </svg>
  );
}

export function MapPin({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Mail({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Instagram({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedIn({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M5.4 3.5A2.1 2.1 0 1 0 5.4 7.7a2.1 2.1 0 0 0 0-4.2ZM3.6 9.2h3.6V21H3.6V9.2Zm6 0h3.45v1.62h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.3 2.34 4.3 5.38V21h-3.6v-5.9c0-1.4-.03-3.22-2-3.22-2 0-2.3 1.53-2.3 3.12V21H9.6V9.2Z" />
    </svg>
  );
}

export function YouTube({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  );
}

export function Menu({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Plus({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Quote({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M9.5 6C6.5 7.4 5 9.8 5 13.2V18h5v-5H7.6c.1-1.7.8-2.9 2.4-3.7L9.5 6Zm9 0c-3 1.4-4.5 3.8-4.5 7.2V18h5v-5h-2.4c.1-1.7.8-2.9 2.4-3.7L18.5 6Z" />
    </svg>
  );
}

export function Shield({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 3 5 6v5.5c0 4.2 2.9 7.8 7 9.5 4.1-1.7 7-5.3 7-9.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function HeartHandshake({ className }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 8.5 10.6 7a3 3 0 0 0-4.2 4.2l5.6 5.6 5.6-5.6A3 3 0 0 0 13.4 7L12 8.5Z" />
      <path d="M4.5 13.5 2.8 15.2a2 2 0 0 0 0 2.8l2.4 2.4a2 2 0 0 0 2.8 0l2.5-2.5" />
      <path d="m19.5 13.5 1.7 1.7a2 2 0 0 1 0 2.8l-2.4 2.4a2 2 0 0 1-2.8 0l-2.5-2.5" />
    </svg>
  );
}
