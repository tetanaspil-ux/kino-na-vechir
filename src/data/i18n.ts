export type LangCode =
  | 'uk'
  | 'pl'
  | 'de'
  | 'fr'
  | 'cs'
  | 'sk'
  | 'lt'
  | 'lv'
  | 'et'
  | 'ro'
  | 'it'
  | 'es'
  | 'sv'
  | 'fi'
  | 'da'
  | 'nl';

export interface FullLangPack {
  brand: 'КіноНаВечір';
  skipToContent: string;
  sub: string;
  langLabel: string;
  feedbackBtn: string;
  shareBtn: string;
  shareSiteBtn: string;
  navAria: string;
  quizTab: string;
  searchTab: string;
  roomTab: string;
  roomActivePrefix: string;
  quizSectionAria: string;
  quizLengthLabel: string;
  quizLengthAria: string;
  modes: {
    blitzLabel: string;
    blitzShort: string;
    standardLabel: string;
    standardShort: string;
    deepLabel: string;
    deepShort: string;
    maxLabel: string;
    maxShort: string;
  };
  stepWord: string;
  ofWord: string;
  filledWord: string;
  stepsNavAria: string;
  jumpToQuestion: string;
  quizTip: string;
  prevBtn: string;
  skipBtn: string;
  resetBtn: string;
  showPicksBtn: string;
  goToPicksBtn: string;
  searchSectionAria: string;
  liveSearchTitle: string;
  liveSearchDesc: string;
  searchInputLabel: string;
  searchPlaceholder: string;
  findBtn: string;
  quickTagsAria: string;
  searchingStatus: string;
  searchEmptyStatus: string;
  searchFoundPrefix: string;
  searchFoundFor: string;
  directQueryType: string;
  externalSearchGenre: string;
  directQueryDesc: string;
  recTitle: string;
  recDefaultSub: string;
  recMatchedSub: string;
  recPopularSub: string;
  recItemType: string;
  recItemGenre: string;
  recItemDesc: string;
  movieType: string;
  movieGenreFallback: string;
  seriesType: string;
  seriesGenreFallback: string;
  changeTestBtn: string;
  refreshBtn: string;
  rouletteBtn: string;
  roulettePickedTitle: string;
  hideRouletteAria: string;
  watchLegal: string;
  watchUnofficial: string;
  watchStreaming: string;
  watchSearchOnline: string;
  roomSectionAria: string;
  roomHeading: string;
  roomSub: string;
  backToQuizBtn: string;
  roomCreateTitle: string;
  roomCreateDesc: string;
  roomCreateBtn: string;
  roomJoinTitle: string;
  roomJoinDesc: string;
  roomJoinLabel: string;
  roomJoinPlaceholder: string;
  roomJoinBtn: string;
  roomActiveLabel: string;
  roomCopyInviteBtn: string;
  roomInviteMessage: string;
  roomLeaveBtn: string;
  roomGoPrefix: string;
  roomGoSuffix: string;
  roomGoBtn: string;
  footerTagline: string;
  donateBtn: string;
  donateModalTitle: string;
  donateModalBody: string;
  monobankLabel: string;
  closeAria: string;
  feedbackModalTitle: string;
  feedbackCloseAria: string;
  feedbackRatingLabel: string;
  feedbackRatingAria: string;
  feedbackAuthorLabel: string;
  feedbackAuthorPlaceholder: string;
  feedbackTextLabel: string;
  feedbackTextPlaceholder: string;
  feedbackSubmitBtn: string;
  feedbackDefaultAuthor: string;
  feedbackListTitle: string;
  toasts: {
    copied: string;
    linkCopied: string;
    copyFailed: string;
    langChanged: string;
    modeSelected: string;
    quizReset: string;
    loadingList: string;
    roulettePicked: string;
    roomCreated: string;
    roomInvalidCode: string;
    roomJoined: string;
    roomCodeCopied: string;
    feedbackEmpty: string;
    feedbackThanks: string;
  };
}

export const UI_PACKS: Record<LangCode, FullLangPack> = {
  uk: {
    brand: 'КіноНаВечір',
    skipToContent: 'Перейти до основного вмісту',
    sub: 'Для одного або удвох · Фільми 🎥 · Серіали 📺 · Мультфільми 🎨 · Аніме 🌸 · Дорами 🏮',
    langLabel: '🌐 Мова',
    feedbackBtn: 'Відгук',
    shareBtn: 'Поділитися',
    shareSiteBtn: 'Поділитися сайтом',
    navAria: 'Основна навігація',
    quizTab: 'Підбір за тестом',
    searchTab: 'Пошук і рекомендації',
    roomTab: 'Кімната пари',
    roomActivePrefix: 'Кімната',
    quizSectionAria: 'Інтерактивний тест-підбір',
    quizLengthLabel: 'Довжина тесту:',
    quizLengthAria: 'Режим довжини тесту',
    modes: {
      blitzLabel: 'Бліц (30 питань)',
      blitzShort: 'Бліц · 30',
      standardLabel: 'Стандарт (50 питань)',
      standardShort: 'Стандарт · 50',
      deepLabel: 'Глибокий (100 питань)',
      deepShort: 'Глибокий · 100',
      maxLabel: 'Максимум (120 питань)',
      maxShort: 'Максимум · 120',
    },
    stepWord: 'Крок',
    ofWord: 'із',
    filledWord: 'Заповнено:',
    stepsNavAria: 'Навігація по кроках тесту',
    jumpToQuestion: 'Перейти до питання',
    quizTip: '💡 Можна відповісти на кілька питань і одразу перейти до добірки',
    prevBtn: 'Назад',
    skipBtn: 'Пропустити',
    resetBtn: 'Скинути',
    showPicksBtn: 'Показати добірку',
    goToPicksBtn: 'Перейти до добірки',
    searchSectionAria: 'Пошук і рекомендації',
    liveSearchTitle: 'Живий пошук фільмів, серіалів, аніме та дорам',
    liveSearchDesc: 'Введи будь-яку назву — додаток підтягне варіанти із зовнішнього пошукового API та сформує прямі посилання під кожною карткою.',
    searchInputLabel: 'Пошук за назвою фільму, серіалу, аніме або дорами',
    searchPlaceholder: 'Наприклад: Arcane, Frieren, Severance, Dune, Дюна...',
    findBtn: 'Знайти',
    quickTagsAria: 'Популярні запити',
    searchingStatus: 'Шукаємо у відкритих джерелах:',
    searchEmptyStatus: 'У API збігів не знайдено — відкрий прямий пошук за кнопками нижче:',
    searchFoundPrefix: 'Знайдено результатів:',
    searchFoundFor: 'за запитом',
    directQueryType: '🔎 Прямий запит',
    externalSearchGenre: 'Зовнішній пошук',
    directQueryDesc: 'Скористайся посиланнями на легальні сервіси або альтернативний пошук нижче.',
    recTitle: 'Рекомендації під твій настрій',
    recDefaultSub: 'Автоматично підібрані запити за твоїми відповідями у тесті',
    recMatchedSub: 'Підбірка за твоїми відповідями:',
    recPopularSub: 'Популярна стартова добірка:',
    recItemType: '✨ Рекомендація',
    recItemGenre: 'Пошук',
    recItemDesc: 'Відкрий прямі посилання нижче, щоб знайти варіанти перегляду.',
    movieType: '🎥 Фільм',
    movieGenreFallback: 'Кіно',
    seriesType: '📺 Серіал',
    seriesGenreFallback: 'Серіал',
    changeTestBtn: 'Змінити тест',
    refreshBtn: 'Оновити',
    rouletteBtn: 'Обрати за нас',
    roulettePickedTitle: 'Рулетка вечора обрала',
    hideRouletteAria: 'Сховати вибір рулетки',
    watchLegal: 'Платформи',
    watchUnofficial: 'Інші джерела',
    watchStreaming: 'Стрімінги',
    watchSearchOnline: 'Пошук онлайн',
    roomSectionAria: 'Кімната пари',
    roomHeading: 'Кімната пари для двох пристроїв',
    roomSub: 'Створіть спільний код кімнати або підключіться до партнера, щоб узгодити фільм чи серіал на вечір',
    backToQuizBtn: 'До тесту',
    roomCreateTitle: 'Створити нову кімнату',
    roomCreateDesc: 'Згенеруй код кімнати та надішли його партнеру, щоб обирати разом.',
    roomCreateBtn: 'Створити код кімнати',
    roomJoinTitle: 'Ввести код партнера',
    roomJoinDesc: 'Якщо партнер уже створив кімнату, введи 6-значний код нижче:',
    roomJoinLabel: 'Код кімнати партнера',
    roomJoinPlaceholder: 'Напр. K7M9P2',
    roomJoinBtn: 'Увійти',
    roomActiveLabel: 'Активний код вашої кімнати:',
    roomCopyInviteBtn: 'Скопіювати запрошення',
    roomInviteMessage: '🎬 Привіт! Заходь у «КіноНаВечір» — код нашої кімнати:',
    roomLeaveBtn: 'Вийти',
    roomGoPrefix: 'Перейдіть у добірку та натисніть',
    roomGoSuffix: 'щоб рулетка визначила спільний фільм або серіал.',
    roomGoBtn: 'Перейти до вибору',
    footerTagline: 'КіноНаВечір · Для одного або удвох · Живий пошук та прямі посилання',
    donateBtn: 'Підтримати проєкт безкоштовно',
    donateModalTitle: 'Підтримка «КіноНаВечір»',
    donateModalBody: 'Сервіс повністю безкоштовний. Якщо він допоміг обрати кіно на вечір, ви можете підтримати проєкт або поділитися ним із друзями:',
    monobankLabel: 'Monobank Банка',
    closeAria: 'Закрити',
    feedbackModalTitle: 'Залишити відгук',
    feedbackCloseAria: 'Закрити вікно відгуку',
    feedbackRatingLabel: 'Оцінка сервісу:',
    feedbackRatingAria: 'Оцінка від 1 до 5',
    feedbackAuthorLabel: 'Ім’я (необов’язково)',
    feedbackAuthorPlaceholder: 'Наприклад: Олена',
    feedbackTextLabel: 'Ваш коментар або пропозиція',
    feedbackTextPlaceholder: 'Чи допоміг тест обрати фільм на вечір?',
    feedbackSubmitBtn: 'Надіслати відгук',
    feedbackDefaultAuthor: 'Глядач',
    feedbackListTitle: 'Останні відгуки',
    toasts: {
      copied: 'Скопійовано!',
      linkCopied: '📋 Посилання скопійовано!',
      copyFailed: 'Не вдалося скопіювати',
      langChanged: '🌐 Мову змінено:',
      modeSelected: 'Обрано режим:',
      quizReset: '🔄 Тест розпочато спочатку',
      loadingList: 'Спочатку завантажуємо список...',
      roulettePicked: 'Рулетка обрала:',
      roomCreated: 'Створено кімнату:',
      roomInvalidCode: 'Введи коректний код кімнати',
      roomJoined: '✅ Ви приєдналися до кімнати',
      roomCodeCopied: '📋 Код кімнати скопійовано!',
      feedbackEmpty: '✍️ Напишіть кілька слів у відгуку',
      feedbackThanks: '💬 Дякуємо за ваш відгук!',
    },
  },
  pl: {
    brand: 'КіноНаВечір',
    skipToContent: 'Przejdź do głównej treści',
    sub: 'Dla jednej osoby lub dwojga · Filmy 🎥 · Seriale 📺 · Animacje 🎨 · Anime 🌸 · Doramy 🏮',
    langLabel: '🌐 Język',
    feedbackBtn: 'Opinia',
    shareBtn: 'Udostępnij',
    shareSiteBtn: 'Udostępnij stronę',
    navAria: 'Główna nawigacja',
    quizTab: 'Dobór przez test',
    searchTab: 'Szukaj i polecane',
    roomTab: 'Pokój pary',
    roomActivePrefix: 'Pokój',
    quizSectionAria: 'Interaktywny test wyboru',
    quizLengthLabel: 'Długość testu:',
    quizLengthAria: 'Tryb długości testu',
    modes: {
      blitzLabel: 'Błyskawiczny (30 pytań)',
      blitzShort: 'Błysk · 30',
      standardLabel: 'Standard (50 pytań)',
      standardShort: 'Standard · 50',
      deepLabel: 'Głęboki (100 pytań)',
      deepShort: 'Głęboki · 100',
      maxLabel: 'Maksimum (120 pytań)',
      maxShort: 'Maks · 120',
    },
    stepWord: 'Krok',
    ofWord: 'z',
    filledWord: 'Ukończono:',
    stepsNavAria: 'Nawigacja po krokach testu',
    jumpToQuestion: 'Przejdź do pytania',
    quizTip: '💡 Możesz odpowiedzieć na kilka pytań i od razu przejść do wyników',
    prevBtn: 'Wstecz',
    skipBtn: 'Pomiń',
    resetBtn: 'Resetuj',
    showPicksBtn: 'Pokaż propozycje',
    goToPicksBtn: 'Przejdź do propozycji',
    searchSectionAria: 'Wyszukiwarka i polecenia',
    liveSearchTitle: 'Wyszukiwanie filmów, seriali, anime i doram na żywo',
    liveSearchDesc: 'Wpisz dowolny tytuł — aplikacja pobierze wyniki z zewnętrznego API i utworzy bezpośrednie linki pod każdą kartą.',
    searchInputLabel: 'Szukaj filmu, serialu, anime lub doramy',
    searchPlaceholder: 'Np.: Arcane, Frieren, Severance, Dune...',
    findBtn: 'Szukaj',
    quickTagsAria: 'Popularne wyszukiwania',
    searchingStatus: 'Szukamy w otwartych źródłach:',
    searchEmptyStatus: 'Brak wyników w API — użyj bezpośredniego wyszukiwania poniżej:',
    searchFoundPrefix: 'Znaleziono wyników:',
    searchFoundFor: 'dla zapytania',
    directQueryType: '🔎 Zapytanie bezpośrednie',
    externalSearchGenre: 'Wyszukiwanie zewnętrzne',
    directQueryDesc: 'Skorzystaj z linków do legalnych platform lub wyszukiwania poniżej.',
    recTitle: 'Polecenia dopasowane do nastroju',
    recDefaultSub: 'Zapytania dobrane automatycznie na podstawie Twoich odpowiedzi',
    recMatchedSub: 'Dobór według Twoich odpowiedzi:',
    recPopularSub: 'Popularny zestaw startowy:',
    recItemType: '✨ Polecane',
    recItemGenre: 'Szukaj',
    recItemDesc: 'Otwórz bezpośrednie linki poniżej, aby znaleźć opcje oglądania.',
    movieType: '🎥 Film',
    movieGenreFallback: 'Kino',
    seriesType: '📺 Serial',
    seriesGenreFallback: 'Serial',
    changeTestBtn: 'Zmień test',
    refreshBtn: 'Odśwież',
    rouletteBtn: 'Wybierz za nas',
    roulettePickedTitle: 'Ruletka wieczoru wybrała',
    hideRouletteAria: 'Ukryj wybór ruletki',
    watchLegal: 'Platformy',
    watchUnofficial: 'Inne źródła',
    watchStreaming: 'Streamingi',
    watchSearchOnline: 'Szukaj online',
    roomSectionAria: 'Pokój pary',
    roomHeading: 'Pokój pary dla dwóch urządzeń',
    roomSub: 'Utwórz wspólny kod pokoju lub dołącz do partnera, aby razem wybrać film lub serial na wieczór',
    backToQuizBtn: 'Do testu',
    roomCreateTitle: 'Utwórz nowy pokój',
    roomCreateDesc: 'Wygeneruj kod pokoju i wyślij go partnerowi, aby wybierać razem.',
    roomCreateBtn: 'Utwórz kod pokoju',
    roomJoinTitle: 'Wpisz kod partnera',
    roomJoinDesc: 'Jeśli partner już utworzył pokój, wpisz 6-znakowy kod poniżej:',
    roomJoinLabel: 'Kod pokoju partnera',
    roomJoinPlaceholder: 'Np. K7M9P2',
    roomJoinBtn: 'Dołącz',
    roomActiveLabel: 'Aktywny kod Twojego pokoju:',
    roomCopyInviteBtn: 'Kopiuj zaproszenie',
    roomInviteMessage: '🎬 Cześć! Dołącz do «КіноНаВечір» — kod naszego pokoju:',
    roomLeaveBtn: 'Wyjdź',
    roomGoPrefix: 'Przejdź do propozycji i kliknij',
    roomGoSuffix: 'aby ruletka wybrała wspólny film lub serial.',
    roomGoBtn: 'Przejdź do wyboru',
    footerTagline: 'КіноНаВечір · Dla jednego lub dwojga · Wyszukiwarka na żywo i bezpośrednie linki',
    donateBtn: 'Wesprzyj projekt za darmo',
    donateModalTitle: 'Wsparcie dla «КіноНаВечір»',
    donateModalBody: 'Serwis jest całkowicie darmowy. Jeśli pomógł Ci wybrać film na wieczór, możesz wesprzeć projekt lub polecić go znajomym:',
    monobankLabel: 'Skarbonka Monobank',
    closeAria: 'Zamknij',
    feedbackModalTitle: 'Zostaw opinię',
    feedbackCloseAria: 'Zamknij okno opinii',
    feedbackRatingLabel: 'Ocena serwisu:',
    feedbackRatingAria: 'Ocena od 1 do 5',
    feedbackAuthorLabel: 'Imię (opcjonalnie)',
    feedbackAuthorPlaceholder: 'Np.: Anna',
    feedbackTextLabel: 'Twój komentarz lub sugestia',
    feedbackTextPlaceholder: 'Czy test pomógł wybrać film na wieczór?',
    feedbackSubmitBtn: 'Wyślij opinię',
    feedbackDefaultAuthor: 'Widz',
    feedbackListTitle: 'Ostatnie opinie',
    toasts: {
      copied: 'Skopiowano!',
      linkCopied: '📋 Link skopiowany!',
      copyFailed: 'Nie udało się skopiować',
      langChanged: '🌐 Zmieniono język:',
      modeSelected: 'Wybrano tryb:',
      quizReset: '🔄 Test rozpoczęty od nowa',
      loadingList: 'Najpierw ładujemy listę...',
      roulettePicked: 'Ruletka wybrała:',
      roomCreated: 'Utworzono pokój:',
      roomInvalidCode: 'Wpisz poprawny kod pokoju',
      roomJoined: '✅ Dołączono do pokoju',
      roomCodeCopied: '📋 Kod pokoju skopiowany!',
      feedbackEmpty: '✍️ Napisz kilka słów w opinii',
      feedbackThanks: '💬 Dziękujemy za opinię!',
    },
  },
  de: {
    brand: 'КіноНаВечір',
    skipToContent: 'Zum Hauptinhalt springen',
    sub: 'Allein oder zu zweit · Filme 🎥 · Serien 📺 · Animation 🎨 · Anime 🌸 · Doramas 🏮',
    langLabel: '🌐 Sprache',
    feedbackBtn: 'Feedback',
    shareBtn: 'Teilen',
    shareSiteBtn: 'Seite teilen',
    navAria: 'Hauptnavigation',
    quizTab: 'Film-Test',
    searchTab: 'Suche & Tipps',
    roomTab: 'Paar-Raum',
    roomActivePrefix: 'Raum',
    quizSectionAria: 'Interaktiver Auswahltest',
    quizLengthLabel: 'Testlänge:',
    quizLengthAria: 'Modus der Testlänge',
    modes: {
      blitzLabel: 'Blitz (30 Fragen)',
      blitzShort: 'Blitz · 30',
      standardLabel: 'Standard (50 Fragen)',
      standardShort: 'Standard · 50',
      deepLabel: 'Tiefgang (100 Fragen)',
      deepShort: 'Tief · 100',
      maxLabel: 'Maximum (120 Fragen)',
      maxShort: 'Max · 120',
    },
    stepWord: 'Schritt',
    ofWord: 'von',
    filledWord: 'Ausgefüllt:',
    stepsNavAria: 'Test-Schrittnavigation',
    jumpToQuestion: 'Zu Frage springen',
    quizTip: '💡 Du kannst ein paar Fragen beantworten und direkt zu den Tipps springen',
    prevBtn: 'Zurück',
    skipBtn: 'Überspringen',
    resetBtn: 'Zurücksetzen',
    showPicksBtn: 'Tipps anzeigen',
    goToPicksBtn: 'Zu den Tipps',
    searchSectionAria: 'Suche & Empfehlungen',
    liveSearchTitle: 'Live-Suche für Filme, Serien, Anime & Doramas',
    liveSearchDesc: 'Gib einen beliebigen Titel ein — die App lädt Treffer aus der externen Suche und erstellt direkte Links unter jeder Karte.',
    searchInputLabel: 'Nach Film, Serie, Anime oder Dorama suchen',
    searchPlaceholder: 'Z. B.: Arcane, Frieren, Severance, Dune...',
    findBtn: 'Suchen',
    quickTagsAria: 'Beliebte Suchen',
    searchingStatus: 'Suche in offenen Quellen:',
    searchEmptyStatus: 'Keine API-Treffer gefunden — nutze die Direktsuche unten:',
    searchFoundPrefix: 'Gefundene Ergebnisse:',
    searchFoundFor: 'für',
    directQueryType: '🔎 Direktanfrage',
    externalSearchGenre: 'Externe Suche',
    directQueryDesc: 'Nutze die Links zu legalen Diensten oder die Online-Suche unten.',
    recTitle: 'Empfehlungen für deine Stimmung',
    recDefaultSub: 'Automatisch aus deinen Test-Antworten zusammengestellt',
    recMatchedSub: 'Auswahl nach deinen Antworten:',
    recPopularSub: 'Beliebte Startauswahl:',
    recItemType: '✨ Empfehlung',
    recItemGenre: 'Suche',
    recItemDesc: 'Öffne die direkten Links unten, um Streaming-Optionen zu finden.',
    movieType: '🎥 Film',
    movieGenreFallback: 'Kino',
    seriesType: '📺 Serie',
    seriesGenreFallback: 'Serie',
    changeTestBtn: 'Test ändern',
    refreshBtn: 'Aktualisieren',
    rouletteBtn: 'Für uns wählen',
    roulettePickedTitle: 'Abend-Roulette hat gewählt',
    hideRouletteAria: 'Roulette-Auswahl ausblenden',
    watchLegal: 'Plattformen',
    watchUnofficial: 'Andere Quellen',
    watchStreaming: 'Streaming',
    watchSearchOnline: 'Online suchen',
    roomSectionAria: 'Paar-Raum',
    roomHeading: 'Paar-Raum für zwei Geräte',
    roomSub: 'Erstelle einen gemeinsamen Raumcode oder tritt deinem Partner bei, um gemeinsam den Film des Abends zu wählen',
    backToQuizBtn: 'Zum Test',
    roomCreateTitle: 'Neuen Raum erstellen',
    roomCreateDesc: 'Erzeuge einen Raumcode und sende ihn an deinen Partner, um gemeinsam zu wählen.',
    roomCreateBtn: 'Raumcode erstellen',
    roomJoinTitle: 'Partnercode eingeben',
    roomJoinDesc: 'Wenn dein Partner bereits einen Raum erstellt hat, gib unten den 6-stelligen Code ein:',
    roomJoinLabel: 'Raumcode des Partners',
    roomJoinPlaceholder: 'Z. B. K7M9P2',
    roomJoinBtn: 'Beitreten',
    roomActiveLabel: 'Aktiver Code eures Raums:',
    roomCopyInviteBtn: 'Einladung kopieren',
    roomInviteMessage: '🎬 Hallo! Komm zu «КіноНаВечір» — unser Raumcode:',
    roomLeaveBtn: 'Verlassen',
    roomGoPrefix: 'Geht zur Auswahl und klickt auf',
    roomGoSuffix: 'damit das Roulette euren gemeinsamen Film oder eure Serie wählt.',
    roomGoBtn: 'Zur Auswahl',
    footerTagline: 'КіноНаВечір · Allein oder zu zweit · Live-Suche & direkte Links',
    donateBtn: 'Projekt kostenlos unterstützen',
    donateModalTitle: 'Unterstützung für «КіноНаВечір»',
    donateModalBody: 'Dieser Dienst ist völlig kostenlos. Wenn er dir bei der Filmauswahl geholfen hat, kannst du das Projekt unterstützen oder mit Freunden teilen:',
    monobankLabel: 'Monobank-Glas',
    closeAria: 'Schließen',
    feedbackModalTitle: 'Feedback geben',
    feedbackCloseAria: 'Feedback-Fenster schließen',
    feedbackRatingLabel: 'Bewertung:',
    feedbackRatingAria: 'Bewertung von 1 bis 5',
    feedbackAuthorLabel: 'Name (optional)',
    feedbackAuthorPlaceholder: 'Z. B.: Lukas',
    feedbackTextLabel: 'Dein Kommentar oder Vorschlag',
    feedbackTextPlaceholder: 'Hat dir der Test geholfen, etwas für heute Abend zu finden?',
    feedbackSubmitBtn: 'Feedback senden',
    feedbackDefaultAuthor: 'Zuschauer',
    feedbackListTitle: 'Letzte Rückmeldungen',
    toasts: {
      copied: 'Kopiert!',
      linkCopied: '📋 Link kopiert!',
      copyFailed: 'Kopieren fehlgeschlagen',
      langChanged: '🌐 Sprache geändert:',
      modeSelected: 'Modus gewählt:',
      quizReset: '🔄 Test neu gestartet',
      loadingList: 'Liste wird zuerst geladen...',
      roulettePicked: 'Roulette wählte:',
      roomCreated: 'Raum erstellt:',
      roomInvalidCode: 'Bitte gültigen Raumcode eingeben',
      roomJoined: '✅ Raum beigetreten:',
      roomCodeCopied: '📋 Raumcode kopiert!',
      feedbackEmpty: '✍️ Bitte schreibe ein paar Worte',
      feedbackThanks: '💬 Danke für dein Feedback!',
    },
  },
  fr: {
    brand: 'КіноНаВечір',
    skipToContent: 'Aller au contenu principal',
    sub: 'En solo ou à deux · Films 🎥 · Séries 📺 · Animation 🎨 · Anime 🌸 · Doramas 🏮',
    langLabel: '🌐 Langue',
    feedbackBtn: 'Avis',
    shareBtn: 'Partager',
    shareSiteBtn: 'Partager le site',
    navAria: 'Navigation principale',
    quizTab: 'Quiz ciné',
    searchTab: 'Recherche & choix',
    roomTab: 'Salon duo',
    roomActivePrefix: 'Salon',
    quizSectionAria: 'Quiz de sélection interactif',
    quizLengthLabel: 'Durée du quiz :',
    quizLengthAria: 'Mode de longueur du quiz',
    modes: {
      blitzLabel: 'Éclair (30 questions)',
      blitzShort: 'Éclair · 30',
      standardLabel: 'Standard (50 questions)',
      standardShort: 'Standard · 50',
      deepLabel: 'Approfondi (100 questions)',
      deepShort: 'Approf. · 100',
      maxLabel: 'Maximum (120 questions)',
      maxShort: 'Max · 120',
    },
    stepWord: 'Étape',
    ofWord: 'sur',
    filledWord: 'Rempli :',
    stepsNavAria: 'Navigation par étapes du quiz',
    jumpToQuestion: 'Aller à la question',
    quizTip: '💡 Répondez à quelques questions puis passez directement aux recommandations',
    prevBtn: 'Retour',
    skipBtn: 'Passer',
    resetBtn: 'Réinitialiser',
    showPicksBtn: 'Voir la sélection',
    goToPicksBtn: 'Aller à la sélection',
    searchSectionAria: 'Recherche et recommandations',
    liveSearchTitle: 'Recherche en direct : films, séries, anime et doramas',
    liveSearchDesc: 'Saisissez un titre — l’application interroge l’API externe et génère des liens directs sous chaque fiche.',
    searchInputLabel: 'Rechercher un film, une série, un anime ou un dorama',
    searchPlaceholder: 'Ex. : Arcane, Frieren, Severance, Dune...',
    findBtn: 'Rechercher',
    quickTagsAria: 'Recherches populaires',
    searchingStatus: 'Recherche dans les sources ouvertes :',
    searchEmptyStatus: 'Aucun résultat via l’API — utilisez la recherche directe ci-dessous :',
    searchFoundPrefix: 'Résultats trouvés :',
    searchFoundFor: 'pour',
    directQueryType: '🔎 Requête directe',
    externalSearchGenre: 'Recherche externe',
    directQueryDesc: 'Utilisez les liens vers les plateformes légales ou la recherche en ligne ci-dessous.',
    recTitle: 'Recommandations selon votre humeur',
    recDefaultSub: 'Requêtes sélectionnées automatiquement d’après vos réponses au quiz',
    recMatchedSub: 'Sélection d’après vos réponses :',
    recPopularSub: 'Sélection populaire de départ :',
    recItemType: '✨ Recommandation',
    recItemGenre: 'Recherche',
    recItemDesc: 'Ouvrez les liens directs ci-dessous pour trouver où regarder.',
    movieType: '🎥 Film',
    movieGenreFallback: 'Cinéma',
    seriesType: '📺 Série',
    seriesGenreFallback: 'Série',
    changeTestBtn: 'Modifier le quiz',
    refreshBtn: 'Actualiser',
    rouletteBtn: 'Choisir pour nous',
    roulettePickedTitle: 'La roulette du soir a choisi',
    hideRouletteAria: 'Masquer le choix de la roulette',
    watchLegal: 'Plateformes',
    watchUnofficial: 'Autres sources',
    watchStreaming: 'Streaming',
    watchSearchOnline: 'Recherche en ligne',
    roomSectionAria: 'Salon duo',
    roomHeading: 'Salon duo pour deux appareils',
    roomSub: 'Créez un code de salon partagé ou rejoignez votre partenaire pour choisir ensemble le film de la soirée',
    backToQuizBtn: 'Au quiz',
    roomCreateTitle: 'Créer un nouveau salon',
    roomCreateDesc: 'Générez un code de salon et envoyez-le à votre partenaire pour choisir ensemble.',
    roomCreateBtn: 'Créer un code',
    roomJoinTitle: 'Entrer le code du partenaire',
    roomJoinDesc: 'Si votre partenaire a déjà créé un salon, saisissez le code à 6 caractères ci-dessous :',
    roomJoinLabel: 'Code du salon partenaire',
    roomJoinPlaceholder: 'Ex. : K7M9P2',
    roomJoinBtn: 'Rejoindre',
    roomActiveLabel: 'Code actif de votre salon :',
    roomCopyInviteBtn: 'Copier l’invitation',
    roomInviteMessage: '🎬 Salut ! Rejoins «КіноНаВечір» — le code de notre salon :',
    roomLeaveBtn: 'Quitter',
    roomGoPrefix: 'Passez à la sélection et cliquez sur',
    roomGoSuffix: 'pour que la roulette choisisse votre film ou série en commun.',
    roomGoBtn: 'Aller au choix',
    footerTagline: 'КіноНаВечір · En solo ou à deux · Recherche en direct et liens directs',
    donateBtn: 'Soutenir le projet gratuitement',
    donateModalTitle: 'Soutenir «КіноНаВечір»',
    donateModalBody: 'Le service est entièrement gratuit. S’il vous a aidé à choisir un film ce soir, vous pouvez soutenir le projet ou le partager avec vos amis :',
    monobankLabel: 'Cagnotte Monobank',
    closeAria: 'Fermer',
    feedbackModalTitle: 'Laisser un avis',
    feedbackCloseAria: 'Fermer la fenêtre d’avis',
    feedbackRatingLabel: 'Note du service :',
    feedbackRatingAria: 'Note de 1 à 5',
    feedbackAuthorLabel: 'Prénom (facultatif)',
    feedbackAuthorPlaceholder: 'Ex. : Claire',
    feedbackTextLabel: 'Votre commentaire ou suggestion',
    feedbackTextPlaceholder: 'Le quiz vous a-t-il aidé à choisir ce soir ?',
    feedbackSubmitBtn: 'Env
