export function ProblemIllustration({ id }: { id: string }) {
  switch (id) {
    case "selisih":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-11 w-11 text-[#D95D39]"
          fill="none"
        >
          <rect
            x="6"
            y="12"
            width="36"
            height="24"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="#FFFDF9"
          />
          <circle cx="24" cy="24" r="5" stroke="#1B4332" strokeWidth="2.2" />
          <path
            d="M12 18h2M34 30h2"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "kasbon":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-11 w-11 text-[#D95D39]"
          fill="none"
        >
          <rect
            x="10"
            y="8"
            width="28"
            height="32"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="#FFFDF9"
          />
          <path
            d="M17 17h14M17 24h10M17 31h7"
            stroke="#1B4332"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="33" cy="31" r="3" fill="currentColor" />
        </svg>
      );
    case "stok":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-11 w-11 text-[#D95D39]"
          fill="none"
        >
          <path
            d="M10 17l14-7 14 7v15l-14 7-14-7V17z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="#FFFDF9"
            strokeLinejoin="round"
          />
          <path
            d="M10 17l14 7 14-7M24 24v15"
            stroke="#1B4332"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-11 w-11 text-[#D95D39]"
          fill="none"
        >
          <path
            d="M12 10h18l6 6v22a2 2 0 01-2 2H12a2 2 0 01-2-2V12a2 2 0 012-2z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="#FFFDF9"
          />
          <path
            d="M16 22h16M16 28h10"
            stroke="#1B4332"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function FeatureIcon({ id }: { id: string }) {
  const baseClass = "h-5 w-5 text-[#1B4332]";
  switch (id) {
    case "kasir":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h4" strokeLinecap="round" />
        </svg>
      );
    case "stok":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 7l-8-4-8 4v10l8 4 8-4V7z" strokeLinejoin="round" />
          <path d="M4 7l8 4 8-4M12 11v10" strokeLinejoin="round" />
        </svg>
      );
    case "struk":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinejoin="round" />
        </svg>
      );
    case "laporan":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19h16M7 15v-4M12 15V7M17 15v-7" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12.55a11 11 0 0114.08 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" strokeLinecap="round" />
        </svg>
      );
  }
}
