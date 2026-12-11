import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  X,
} from 'lucide-react';
import { CinematicBanner } from './components/CinematicBanner';
import { LangFlag } from './components/LangFlag';
import { MediaCard, WatchLinksBar } from './components/MediaCard';
import {
  getQuestionsForLang,
  getQuizLengthModes,
  getSelectedTermsFromQuiz,
  LANG_OPTIONS,
  type LangCode,
  type MediaItem,
  QUICK_SEARCH_TAGS,
  resolveMediaDisplay,
  searchExternalApi,
  UI_PACKS,
} from './data/kinoData';

type ViewName = 'quiz' | 'search' | 'room';

interface FeedbackItem {
  id: string;
  rating: number;
  author: string;
  text: string;
  date: string;
}

type SearchStatusState =
  | { kind: 'idle' }
  | { kind: 'searching'; query: string }
  | { kind: 'empty'; query: string }
  | { kind: 'found'; query: string; count: number };

type RecSubtitleState =
  | { kind: 'default' }
  | { kind: 'matched'; queries: string[] }
  | { kind: 'popular'; queries: string[] };

const LETTERS_UK = ['А', 'Б', 'В', 'Г', 'Д'] as const;
const LETTERS_LATIN = ['A', 'B', 'C', 'D', 'E'] as const;

export default function App() {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem('knv_lang');
      return saved && saved in UI_PACKS ? (saved as LangCode) : 'uk';
    } catch {
      return 'uk';
    }
  });

  const [view, setView] = useState<ViewName>('quiz');
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  // Quiz state
  const [quizLength, setQuizLength] = useState<30 | 50 | 100 | 120>(30);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchStatus, setSearchStatus] = useState<SearchStatusState>({ kind: 'idle' });
  const [searchResults, setSearchResults] = useState<MediaItem[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const searchTimerRef = useRef<number | null>(null);

  // Recommendations & Roulette state
  const [recSubtitle, setRecSubtitle] = useState<RecSubtitleState>({ kind: 'default' });
  const [recItems, setRecItems] = useState<MediaItem[]>([]);
  const [isRecLoading, setIsRecLoading] = useState<boolean>(false);
  const [roulettePick, setRoulettePick] = useState<MediaItem | null>(null);

  // Couple's room state
  const [roomCode, setRoomCode] = useState<string>('');
  const [joinCodeInput, setJoinCodeInput] = useState<string>('');

  // Donate modal, Feedback modal & Toast
  const [donateOpen, setDonateOpen] = useState<boolean>(false);
  const [feedbackOpen, setFeedbackOpen] = useState<boolean>(false);
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackAuthor, setFeedbackAuthor] = useState<string>('');
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>(() => {
    try {
      const saved = localStorage.getItem('knv_feedbacks');
      return saved ? (JSON.parse(saved) as FeedbackItem[]) : [];
    } catch {
      return [];
    }
  });
  const [toastMsg, setToastMsg] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const pack = UI_PACKS[lang] || UI_PACKS.uk;
  const optionLetters = lang === 'uk' ? LETTERS_UK : LETTERS_LATIN;
  const quizLengthModes = getQuizLengthModes(pack);
  const activeLangOption = LANG_OPTIONS.find((opt) => opt.value === lang) || LANG_OPTIONS[0];

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
    }, 2800);
  }, []);

  const copyText = useCallback(
    async (text: string, msg?: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(msg || pack.toasts.copied);
      } catch {
        showToast(pack.toasts.copyFailed);
      }
    },
    [pack.toasts.copied, pack.toasts.copyFailed, showToast]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    const subLead = pack.sub.split(' · ')[0] || pack.sub;
    document.title =
      lang === 'uk'
        ? 'КіноНаВечір · Підбір кіно для одного чи удвох'
        : `${pack.brand} · ${subLead}`;
    try {
      localStorage.setItem('knv_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, pack.brand, pack.sub]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    if (!donateOpen && !feedbackOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDonateOpen(false);
        setFeedbackOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [donateOpen, feedbackOpen]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) window.clearTimeout(searchTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const navigateTo = useCallback((nextView: ViewName) => {
    setView(nextView);
    if (typeof window !== 'undefined' && window.scrollY > 120) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  const executeUserSearch = useCallback(async (rawQuery: string) => {
    const q = String(rawQuery || '').trim();
    if (!q) {
      setSearchStatus({ kind: 'idle' });
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    setSearchStatus({ kind: 'searching', query: q });
    const items = await searchExternalApi(q, 6);
    setIsSearching(false);

    if (!items.length) {
      setSearchStatus({ kind: 'empty', query: q });
      setSearchResults([
        {
          title: q,
          type: '🔎',
          genre: '',
          year: '',
          artwork: '',
          desc: '',
          kind: 'direct',
        },
      ]);
      return;
    }

    setSearchStatus({ kind: 'found', query: q, count: items.length });
    setSearchResults(items.slice(0, 8));
  }, []);

  const loadRecommendationsFromQuiz = useCallback(
    async (currentAnswers: Record<number, number>, maxCount = quizLength) => {
      const queries = getSelectedTermsFromQuiz(currentAnswers, maxCount, lang);
      const hasAnswers = Object.keys(currentAnswers).some(
        (k) => Number.parseInt(k, 10) < maxCount
      );
      setRecSubtitle(
        hasAnswers
          ? { kind: 'matched', queries }
          : { kind: 'popular', queries }
      );
      setIsRecLoading(true);

      const groups = await Promise.all(queries.map((q) => searchExternalApi(q, 2)));
      const seen = new Set<string>();
      const list: MediaItem[] = [];

      groups.forEach((grp) => {
        grp.forEach((item) => {
          const key = item.title.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            list.push(item);
          }
        });
      });

      const finalItems = list.length
        ? list.slice(0, 8)
        : queries.map((q) => ({
            title: q,
            type: '✨',
            genre: '',
            year: '',
            artwork: '',
            desc: '',
            kind: 'recommendation' as const,
          }));

      setRecItems(finalItems);
      setIsRecLoading(false);
    },
    [lang, quizLength]
  );

  const activeQuestions = getQuestionsForLang(lang).slice(0, quizLength);

  const safeQuizIdx = Math.min(quizIdx, activeQuestions.length - 1);

  const visibleStepIndices = Array.from(
    new Set(
      [
        0,
        safeQuizIdx - 2,
        safeQuizIdx - 1,
        safeQuizIdx,
        safeQuizIdx + 1,
        safeQuizIdx + 2,
        activeQuestions.length - 1,
      ].filter((idx) => idx >= 0 && idx < activeQuestions.length)
    )
  ).sort((a, b) => a - b);

  const handleSelectQuizOption = (optIdx: number) => {
    const nextAnswers = { ...answers, [safeQuizIdx]: optIdx };
    setAnswers(nextAnswers);

    if (safeQuizIdx < activeQuestions.length - 1) {
      setQuizIdx(safeQuizIdx + 1);
    } else {
      navigateTo('search');
      void loadRecommendationsFromQuiz(nextAnswers, quizLength);
    }
  };

  const handleOpenSearchTab = () => {
    navigateTo('search');
    if (!recItems.length && !isRecLoading) {
      void loadRecommendationsFromQuiz(answers, quizLength);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchTimerRef.current) window.clearTimeout(searchTimerRef.current);
    void executeUserSearch(searchQuery);
  };

  const handleSearchInputChange = (val: string) => {
    setSearchQuery(val);
    if (searchTimerRef.current) window.clearTimeout(searchTimerRef.current);
    searchTimerRef.current = window.setTimeout(() => {
      void executeUserSearch(val);
    }, 380);
  };

  const handleQuickTag = (q: string) => {
    setSearchQuery(q);
    if (searchTimerRef.current) window.clearTimeout(searchTimerRef.current);
    void executeUserSearch(q);
  };

  const handleRoulette = () => {
    if (!recItems.length) {
      showToast(pack.toasts.loadingList);
      return;
    }
    const pick = recItems[Math.floor(Math.random() * recItems.length)];
    setRoulettePick(pick);
    showToast(`${pack.toasts.roulettePicked} ${pick.title}`);
  };

  const handleCreateRoom = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setRoomCode(code);
    showToast(`${pack.toasts.roomCreated} ${code}`);
  };

  const handleJoinRoom = () => {
    const clean = joinCodeInput.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (clean.length < 4) {
      showToast(pack.toasts.roomInvalidCode);
      return;
    }
    setRoomCode(clean);
    setJoinCodeInput('');
    showToast(`${pack.toasts.roomJoined} ${clean}`);
  };

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = feedbackText.trim();
    if (!trimmed) {
      showToast(pack.toasts.feedbackEmpty);
      return;
    }
    const dateLocale = lang === 'uk' ? 'uk-UA' : lang;
    const newItem: FeedbackItem = {
      id: `${Date.now()}`,
      rating: feedbackRating,
      author: feedbackAuthor.trim() || pack.feedbackDefaultAuthor,
      text: trimmed,
      date: new Date().toLocaleDateString(dateLocale),
    };
    const updated = [newItem, ...feedbackList].slice(0, 10);
    setFeedbackList(updated);
    try {
      localStorage.setItem('knv_feedbacks', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    setFeedbackText('');
    setFeedbackAuthor('');
    setFeedbackRating(5);
    showToast(pack.toasts.feedbackThanks);
  };

  const currentQ = activeQuestions[safeQuizIdx];
  const answeredCount = activeQuestions.reduce(
    (acc, _, idx) => acc + (answers[idx] !== undefined ? 1 : 0),
    0
  );
  const progressPct = Math.round((answeredCount / activeQuestions.length) * 100);

  const formattedSearchStatus = (() => {
    if (searchStatus.kind === 'idle') return '';
    if (searchStatus.kind === 'searching') {
      return `${pack.searchingStatus} «${searchStatus.query}»...`;
    }
    if (searchStatus.kind === 'empty') {
      return `«${searchStatus.query}» — ${pack.searchEmptyStatus}`;
    }
    return `${pack.searchFoundPrefix} ${searchStatus.count} ${pack.searchFoundFor} «${searchStatus.query}»`;
  })();

  const formattedRecSubtitle = (() => {
    if (recSubtitle.kind === 'default') return pack.recDefaultSub;
    if (recSubtitle.kind === 'matched') {
      return `${pack.recMatchedSub} ${recSubtitle.queries.join(', ')}`;
    }
    return `${pack.recPopularSub} ${recSubtitle.queries.join(', ')}`;
  })();

  const rouletteDisplay = roulettePick ? resolveMediaDisplay(roulettePick, pack) : null;

  return (
    <div className="min-h-screen pb-14">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-rose-500 focus:text-white focus:font-bold focus:shadow-lg"
      >
        {pack.skipToContent}
      </a>

      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-6">
        {/* Шапка додатку */}
        <header className="glass-card rounded-3xl p-4 sm:p-5 mb-4 sm:mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 mb-4">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div
                aria-hidden="true"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-2xl shadow-lg shadow-rose-500/25 shrink-0"
              >
                🎬
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                  {pack.brand}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-snug mt-0.5">
                  {pack.sub}
                </p>
              </div>
            </div>

            {/* Панель дій: Відгук + Поділитися + Перемикач мов із прапорцями */}
            <div className="self-start sm:self-auto flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="min-h-[42px] px-3 py-1.5 rounded-xl soft-panel text-xs font-bold text-slate-100 hover:border-rose-400 hover:text-white inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <span aria-hidden="true">💬</span>
                <span>{pack.feedbackBtn}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  void copyText(
                    window.location.href || 'https://kino-na-vechir.netlify.app/',
                    pack.toasts.linkCopied
                  )
                }
                className="min-h-[42px] px-3 py-1.5 rounded-xl soft-panel text-xs font-bold text-slate-100 hover:border-slate-500 hover:text-white inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <span aria-hidden="true">📤</span>
                <span>{pack.shareBtn}</span>
              </button>

              <div
                ref={langMenuRef}
                className="relative flex items-center gap-2 soft-panel rounded-xl px-2.5 py-1 min-h-[42px]"
              >
                <span
                  id="lang-switcher-label"
                  className="text-xs font-bold text-slate-300 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  {pack.langLabel}
                </span>
                <button
                  id="lang-switcher"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={langMenuOpen}
                  aria-labelledby="lang-switcher-label lang-switcher"
                  onClick={() => setLangMenuOpen((prev) => !prev)}
                  className="min-h-[34px] bg-[#0e121d] text-white border border-slate-700 hover:border-slate-500 rounded-lg px-2.5 py-1 text-xs font-bold inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer transition"
                >
                  <LangFlag code={activeLangOption.value} />
                  <span>{activeLangOption.value.toUpperCase()}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                      langMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {langMenuOpen && (
                  <div
                    role="listbox"
                    aria-labelledby="lang-switcher-label"
                    className="absolute right-0 top-full mt-2 w-32 max-h-72 overflow-y-auto rounded-2xl bg-[#141824] border border-[#262f47] shadow-2xl p-1.5 z-50 space-y-0.5"
                  >
                    {LANG_OPTIONS.map((opt) => {
                      const isSelected = opt.value === lang;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          aria-label={opt.label}
                          onClick={() => {
                            const nextPack = UI_PACKS[opt.value];
                            setLangState(opt.value);
                            setLangMenuOpen(false);
                            showToast(`${nextPack.toasts.langChanged} ${opt.value.toUpperCase()}`);
                          }}
                          className={`w-full min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                            isSelected
                              ? 'bg-rose-500/20 text-rose-200 border border-rose-500/50'
                              : 'text-slate-200 hover:bg-[#1b2132] hover:text-white border border-transparent'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <LangFlag code={opt.value} />
                            <span>{opt.value.toUpperCase()}</span>
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Навігація */}
          <nav
            className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5"
            aria-label={pack.navAria}
          >
            <button
              type="button"
              onClick={() => navigateTo('quiz')}
              aria-current={view === 'quiz' ? 'page' : undefined}
              className={`min-h-[46px] px-3 py-2.5 rounded-xl font-bold text-[13px] sm:text-sm flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                view === 'quiz'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
                  : 'soft-panel text-slate-100 hover:border-slate-500'
              }`}
            >
              <span aria-hidden="true">🎯</span>
              <span className="leading-tight text-center">{pack.quizTab}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenSearchTab}
              aria-current={view === 'search' ? 'page' : undefined}
              className={`min-h-[46px] px-3 py-2.5 rounded-xl font-bold text-[13px] sm:text-sm flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                view === 'search'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
                  : 'soft-panel text-slate-100 hover:border-slate-500'
              }`}
            >
              <span aria-hidden="true">🔎</span>
              <span className="leading-tight text-center">{pack.searchTab}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('room')}
              aria-current={view === 'room' ? 'page' : undefined}
              className={`col-span-2 sm:col-span-1 min-h-[46px] px-3 py-2.5 rounded-xl font-bold text-[13px] sm:text-sm border flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                view === 'room'
                  ? 'bg-amber-500/25 text-amber-100 border-amber-400/70'
                  : roomCode
                    ? 'bg-emerald-500/15 text-emerald-200 border-emerald-500/45 hover:bg-emerald-500/25'
                    : 'bg-amber-500/15 text-amber-200 border-amber-500/45 hover:bg-amber-500/25'
              }`}
            >
              <span aria-hidden="true">💑</span>
              <span className="leading-tight text-center">
                {roomCode ? `${pack.roomActivePrefix}: ${roomCode}` : pack.roomTab}
              </span>
            </button>
          </nav>
        </header>

        <main id="main-content" tabIndex={-1} className="space-y-5 sm:space-y-6 focus:outline-none">
          {/* ЕКРАН 1: ІНТЕРАКТИВНИЙ ТЕСТ-ПІДБІР */}
          {view === 'quiz' && (
            <section aria-label={pack.quizSectionAria} className="view-enter">
              <div className="glass-card rounded-3xl p-4 sm:p-6">
                {/* Вибір режиму довжини тесту */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 pb-4 mb-4 border-b border-slate-800">
                  <span className="text-xs font-bold text-slate-300 inline-flex items-center gap-1.5">
                    <span aria-hidden="true">🎯</span>
                    <span>{pack.quizLengthLabel}</span>
                  </span>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2"
                    role="group"
                    aria-label={pack.quizLengthAria}
                  >
                    {quizLengthModes.map((mode) => {
                      const active = quizLength === mode.count;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setQuizLength(mode.count);
                            setQuizIdx((prev) => Math.min(prev, mode.count - 1));
                            showToast(`${mode.emoji} ${pack.toasts.modeSelected} ${mode.label}`);
                          }}
                          className={`min-h-[42px] px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 whitespace-nowrap ${
                            active
                              ? 'bg-rose-500/20 text-rose-200 border-rose-500/60'
                              : 'soft-panel text-slate-300 hover:border-slate-500 hover:text-white'
                          }`}
                        >
                          <span aria-hidden="true">{mode.emoji}</span>
                          <span className="lg:hidden">{mode.shortLabel}</span>
                          <span className="hidden lg:inline">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-300 mb-2.5">
                  <span className="font-bold text-rose-300 tabular-nums">
                    🎬 {pack.stepWord} {safeQuizIdx + 1} {pack.ofWord} {activeQuestions.length}
                  </span>
                  <span className="font-semibold tabular-nums text-slate-300">
                    {pack.filledWord} {answeredCount}/{activeQuestions.length} ({progressPct}%)
                  </span>
                </div>

                <div className="w-full h-2 bg-[#0d1019] rounded-full overflow-hidden mb-3.5">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* Компактна навігація по кроках тесту */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 mb-5"
                  aria-label={pack.stepsNavAria}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {visibleStepIndices.map((idx, pos) => {
                      const prevIdx = pos > 0 ? visibleStepIndices[pos - 1] : null;
                      const showGap = prevIdx !== null && idx - prevIdx > 1;
                      const isCurrent = idx === safeQuizIdx;
                      const isDone = answers[idx] !== undefined;
                      return (
                        <div key={idx} className="inline-flex items-center gap-1.5">
                          {showGap && (
                            <span
                              aria-hidden="true"
                              className="px-1 text-xs font-bold text-slate-500 select-none"
                            >
                              …
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setQuizIdx(idx)}
                            aria-label={`${pack.jumpToQuestion} ${idx + 1}`}
                            aria-current={isCurrent ? 'step' : undefined}
                            className={`min-h-[38px] min-w-[38px] px-2 rounded-xl text-xs font-bold tabular-nums border transition inline-flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                              isCurrent
                                ? 'bg-rose-500 text-white border-rose-400 shadow-sm shadow-rose-500/30'
                                : isDone
                                  ? 'bg-emerald-500/15 text-emerald-200 border-emerald-500/45 hover:bg-emerald-500/25'
                                  : 'soft-panel text-slate-300 hover:border-slate-500 hover:text-white'
                            }`}
                          >
                            {isDone && !isCurrent ? (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              idx + 1
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-300">
                    {pack.quizTip}
                  </p>
                </div>

                <h2 className="text-lg sm:text-xl font-extrabold text-white mb-4 leading-snug text-balance">
                  {currentQ.q}
                </h2>

                <div className="space-y-2.5 sm:space-y-3">
                  {currentQ.opts.map((opt, i) => {
                    const isSelected = answers[safeQuizIdx] === i;
                    return (
                      <button
                        key={`${safeQuizIdx}-${i}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectQuizOption(i)}
                        className={`opt-card w-full text-left px-3.5 py-3.5 sm:p-4 rounded-2xl flex items-center gap-3.5 min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                          isSelected ? 'selected' : ''
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs sm:text-sm font-extrabold shrink-0 ${
                            isSelected
                              ? 'bg-rose-500 text-white'
                              : 'bg-[#0f131f] text-slate-200 border border-slate-600'
                          }`}
                        >
                          {optionLetters[i]}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-slate-50 leading-snug inline-flex items-center gap-2">
                          <span aria-hidden="true">{opt.emoji}</span>
                          <span>{opt.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2.5 mt-6 pt-4 border-t border-slate-800">
                  <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safeQuizIdx === 0}
                      onClick={() => setQuizIdx((prev) => Math.max(0, prev - 1))}
                      className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-xl soft-panel text-sm font-semibold text-slate-200 disabled:opacity-40 hover:border-slate-500 inline-flex items-center justify-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>{pack.prevBtn}</span>
                    </button>

                    {safeQuizIdx < activeQuestions.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setQuizIdx((prev) => prev + 1)}
                        className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-xl soft-panel text-sm font-semibold text-slate-200 hover:border-slate-500 inline-flex items-center justify-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      >
                        <span>{pack.skipBtn}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setQuizIdx(0);
                        setAnswers({});
                        showToast(pack.toasts.quizReset);
                      }}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl soft-panel text-xs sm:text-sm font-semibold text-slate-200 hover:text-white inline-flex items-center justify-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <span aria-hidden="true">🔄</span>
                      <span>{pack.resetBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigateTo('search');
                        void loadRecommendationsFromQuiz(answers, quizLength);
                      }}
                      className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-200 border border-emerald-500/45 hover:bg-emerald-500/30 text-sm font-bold inline-flex items-center justify-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <span aria-hidden="true">✨</span>
                      <span>
                        {answeredCount > 0
                          ? `${pack.showPicksBtn} (${answeredCount}/${activeQuestions.length})`
                          : pack.goToPicksBtn}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ЕКРАН 2: РЕЗУЛЬТАТИ ПІДБОРУ ТА ЖИВИЙ ПОШУК */}
          {view === 'search' && (
            <section aria-label={pack.searchSectionAria} className="space-y-5 view-enter">
              {/* Живий пошук */}
              <div className="glass-card rounded-3xl p-4 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h2 className="text-lg sm:text-xl font-extrabold text-white text-balance">
                    <span aria-hidden="true">🔎 </span>
                    {pack.liveSearchTitle}
                  </h2>
                  <span className="text-xs text-indigo-300 font-semibold">
                    iTunes Search · JustWatch · TMDb · UAFIX
                  </span>
                </div>

                <p className="text-[13px] sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  {pack.liveSearchDesc}
                </p>

                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="search-input" className="sr-only">
                    {pack.searchInputLabel}
                  </label>
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchInputChange(e.target.value)}
                    placeholder={pack.searchPlaceholder}
                    className="flex-1 min-h-[48px] bg-[#0e121d] border border-slate-700 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus:border-rose-500"
                  />
                  <button
                    type="submit"
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-rose-500/20 transition active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                  >
                    {pack.findBtn}
                  </button>
                </form>

                {/* Швидкі теги для пошуку */}
                <div className="flex flex-wrap gap-2 mt-3.5" aria-label={pack.quickTagsAria}>
                  {QUICK_SEARCH_TAGS.map((tag) => (
                    <button
                      key={tag.query}
                      type="button"
                      onClick={() => handleQuickTag(tag.query)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl soft-panel text-xs sm:text-sm font-semibold text-slate-200 hover:border-rose-500 hover:text-white inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <span aria-hidden="true">{tag.emoji}</span>
                      <span>{tag.label}</span>
                    </button>
                  ))}
                </div>

                {formattedSearchStatus && (
                  <div className="text-[13px] text-slate-300 mt-4">{formattedSearchStatus}</div>
                )}

                {isSearching && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {[0, 1].map((skeletonIdx) => (
                      <div
                        key={skeletonIdx}
                        className="soft-panel rounded-2xl overflow-hidden"
                      >
                        <div className="relative h-24 sm:h-28 bg-gradient-to-br from-[#1f2437] via-[#171b29] to-[#231926] overflow-hidden">
                          <div className="cinema-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                        </div>
                        <div className="p-4 space-y-2.5">
                          <div className="h-4 w-2/3 rounded bg-slate-800" />
                          <div className="h-3 w-full rounded bg-slate-800/70" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!isSearching && searchResults.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {searchResults.map((item, idx) => (
                      <MediaCard key={`${item.kind || item.type}-${item.title}-${idx}`} item={item} pack={pack} />
                    ))}
                  </div>
                )}
              </div>

              {/* Рекомендації за результатами тесту + Рулетка */}
              <div className="glass-card rounded-3xl p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 mb-4">
                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl font-extrabold text-white text-balance">
                      <span aria-hidden="true">✨ </span>
                      {pack.recTitle}
                    </h2>
                    <p className="text-[13px] sm:text-sm text-slate-300 mt-1 leading-snug">
                      {formattedRecSubtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigateTo('quiz')}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl soft-panel text-xs sm:text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <span aria-hidden="true">🎯</span>
                      <span>{pack.changeTestBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void loadRecommendationsFromQuiz(answers)}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl soft-panel text-xs sm:text-sm font-bold text-slate-100 hover:border-slate-500 inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <span aria-hidden="true">🔄</span>
                      <span>{pack.refreshBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRoulette}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/45 hover:bg-amber-500/30 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      <span aria-hidden="true">🎲</span>
                      <span>{pack.rouletteBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Випадковий вибір рулетки з кінематографічним банером */}
                {roulettePick && rouletteDisplay && (
                  <div className="rounded-2xl p-4 sm:p-5 mb-5 bg-rose-500/10 border border-rose-500/40 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs sm:text-sm font-bold tracking-wide text-rose-200 inline-flex items-center gap-1.5">
                        <span aria-hidden="true">🎲</span>
                        <span>{pack.roulettePickedTitle}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRoulettePick(null)}
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center text-slate-300 hover:text-white rounded-xl hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                        aria-label={pack.hideRouletteAria}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-5">
                        <CinematicBanner
                          title={roulettePick.title}
                          type={rouletteDisplay.type}
                          genre={rouletteDisplay.genre}
                          year={roulettePick.year}
                          artwork={roulettePick.artwork}
                          mediaKind={rouletteDisplay.kind}
                          variant="featured"
                        />
                      </div>
                      <div className="md:col-span-7 min-w-0">
                        <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug mb-2">
                          {roulettePick.title}
                        </h3>
                        {rouletteDisplay.desc && (
                          <p className="text-[13px] sm:text-sm text-slate-200 line-clamp-3 mb-3 leading-relaxed">
                            {rouletteDisplay.desc}
                          </p>
                        )}
                        <WatchLinksBar title={roulettePick.title} pack={pack} />
                      </div>
                    </div>
                  </div>
                )}

                {isRecLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[0, 1, 2, 3].map((skeletonIdx) => (
                      <div
                        key={skeletonIdx}
                        className="soft-panel rounded-2xl overflow-hidden"
                      >
                        <div className="relative h-24 sm:h-28 bg-gradient-to-br from-[#231626] via-[#161a29] to-[#1a2232] overflow-hidden">
                          <div className="cinema-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                        </div>
                        <div className="p-4 space-y-2.5">
                          <div className="h-4 w-3/4 rounded bg-slate-800" />
                          <div className="h-3 w-full rounded bg-slate-800/70" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recItems.map((item, idx) => (
                      <MediaCard key={`rec-${item.kind || item.type}-${item.title}-${idx}`} item={item} pack={pack} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ЕКРАН 3: КІМНАТА ПАРИ */}
          {view === 'room' && (
            <section aria-label={pack.roomSectionAria} className="view-enter">
              <div className="glass-card rounded-3xl p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-white">
                      <span aria-hidden="true">💑 </span>
                      {pack.roomHeading}
                    </h2>
                    <p className="text-[13px] sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      {pack.roomSub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('quiz')}
                    className="min-h-[44px] px-4 py-2 rounded-xl soft-panel text-xs sm:text-sm font-semibold text-slate-200 hover:border-slate-500 inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{pack.backToQuizBtn}</span>
                  </button>
                </div>

                {!roomCode ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="soft-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="font-bold text-white text-sm sm:text-base">
                          <span aria-hidden="true">1️⃣ </span>
                          {pack.roomCreateTitle}
                        </div>
                        <p className="text-[13px] text-slate-300 leading-relaxed">
                          {pack.roomCreateDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCreateRoom}
                        className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      >
                        <span aria-hidden="true">✨</span>
                        <span>{pack.roomCreateBtn}</span>
                      </button>
                    </div>

                    <div className="soft-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="font-bold text-white text-sm sm:text-base">
                          <span aria-hidden="true">2️⃣ </span>
                          {pack.roomJoinTitle}
                        </div>
                        <p className="text-[13px] text-slate-300 leading-relaxed">
                          {pack.roomJoinDesc}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <label htmlFor="join-room-code" className="sr-only">
                          {pack.roomJoinLabel}
                        </label>
                        <input
                          id="join-room-code"
                          type="text"
                          maxLength={6}
                          value={joinCodeInput}
                          onChange={(e) => setJoinCodeInput(e.target.value)}
                          placeholder={pack.roomJoinPlaceholder}
                          className="flex-1 min-w-0 min-h-[46px] bg-[#0e121d] border border-slate-700 rounded-xl px-3.5 py-2 text-sm uppercase text-white placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus:border-amber-400"
                        />
                        <button
                          type="button"
                          onClick={handleJoinRoom}
                          className="min-h-[46px] px-4 py-2 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/45 hover:bg-amber-500/30 font-bold text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          {pack.roomJoinBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="soft-panel rounded-2xl p-4 sm:p-5 border-emerald-500/45 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs sm:text-sm text-slate-300">
                          {pack.roomActiveLabel}
                        </div>
                        <div className="text-2xl sm:text-3xl font-black tracking-widest text-emerald-300 tabular-nums mt-0.5">
                          {roomCode}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void copyText(
                              `${pack.roomInviteMessage} ${roomCode}`,
                              pack.toasts.roomCodeCopied
                            )
                          }
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-200 border border-emerald-500/45 hover:bg-emerald-500/25 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                        >
                          <span aria-hidden="true">📋</span>
                          <span>{pack.roomCopyInviteBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRoomCode('')}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0e121d] text-slate-200 border border-slate-700 hover:border-slate-500 text-xs sm:text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                        >
                          {pack.roomLeaveBtn}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-800">
                      <p className="text-[13px] text-slate-200 leading-relaxed">
                        {pack.roomGoPrefix}{' '}
                        <strong className="text-amber-300">🎲 {pack.rouletteBtn}</strong>,{' '}
                        {pack.roomGoSuffix}
                      </p>
                      <button
                        type="button"
                        onClick={handleOpenSearchTab}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      >
                        <span aria-hidden="true">🎲</span>
                        <span>{pack.roomGoBtn}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>

        {/* Футер */}
        <footer className="text-center text-xs sm:text-sm text-slate-300 mt-8 space-y-3">
          <div className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">🎬</span>
            <span>{pack.footerTagline}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/15 text-amber-200 border border-amber-500/40 font-semibold hover:bg-amber-500/25 inline-flex items-center gap-2 text-xs sm:text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span aria-hidden="true">☕</span>
              <span>{pack.donateBtn}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                void copyText(
                  window.location.href || 'https://kino-na-vechir.netlify.app/',
                  pack.toasts.linkCopied
                )
              }
              className="min-h-[44px] px-4 py-2 rounded-xl soft-panel text-slate-200 font-semibold hover:border-slate-500 inline-flex items-center gap-2 text-xs sm:text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              <span aria-hidden="true">📤</span>
              <span>{pack.shareSiteBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl soft-panel text-slate-100 font-semibold hover:border-rose-400 hover:text-white inline-flex items-center gap-2 text-xs sm:text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              <span aria-hidden="true">💬</span>
              <span>{pack.feedbackBtn}</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Модальне вікно підтримки */}
      {donateOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDonateOpen(false);
          }}
        >
          <div className="glass-card rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3
                id="donate-modal-title"
                className="text-lg font-extrabold text-white inline-flex items-center gap-2"
              >
                <span aria-hidden="true">☕</span>
                <span>{pack.donateModalTitle}</span>
              </h3>
              <button
                type="button"
                onClick={() => setDonateOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl soft-panel text-slate-200 hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                aria-label={pack.closeAria}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {pack.donateModalBody}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://send.monobank.ua/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-200 border border-emerald-500/45 hover:bg-emerald-500/25 text-xs sm:text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span aria-hidden="true">🏦</span>
                <span>{pack.monobankLabel}</span>
              </a>
              <a
                href="https://www.buymeacoffee.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/15 text-amber-200 border border-amber-500/45 hover:bg-amber-500/25 text-xs sm:text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span aria-hidden="true">☕</span>
                <span>Buy Me a Coffee</span>
              </a>
              <a
                href="https://ko-fi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl soft-panel text-slate-100 hover:border-slate-500 text-xs sm:text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <span aria-hidden="true">🎁</span>
                <span>Ko-fi</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Модальне вікно відгуку */}
      {feedbackOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFeedbackOpen(false);
          }}
        >
          <div className="glass-card rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <h3
                id="feedback-modal-title"
                className="text-lg font-extrabold text-white inline-flex items-center gap-2"
              >
                <span aria-hidden="true">💬</span>
                <span>{pack.feedbackModalTitle}</span>
              </h3>
              <button
                type="button"
                onClick={() => setFeedbackOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl soft-panel text-slate-200 hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                aria-label={pack.feedbackCloseAria}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="space-y-3.5">
              <div>
                <span className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {pack.feedbackRatingLabel}
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label={pack.feedbackRatingAria}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-pressed={feedbackRating === star}
                      onClick={() => setFeedbackRating(star)}
                      className={`min-h-[40px] min-w-[44px] px-2.5 rounded-xl border text-xs font-bold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                        star <= feedbackRating
                          ? 'bg-amber-500/20 text-amber-200 border-amber-500/50'
                          : 'soft-panel text-slate-400 hover:text-white'
                      }`}
                    >
                      ⭐ {star}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="feedback-author"
                  className="block text-xs font-semibold text-slate-300 mb-1"
                >
                  {pack.feedbackAuthorLabel}
                </label>
                <input
                  id="feedback-author"
                  type="text"
                  maxLength={40}
                  value={feedbackAuthor}
                  onChange={(e) => setFeedbackAuthor(e.target.value)}
                  placeholder={pack.feedbackAuthorPlaceholder}
                  className="w-full min-h-[44px] bg-[#0e121d] border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus:border-rose-500"
                />
              </div>

              <div>
                <label
                  htmlFor="feedback-text"
                  className="block text-xs font-semibold text-slate-300 mb-1"
                >
                  {pack.feedbackTextLabel}
                </label>
                <textarea
                  id="feedback-text"
                  rows={3}
                  maxLength={400}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={pack.feedbackTextPlaceholder}
                  className="w-full bg-[#0e121d] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus:border-rose-500"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              >
                <span aria-hidden="true">📨</span>
                <span>{pack.feedbackSubmitBtn}</span>
              </button>
            </form>

            {feedbackList.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-2.5">
                <div className="text-xs font-bold text-slate-300">
                  {pack.feedbackListTitle} ({feedbackList.length}):
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {feedbackList.map((fb) => (
                    <div key={fb.id} className="soft-panel rounded-xl p-3 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-white truncate">{fb.author}</span>
                        <span className="text-amber-300 font-semibold shrink-0 tabular-nums">
                          {'⭐'.repeat(fb.rating)} · {fb.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">{fb.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Сповіщення (Toast) */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 max-w-[90vw] bg-[#1e2538] text-white border border-slate-500 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-2xl z-50 text-center"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
