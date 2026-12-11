interface LangFlagProps {
  code: string;
}

export function LangFlag({ code }: LangFlagProps) {
  const c = code.toLowerCase();

  return (
    <svg
      viewBox="0 0 24 18"
      className="w-5 h-[15px] rounded-[3px] shrink-0 ring-1 ring-white/20 shadow-xs"
      aria-hidden="true"
    >
      {c === 'uk' && (
        <>
          <rect width="24" height="9" fill="#0057B7" />
          <rect y="9" width="24" height="9" fill="#FFD700" />
        </>
      )}
      {c === 'pl' && (
        <>
          <rect width="24" height="9" fill="#FFFFFF" />
          <rect y="9" width="24" height="9" fill="#DC143C" />
        </>
      )}
      {c === 'de' && (
        <>
          <rect width="24" height="6" fill="#000000" />
          <rect y="6" width="24" height="6" fill="#DD0000" />
          <rect y="12" width="24" height="6" fill="#FFCE00" />
        </>
      )}
      {c === 'fr' && (
        <>
          <rect width="8" height="18" fill="#0055A4" />
          <rect x="8" width="8" height="18" fill="#FFFFFF" />
          <rect x="16" width="8" height="18" fill="#EF4135" />
        </>
      )}
      {c === 'cs' && (
        <>
          <rect width="24" height="9" fill="#FFFFFF" />
          <rect y="9" width="24" height="9" fill="#D7141A" />
          <polygon points="0,0 12,9 0,18" fill="#11457E" />
        </>
      )}
      {c === 'sk' && (
        <>
          <rect width="24" height="6" fill="#FFFFFF" />
          <rect y="6" width="24" height="6" fill="#0B4EA2" />
          <rect y="12" width="24" height="6" fill="#EE1C25" />
          <path d="M5,4.5 h4.5 v4.2 c0,2.2 -2.25,3.5 -2.25,3.5 s-2.25,-1.3 -2.25,-3.5 z" fill="#EE1C25" stroke="#FFFFFF" strokeWidth="0.7" />
          <rect x="6.85" y="5.6" width="0.8" height="4.2" fill="#FFFFFF" />
          <rect x="5.9" y="6.8" width="2.7" height="0.7" fill="#FFFFFF" />
        </>
      )}
      {c === 'lt' && (
        <>
          <rect width="24" height="6" fill="#FDB913" />
          <rect y="6" width="24" height="6" fill="#006A44" />
          <rect y="12" width="24" height="6" fill="#C1272D" />
        </>
      )}
      {c === 'lv' && (
        <>
          <rect width="24" height="18" fill="#9E3039" />
          <rect y="7" width="24" height="4" fill="#FFFFFF" />
        </>
      )}
      {c === 'et' && (
        <>
          <rect width="24" height="6" fill="#0072CE" />
          <rect y="6" width="24" height="6" fill="#000000" />
          <rect y="12" width="24" height="6" fill="#FFFFFF" />
        </>
      )}
      {c === 'ro' && (
        <>
          <rect width="8" height="18" fill="#002B7F" />
          <rect x="8" width="8" height="18" fill="#FCD116" />
          <rect x="16" width="8" height="18" fill="#CE1126" />
        </>
      )}
      {c === 'it' && (
        <>
          <rect width="8" height="18" fill="#009246" />
          <rect x="8" width="8" height="18" fill="#FFFFFF" />
          <rect x="16" width="8" height="18" fill="#CE2B37" />
        </>
      )}
      {c === 'es' && (
        <>
          <rect width="24" height="4.5" fill="#AA151B" />
          <rect y="4.5" width="24" height="9" fill="#F1BF00" />
          <rect y="13.5" width="24" height="4.5" fill="#AA151B" />
          <rect x="5.5" y="6.8" width="2.6" height="4.2" rx="0.6" fill="#AA151B" />
        </>
      )}
      {c === 'sv' && (
        <>
          <rect width="24" height="18" fill="#006AA7" />
          <rect x="6.5" width="3.5" height="18" fill="#FECC00" />
          <rect y="7.25" width="24" height="3.5" fill="#FECC00" />
        </>
      )}
      {c === 'fi' && (
        <>
          <rect width="24" height="18" fill="#FFFFFF" />
          <rect x="6.5" width="3.8" height="18" fill="#003580" />
          <rect y="7.1" width="24" height="3.8" fill="#003580" />
        </>
      )}
      {c === 'da' && (
        <>
          <rect width="24" height="18" fill="#C60C30" />
          <rect x="6.5" width="3" height="18" fill="#FFFFFF" />
          <rect y="7.5" width="24" height="3" fill="#FFFFFF" />
        </>
      )}
      {c === 'nl' && (
        <>
          <rect width="24" height="6" fill="#AE1C28" />
          <rect y="6" width="24" height="6" fill="#FFFFFF" />
          <rect y="12" width="24" height="6" fill="#21468B" />
        </>
      )}
    </svg>
  );
}
