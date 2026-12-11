import { useEffect, useMemo, useState } from 'react';
import { Clapperboard, Film, Sparkles, Tv } from 'lucide-react';
import type { MediaKind } from '../data/kinoData';

interface CinematicBannerProps {
  title: string;
  type: string;
  genre: string;
  year?: string;
  artwork?: string;
  mediaKind?: MediaKind;
  variant?: 'card' | 'featured';
}

interface BannerTheme {
  gradient: string;
  glow: string;
  accentText: string;
}

const CINEMATIC_THEMES: BannerTheme[] = [
  {
    gradient: 'bg-gradient-to-br from-[#2a1220] via-[#171929] to-[#261914]',
    glow: 'bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,94,0.28),transparent_60%)]',
    accentText: 'text-rose-200/85',
  },
  {
    gradient: 'bg-gradient-to-br from-[#111c33] via-[#131826] to-[#1e152e]',
    glow: 'bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.28),transparent_60%)]',
    accentText: 'text-indigo-200/85',
  },
  {
    gradient: 'bg-gradient-to-br from-[#271a10] via-[#171824] to-[#241320]',
    glow: 'bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.26),transparent_60%)]',
    accentText: 'text-amber-200/85',
  },
  {
    gradient: 'bg-gradient-to-br from-[#0f2424] via-[#131926] to-[#1b172b]',
    glow: 'bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.24),transparent_60%)]',
    accentText: 'text-emerald-200/85',
  },
  {
    gradient: 'bg-gradient-to-br from-[#22152e] via-[#151828] to-[#10202e]',
    glow: 'bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.25),transparent_60%)]',
    accentText: 'text-purple-200/85',
  },
];

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function selectTheme(title: string, genre: string, type: string): BannerTheme {
  const g = `${genre} ${type}`.toLowerCase();
  if (g.includes('sci-fi') || g.includes('фантаст') || g.includes('action') || g.includes('екшн') || g.includes('трилер')) {
    return CINEMATIC_THEMES[1];
  }
  if (g.includes('comedy') || g.includes('комед') || g.includes('family') || g.includes('анімац')) {
    return CINEMATIC_THEMES[2];
  }
  if (g.includes('romance') || g.includes('романт') || g.includes('drama') || g.includes('драм')) {
    return CINEMATIC_THEMES[0];
  }
  if (g.includes('anime') || g.includes('аніме') || g.includes('fantasy') || g.includes('фентез')) {
    return CINEMATIC_THEMES[4];
  }
  const idx = hashSeed(`${title}:${genre}`) % CINEMATIC_THEMES.length;
  return CINEMATIC_THEMES[idx];
}

function getTitleInitials(title: string): string {
  const words = title
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return 'КН';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function isValidHttpUrl(url: string): boolean {
  return /^https?:\/\/\S+$/i.test(url);
}

export function CinematicBanner({
  title,
  type,
  genre,
  year,
  artwork,
  mediaKind,
  variant = 'card',
}: CinematicBannerProps) {
  const cleanArtwork = useMemo(() => (artwork || '').trim(), [artwork]);
  const hasValidArtworkUrl = useMemo(() => isValidHttpUrl(cleanArtwork), [cleanArtwork]);
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'fallback'>(() =>
    hasValidArtworkUrl ? 'loading' : 'fallback'
  );

  useEffect(() => {
    if (!hasValidArtworkUrl) {
      setImgState('fallback');
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setImgState('fallback');
      return;
    }

    let cancelled = false;
    setImgState('loading');

    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.decoding = 'async';

    const slowTimer = window.setTimeout(() => {
      if (!cancelled) {
        setImgState((prev) => (prev === 'loading' ? 'fallback' : prev));
      }
    }, 4500);

    probe.onload = () => {
      window.clearTimeout(slowTimer);
      if (!cancelled) {
        setImgState('loaded');
      }
    };

    probe.onerror = () => {
      window.clearTimeout(slowTimer);
      if (!cancelled) {
        setImgState('fallback');
      }
    };

    probe.src = cleanArtwork;

    return () => {
      cancelled = true;
      window.clearTimeout(slowTimer);
      probe.onload = null;
      probe.onerror = null;
    };
  }, [cleanArtwork, hasValidArtworkUrl]);

  const theme = useMemo(() => selectTheme(title, genre, type), [title, genre, type]);
  const initials = useMemo(() => getTitleInitials(title), [title]);

  const lowerType = type.toLowerCase();
  const isSeries =
    mediaKind === 'series' ||
    type.includes('📺') ||
    lowerType.includes('серіал') ||
    lowerType.includes('serial') ||
    lowerType.includes('serie') ||
    lowerType.includes('sarja') ||
    lowerType.includes('sari');
  const isDirect =
    mediaKind === 'direct' ||
    mediaKind === 'recommendation' ||
    type.includes('🔎') ||
    type.includes('✨');
  const isFeatured = variant === 'featured';

  const containerHeight = isFeatured ? 'h-28 sm:h-32' : 'h-24 sm:h-28';

  const cleanType = type.trim();
  const cleanGenre = genre.trim();
  const showGenre =
    Boolean(cleanGenre) &&
    !cleanType.toLowerCase().includes(cleanGenre.toLowerCase());

  return (
    <div
      className={`relative w-full ${containerHeight} overflow-hidden select-none bg-[#121622] ${
        isFeatured ? 'rounded-xl border border-rose-500/25' : 'rounded-t-2xl'
      }`}
    >
      {/* Layer 1: Always-present cinematic gradient backdrop (zero layout shift / CLS) */}
      <div className={`absolute inset-0 ${theme.gradient}`} />
      <div className={`absolute inset-0 ${theme.glow}`} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/35 to-transparent"
      />
      {imgState === 'loading' && (
        <div
          aria-hidden="true"
          className="cinema-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        />
      )}

      {/* Layer 2: Clean cinematic fallback emblem (no truncated duplicate title) */}
      {imgState !== 'loaded' && (
        <div className="absolute inset-0 flex items-center justify-between px-4 pb-6 pt-3">
          <div className="w-11 h-11 rounded-xl bg-black/30 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center shrink-0 shadow-inner">
            {isSeries ? (
              <Tv className={`w-3.5 h-3.5 mb-0.5 ${theme.accentText}`} aria-hidden="true" />
            ) : isDirect ? (
              <Sparkles className={`w-3.5 h-3.5 mb-0.5 ${theme.accentText}`} aria-hidden="true" />
            ) : (
              <Film className={`w-3.5 h-3.5 mb-0.5 ${theme.accentText}`} aria-hidden="true" />
            )}
            <span className="text-[10px] font-bold tracking-wider text-white/85 tabular-nums leading-none">
              {initials}
            </span>
          </div>
          <Clapperboard
            aria-hidden="true"
            className="w-12 h-12 text-white/[0.07] shrink-0 -rotate-12"
          />
        </div>
      )}

      {/* Layer 3: Original title poster displayed inside horizontal banner strip once verified */}
      {imgState === 'loaded' && hasValidArtworkUrl && (
        <img
          src={cleanArtwork}
          alt={title}
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setImgState('fallback')}
          className="relative z-10 w-full h-full object-cover object-[center_24%]"
        />
      )}

      {/* Layer 4: Smooth horizontal & vertical gradient scrim for text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#121726]/85 via-[#121726]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 ${
          isFeatured
            ? 'bg-gradient-to-t from-[#18121f] via-[#18121f]/40 to-black/20'
            : 'bg-gradient-to-t from-[#1b2132] via-[#1b2132]/40 to-black/20'
        }`}
      />

      {/* Bottom metadata strip inside banner */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-4 py-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
        <span className="min-w-0 drop-shadow-sm">
          <span>{cleanType}</span>
          {showGenre && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-slate-400">
                ·
              </span>
              <span className="text-slate-200">{cleanGenre}</span>
            </>
          )}
        </span>
        {year && (
          <span className="tabular-nums text-slate-200/95 shrink-0 drop-shadow-sm">
            {year}
          </span>
        )}
      </div>
    </div>
  );
}
