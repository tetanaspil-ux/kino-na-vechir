import { localizeGenre } from './genreTranslations';
import { type FullLangPack, type LangCode, UI_PACKS } from './i18n';
import { getQuestionsForLang, QUESTIONS_120 } from './quizQuestions';

export { type FullLangPack, type LangCode, UI_PACKS };
export { getQuestionsForLang };

export interface LangPack {
  brand: string;
  sub: string;
  lang: string;
  quiz: string;
  search: string;
  room: string;
}

export interface QuizOption {
  emoji: string;
  label: string;
  term: string;
}

export interface QuizQuestion {
  q: string;
  opts: QuizOption[];
}

export type MediaKind = 'movie' | 'series' | 'direct' | 'recommendation';

export interface MediaItem {
  title: string;
  type: string;
  genre: string;
  year: string;
  artwork: string;
  desc: string;
  kind?: MediaKind;
}

export interface WatchLink {
  emoji: string;
  label: string;
  href: string;
  variant: 'amber' | 'emerald' | 'indigo' | 'neutral';
}

export interface WatchLinkGroup {
  groupLabel: string;
  tone: 'legal' | 'unofficial';
  links: WatchLink[];
}

export const LANG_OPTIONS: Array<{ value: LangCode; flag: string; label: string }> = [
  { value: 'uk', flag: '🇺🇦', label: '🇺🇦 UK' },
  { value: 'pl', flag: '🇵🇱', label: '🇵🇱 PL' },
  { value: 'de', flag: '🇩🇪', label: '🇩🇪 DE' },
  { value: 'fr', flag: '🇫🇷', label: '🇫🇷 FR' },
  { value: 'cs', flag: '🇨🇿', label: '🇨🇿 CS' },
  { value: 'sk', flag: '🇸🇰', label: '🇸🇰 SK' },
  { value: 'lt', flag: '🇱🇹', label: '🇱🇹 LT' },
  { value: 'lv', flag: '🇱🇻', label: '🇱🇻 LV' },
  { value: 'et', flag: '🇪🇪', label: '🇪🇪 ET' },
  { value: 'ro', flag: '🇷🇴', label: '🇷🇴 RO' },
  { value: 'it', flag: '🇮🇹', label: '🇮🇹 IT' },
  { value: 'es', flag: '🇪🇸', label: '🇪🇸 ES' },
  { value: 'sv', flag: '🇸🇪', label: '🇸🇪 SV' },
  { value: 'fi', flag: '🇫🇮', label: '🇫🇮 FI' },
  { value: 'da', flag: '🇩🇰', label: '🇩🇰 DA' },
  { value: 'nl', flag: '🇳🇱', label: '🇳🇱 NL' },
];

export const LANGS: Record<LangCode, LangPack> = Object.fromEntries(
  (Object.keys(UI_PACKS) as LangCode[]).map((code) => {
    const p = UI_PACKS[code];
    return [
      code,
      {
        brand: p.brand,
        sub: p.sub,
        lang: p.langLabel,
        quiz: p.quizTab,
        search: p.searchTab,
        room: p.roomTab,
      },
    ];
  })
) as Record<LangCode, LangPack>;

export const QUICK_SEARCH_TAGS: Array<{ query: string; emoji: string; label: string }> = [
  { query: 'Arcane', emoji: '🎨', label: 'Arcane' },
  { query: 'Frieren', emoji: '🌸', label: 'Frieren' },
  { query: 'Severance', emoji: '🕵️', label: 'Severance' },
  { query: 'Dune', emoji: '🚀', label: 'Dune' },
  { query: 'The Glory', emoji: '🏮', label: 'The Glory' },
  { query: 'Ted Lasso', emoji: '☀️', label: 'Ted Lasso' },
];

export interface QuizLengthMode {
  id: 'blitz' | 'standard' | 'deep' | 'max';
  count: 30 | 50 | 100 | 120;
  emoji: string;
  label: string;
  shortLabel: string;
}

export function getQuizLengthModes(pack: FullLangPack = UI_PACKS.uk): QuizLengthMode[] {
  return [
    {
      id: 'blitz',
      count: 30,
      emoji: '⚡',
      label: pack.modes.blitzLabel,
      shortLabel: pack.modes.blitzShort,
    },
    {
      id: 'standard',
      count: 50,
      emoji: '🎯',
      label: pack.modes.standardLabel,
      shortLabel: pack.modes.standardShort,
    },
    {
      id: 'deep',
      count: 100,
      emoji: '🎬',
      label: pack.modes.deepLabel,
      shortLabel: pack.modes.deepShort,
    },
    {
      id: 'max',
      count: 120,
      emoji: '🔥',
      label: pack.modes.maxLabel,
      shortLabel: pack.modes.maxShort,
    },
  ];
}

export const QUIZ_LENGTH_MODES: QuizLengthMode[] = getQuizLengthModes(UI_PACKS.uk);

export const QUESTIONS: QuizQuestion[] = QUESTIONS_120;

export function resolveMediaDisplay(
  item: MediaItem,
  pack: FullLangPack = UI_PACKS.uk
): {
  type: string;
  genre: string;
  desc: string;
  kind: MediaKind;
} {
  const inferredKind: MediaKind =
    item.kind ||
    (item.type.includes('📺')
      ? 'series'
      : item.type.includes('🔎')
        ? 'direct'
        : item.type.includes('✨')
          ? 'recommendation'
          : 'movie');

  const lang: LangCode =
    ((Object.entries(UI_PACKS).find(([, p]) => p === pack)?.[0] as LangCode | undefined) || 'uk');

  if (inferredKind === 'direct') {
    return {
      kind: 'direct',
      type: pack.directQueryType,
      genre: pack.externalSearchGenre,
      desc: pack.directQueryDesc,
    };
  }

  if (inferredKind === 'recommendation') {
    return {
      kind: 'recommendation',
      type: pack.recItemType,
      genre: pack.recItemGenre,
      desc: pack.recItemDesc,
    };
  }

  const localizedGenre = localizeGenre(item.genre, lang);

  if (inferredKind === 'series') {
    return {
      kind: 'series',
      type: pack.seriesType,
      genre: localizedGenre,
      desc: item.desc,
    };
  }

  return {
    kind: 'movie',
    type: pack.movieType,
    genre: localizedGenre,
    desc: item.desc,
  };
}

export function buildGroupedWatchLinks(
  title: string,
  pack: FullLangPack = UI_PACKS.uk
): WatchLinkGroup[] {
  const clean = String(title || '').replace(/\s*\([^)]*\)\s*$/, '').trim() || title;
  const encoded = encodeURIComponent(clean);

  return [
    {
      groupLabel: pack.watchLegal,
      tone: 'legal',
      links: [
        {
          emoji: '🎬',
          label: 'JustWatch',
          href: `https://www.justwatch.com/ua/search?q=${encoded}`,
          variant: 'emerald',
        },
        {
          emoji: '🎞️',
          label: 'TMDb',
          href: `https://www.themoviedb.org/search?query=${encoded}`,
          variant: 'indigo',
        },
        {
          emoji: '📺',
          label: pack.watchStreaming,
          href: `https://www.google.com/search?q=${encodeURIComponent(`${clean} watch online megogo netflix`)}`,
          variant: 'neutral',
        },
      ],
    },
    {
      groupLabel: pack.watchUnofficial,
      tone: 'unofficial',
      links: [
        {
          emoji: '⚡',
          label: 'UAFIX',
          href: `https://uafix.net/index.php?do=search&subaction=search&story=${encoded}`,
          variant: 'amber',
        },
        {
          emoji: '🔎',
          label: pack.watchSearchOnline,
          href: `https://www.google.com/search?q=${encodeURIComponent(`${clean} watch online`)}`,
          variant: 'neutral',
        },
      ],
    },
  ];
}

export function buildWatchLinks(
  title: string,
  pack: FullLangPack = UI_PACKS.uk
): WatchLink[] {
  return buildGroupedWatchLinks(title, pack).flatMap((group) => group.links);
}

export function getSelectedTermsFromQuiz(
  answers: Record<number, number>,
  maxQuestions = QUESTIONS.length,
  lang: LangCode = 'uk'
): string[] {
  const questions = getQuestionsForLang(lang);
  const terms: string[] = [];
  Object.keys(answers).forEach((qIdxStr) => {
    const qIdx = Number.parseInt(qIdxStr, 10);
    if (qIdx >= maxQuestions) return;
    const qObj = questions[qIdx];
    const optIdx = answers[qIdx];
    if (qObj && qObj.opts[optIdx]) {
      terms.push(qObj.opts[optIdx].term);
    }
  });

  if (!terms.length) {
    return ['Arcane', 'Frieren', 'Severance', 'Dune', 'The Glory'];
  }

  const keywords: string[] = [];
  terms.forEach((t) => {
    t.split(' ').forEach((w) => {
      if (w.length > 3) keywords.push(w);
    });
  });

  const chosen: string[] = [];
  const step = Math.max(1, Math.floor(keywords.length / 4));
  for (let i = 0; i < keywords.length && chosen.length < 4; i += step) {
    if (!chosen.includes(keywords[i])) {
      chosen.push(keywords[i]);
    }
  }
  return chosen.length ? chosen : ['Arcane', 'Frieren', 'Severance', 'Dune', 'The Glory'];
}

interface ITunesResult {
  trackName?: string;
  collectionName?: string;
  primaryGenreName?: string;
  releaseDate?: string;
  artworkUrl100?: string;
  shortDescription?: string;
  longDescription?: string;
}

const apiCache: Record<string, MediaItem[]> = {};

export async function searchExternalApi(query: string, limitPerType = 6): Promise<MediaItem[]> {
  const q = String(query || '').trim();
  if (!q) return [];
  const key = `${q.toLowerCase()}_${limitPerType}`;
  if (apiCache[key]) return apiCache[key];

  const movieUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=movie&limit=${limitPerType}`;
  const tvUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=tvShow&limit=${limitPerType}`;

  const safeFetch = async (url: string): Promise<{ results: ITunesResult[] }> => {
    try {
      const res = await fetch(url);
      if (!res.ok) return { results: [] };
      return (await res.json()) as { results: ITunesResult[] };
    } catch {
      return { results: [] };
    }
  };

  const [moviesRes, tvRes] = await Promise.all([safeFetch(movieUrl), safeFetch(tvUrl)]);

  const seen = new Set<string>();
  const merged: MediaItem[] = [];

  (moviesRes.results || []).forEach((item) => {
    const title = item.trackName || item.collectionName;
    if (!title) return;
    const norm = title.toLowerCase();
    if (seen.has(norm)) return;
    seen.add(norm);
    merged.push({
      title,
      type: UI_PACKS.uk.movieType,
      genre: item.primaryGenreName || '',
      year: (item.releaseDate || '').slice(0, 4),
      artwork: (item.artworkUrl100 || '').replace('100x100', '400x400'),
      desc: item.shortDescription || item.longDescription || '',
      kind: 'movie',
    });
  });

  (tvRes.results || []).forEach((item) => {
    const title = item.collectionName || item.trackName;
    if (!title) return;
    const norm = title.toLowerCase();
    if (seen.has(norm)) return;
    seen.add(norm);
    merged.push({
      title,
      type: UI_PACKS.uk.seriesType,
      genre: item.primaryGenreName || '',
      year: (item.releaseDate || '').slice(0, 4),
      artwork: (item.artworkUrl100 || '').replace('100x100', '400x400'),
      desc: item.longDescription || item.shortDescription || '',
      kind: 'series',
    });
  });

  apiCache[key] = merged;
  return merged;
}
