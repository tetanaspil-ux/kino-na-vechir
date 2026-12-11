import type { LangCode } from './i18n';
import type { QuizQuestion } from './kinoData';
import { ET_QUESTIONS, LT_QUESTIONS, LV_QUESTIONS } from './questions/baltic';
import { DA_QUESTIONS, FI_QUESTIONS, NL_QUESTIONS, SV_QUESTIONS } from './questions/nordic';
import { ES_QUESTIONS, FR_QUESTIONS, IT_QUESTIONS, RO_QUESTIONS } from './questions/romance';
import { CS_QUESTIONS, DE_QUESTIONS, PL_QUESTIONS, SK_QUESTIONS } from './questions/slavicGermanic';
import type { TranslatedQuestionRow } from './questions/types';

interface QuestionBlueprint {
  q: string;
  opts: Array<[string, string, string]>;
}

const RAW_BLUEPRINTS: QuestionBlueprint[] = [
  // 1–30: Базові практичні параметри підбору (Бліц)
  {
    q: 'Який формат твору шукаєте зараз?',
    opts: [
      ['🎥', 'Художній фільм', 'Inception Interstellar Dune'],
      ['📺', 'Серіал', 'Severance True Detective Fargo'],
      ['🎨', 'Мультфільм або мультсеріал', 'Spider-Verse Arcane Soul'],
      ['🌸', 'Аніме', 'Frieren Attack on Titan Spirited Away'],
      ['🏮', 'Дорама', 'The Glory Crash Landing on You Extraordinary Attorney Woo'],
    ],
  },
  {
    q: 'Яка тривалість одного сеансу перегляду комфортна?',
    opts: [
      ['⏱️', 'Коротка серія до 35 хвилин', 'The Bear Fleabag Spy x Family'],
      ['🕒', 'Стандартний епізод 45–60 хвилин', 'Severance Breaking Bad Chernobyl'],
      ['⌛', 'Повний метр 90–120 хвилин', 'Knives Out Whiplash About Time'],
      ['🌙', 'Велике кіно понад 130 хвилин', 'Oppenheimer Dune The Batman'],
    ],
  },
  {
    q: 'Якщо це серіал — яка загальна кількість сезонів оптимальна?',
    opts: [
      ['1️⃣', 'Завершений мінісеріал (1 сезон)', 'Chernobyl Queens Gambit The Glory'],
      ['2️⃣', 'Короткий серіал на 2–3 сезони', 'Dark Fleabag Arcane'],
      ['📚', 'Тривала сага на 4 і більше сезонів', 'Breaking Bad Better Call Saul Succession'],
      ['🔁', 'Антологія з окремою історією в кожному сезоні', 'True Detective Fargo Black Mirror'],
    ],
  },
  {
    q: 'Який статус завершеності історії важливий зараз?',
    opts: [
      ['✅', 'Повністю завершена історія з фіналом', 'Dark Breaking Bad The Shawshank Redemption'],
      ['🎞️', 'Самостійний фільм без сиквелів і франшиз', 'Parasite Whiplash Past Lives'],
      ['🔜', 'Проєкт у процесі виходу нових сезонів', 'Severance Fallout The Bear'],
      ['♾️', 'Велика кінофраншиза чи трилогія', 'Dune Lord of the Rings Spider-Verse'],
    ],
  },
  {
    q: 'Який провідний жанровий напрям пріоритетний?',
    opts: [
      ['🎭', 'Психологічна або життєва драма', 'Past Lives Succession The Father'],
      ['🕵️', 'Детектив, кримінал або трилер', 'Knives Out Mindhunter Zodiac'],
      ['😂', 'Комедія або гостра сатира', 'The Grand Budapest Hotel Ted Lasso Parasite'],
      ['🚀', 'Наукова фантастика, фентезі або пригоди', 'Dune Arcane Interstellar'],
    ],
  },
  {
    q: 'Яка регіональна школа кіновиробництва ближча зараз?',
    opts: [
      ['🇺🇸', 'США та Канада', 'Oppenheimer Severance Everything Everywhere'],
      ['🇪🇺', 'Велика Британія та континентальна Європа', 'Slow Horses Dark Anatomy of a Fall'],
      ['🇯🇵', 'Японія', 'Shoplifters Seven Samurai Spirited Away'],
      ['🇰🇷', 'Південна Корея', 'Parasite The Glory Oldboy'],
    ],
  },
  {
    q: 'Яке десятиліття виходу фільму чи серіалу вас цікавить?',
    opts: [
      ['✨', 'Свіжі релізи (2023–теперішній час)', 'Dune Part Two Fallout Shogun'],
      ['📀', 'Недавні хіти (2015–2022 роки)', 'Parasite Fleabag Blade Runner 2049'],
      ['🎞️', 'Сучасна класика (2000–2014 роки)', 'Inception Dark Knight Spirited Away'],
      ['🕰️', 'Класика ХХ століття (до 2000 року)', 'The Matrix Pulp Fiction Shawshank Redemption'],
    ],
  },
  {
    q: 'Який віковий рейтинг та рівень жорсткості допустимий?',
    opts: [
      ['🧸', 'Сімейний рівень (G/PG) без насильства й лайки', 'Paddington Coco Inside Out'],
      ['🎬', 'Помірний рівень (PG-13) без відвертих сцен', 'Inception Knives Out The Martian'],
      ['🔞', 'Дорослий реалізм (R / 18+) без пом’якшень', 'True Detective Se7en Pulp Fiction'],
      ['⚖️', 'Дорослий сюжет (18+), але без графічної жорстокості', 'Succession Anatomy of a Fall Past Lives'],
    ],
  },
  {
    q: 'Який темп розвитку сюжету вам зараз підходить?',
    opts: [
      ['⚡', 'Стрімкий старт і висока динаміка з перших хвилин', 'Mad Max John Wick Baby Driver'],
      ['⚖️', 'Рівномірний класичний ритм без різких стрибків', 'Knives Out The Gentlemen Ted Lasso'],
      ['🔥', 'Повільне нагнітання напруги (слоубернер)', 'Better Call Saul Severance Zodiac'],
      ['☕', 'Розмірений споглядальний плин подій', 'Frieren Lost in Translation Perfect Days'],
    ],
  },
  {
    q: 'Який домінантний емоційний тон оповіді бажаний?',
    opts: [
      ['☀️', 'Теплий, світлий і життєствердний', 'Ted Lasso Paddington Chef'],
      ['🖤', 'Тривожний, похмурий і напружений', 'Se7en Chernobyl Mindhunter'],
      ['🥀', 'Ліричний, чуттєвий і меланхолійний', 'Past Lives Aftersun Violet Evergarden'],
      ['🚀', 'Азартний, енергійний і пригодницький', 'Top Gun Maverick Guardians of the Galaxy Arcane'],
    ],
  },
  {
    q: 'Яка складність сюжетної будови потрібна зараз?',
    opts: [
      ['🧭', 'Проста й прозора лінійна фабула', 'The Intern Chef Top Gun Maverick'],
      ['🧩', 'Помірна інтрига з чіткими поясненнями', 'Knives Out The Martian Sherlock'],
      ['🕸️', 'Складна головоломка з теоріями й підказками', 'Dark Primer Tenet'],
      ['📚', 'Глибока психологічна чи соціальна проблематика', 'Parasite Succession Anatomy of a Fall'],
    ],
  },
  {
    q: 'Як ви налаштовані щодо саспенсу та страшних сцен?',
    opts: [
      ['🕊️', 'Повністю без напружених сцен і жахів', 'Studio Ghibli About Time Paddington'],
      ['😬', 'Легкий детективний саспенс без містики', 'Only Murders Glass Onion Sherlock'],
      ['🔪', 'Похмурий кримінальний трилер без скримерів', 'Prisoners Zodiac The Glory'],
      ['👻', 'Атмосферний містичний або психологічний горор', 'The Haunting of Hill House Get Out Hereditary'],
    ],
  },
  {
    q: 'Який ступінь умовності художнього світу обираєте?',
    opts: [
      ['📰', 'Засновано на реальних подіях чи біографіях', 'Oppenheimer Spotlight Chernobyl'],
      ['🏙️', 'Сучасна або історична реалістична проза', 'The Bear Succession Parasite'],
      ['🔮', 'Реалізм із одним фантастичним припущенням', 'Severance About Time Her'],
      ['🌌', 'Повністю вигаданий всесвіт зі своїми законами', 'Dune Arcane Spirited Away'],
    ],
  },
  {
    q: 'Який тип центрального конфлікту тримає увагу найкраще?',
    opts: [
      ['🧠', 'Інтелектуальна дуель і стратегічні ходи', 'Death Note Succession The Queens Gambit'],
      ['⚔️', 'Фізичне виживання чи боротьба за свободу', 'Andor Attack on Titan The Revenant'],
      ['❤️‍🩹', 'Внутрішня криза героя та пошук виходу', 'Whiplash Sound of Metal Soul'],
      ['⚖️', 'Зіткнення людини із соціальною системою', 'Parasite Erin Brockovich Silo'],
    ],
  },
  {
    q: 'Який тип головного героя цікавіший у центрі історії?',
    opts: [
      ['🦊', 'Харизматичний авантюрист або проникливий детектив', 'Lupin Catch Me If You Can The Gentlemen'],
      ['🌱', 'Звичайна людина в процесі внутрішніх змін', 'Frieren The Holdovers Walter Mitty'],
      ['🤝', 'Згуртований дует або команда однодумців', 'Oceans Eleven Arcane Guardians of the Galaxy'],
      ['🧪', 'Геній чи фахівець, одержимий своєю справою', 'Oppenheimer The Imitation Game The Bear'],
    ],
  },
  {
    q: 'Яка роль романтичної лінії у сюжеті потрібна зараз?',
    opts: [
      ['💘', 'Головна сюжетна вісь усієї історії', 'Before Sunrise Past Lives Crash Landing on You'],
      ['💫', 'Легка побічна лінія без перетягування уваги', 'Spy x Family Castle Chuck'],
      ['💔', 'Складна, драматична історія стосунків', 'Marriage Story Normal People La La Land'],
      ['🚫', 'Повна відсутність романтичної лінії', 'Chernobyl Whiplash Zodiac'],
    ],
  },
  {
    q: 'Який стиль гумору ви віддаєте перевагу?',
    opts: [
      ['🇬🇧', 'Тонкий британський або сухий сарказм', 'Fleabag Slow Horses In Bruges'],
      ['😄', 'Доброзичливий ситуаційний гумор', 'Ted Lasso Brooklyn 99 Modern Family'],
      ['🤪', 'Ексцентричний абсурд і гротеск', 'Everything Everywhere Grand Budapest Hotel Kung Fu Hustle'],
      ['🧊', 'Серйозний тон без комедійних елементів', 'Dune Prisoners Sicario'],
    ],
  },
  {
    q: 'Який тип фіналу вам підійде найкраще?',
    opts: [
      ['🌅', 'Світла, оптимістична й надихаюча розв’язка', 'The Shawshank Redemption Paddington Soul'],
      ['⚖️', 'Реалістичний гірко-солодкий підсумок', 'Past Lives La La Land Aftersun'],
      ['🤔', 'Відкритий фінал із простором для інтерпретацій', 'Inception Arrival Ex Machina'],
      ['😮', 'Різкий несподіваний поворот (плот-твіст)', 'Parasite Gone Girl Oldboy'],
    ],
  },
  {
    q: 'Яка візуальна й світлова естетика кадру приваблює?',
    opts: [
      ['🌆', 'Неоновий нуар, тіні та нічне світло', 'Blade Runner 2049 Drive Cyberpunk Edgerunners'],
      ['🌤️', 'Тепле сонячне світло і насичені кольори', 'Amelie Call Me by Your Name La La Land'],
      ['🌫️', 'Холодна приглушена сіро-зелена палітра', 'Dark Severance Prisoners'],
      ['🏛️', 'Висококонтрастна епічна монументальність', 'Dune Gladiator The Batman'],
    ],
  },
  {
    q: 'Яку роль має відігравати музика в творі?',
    opts: [
      ['💃', 'Музика чи танець у центрі постановки', 'La La Land Whiplash Tick Tick Boom'],
      ['🎻', 'Масштабний симфонічний супровід подій', 'Interstellar Lord of the Rings Howls Moving Castle'],
      ['🎧', 'Сучасна електроніка, синтвейв або ембієнт', 'Tron Legacy Mr Robot Challengers'],
      ['🔇', 'Мінімальний фон із фокусом на звуках середовища', 'Spotlight Zodiac No Country for Old Men'],
    ],
  },
  {
    q: 'Яка щільність діалогів у сцені комфортна?',
    opts: [
      ['🗣️', 'Стрімкі, гострі й інтелектуальні діалоги', 'The Social Network Succession Before Sunrise'],
      ['⚖️', 'Рівний баланс між репліками та дією', 'Knives Out Breaking Bad Severance'],
      ['👀', 'Лаконічні репліки, ставка на візуальну мову', 'Mad Max Drive Wall-E'],
      ['🤫', 'Тихі паузи та спостереження без поспіху', 'Past Lives Perfect Days Frieren'],
    ],
  },
  {
    q: 'Яке співвідношення екшну й розмовних сцен потрібне?',
    opts: [
      ['💥', 'Насичені бойові сцени, погоні й трюки', 'John Wick Mission Impossible Mad Max'],
      ['🧭', 'Помірні пригодницькі епізоди між сценами', 'The Mandalorian Andor Spider-Verse'],
      ['🕵️', 'Напружене розслідування без перестрілок', 'Mindhunter Zodiac Anatomy of a Fall'],
      ['💬', 'Суто розмовна психологічна драма', '12 Angry Men Marriage Story The Father'],
    ],
  },
  {
    q: 'Який принцип хронології оповіді кращий?',
    opts: [
      ['➡️', 'Сувора пряма хронологія від початку до кінця', '1917 Top Gun Maverick The Bear'],
      ['🧩', 'Поодинокі флешбеки для розкриття мотивів', 'True Detective Lost Better Call Saul'],
      ['🔀', 'Нелінійний мозаїчний монтаж у часі', 'Memento Pulp Fiction Arrival'],
      ['⏳', 'Кілька часових епох, переплетених паралельно', 'Dark Westworld Cloud Atlas'],
    ],
  },
  {
    q: 'Який просторовий масштаб історії цікавить?',
    opts: [
      ['🚪', 'Камерна дія в межах однієї будівлі чи кімнати', '12 Angry Men The Father Locke'],
      ['🏙️', 'Події в одному місті чи закритій корпорації', 'Severance The Batman Parasite'],
      ['🗺️', 'Масштабна мандрівка крізь країни й моря', 'Lord of the Rings Shogun Walter Mitty'],
      ['🌌', 'Глобальна, планетарна або космічна арена', 'Dune Interstellar Foundation'],
    ],
  },
  {
    q: 'Яка моральна оптика історії вам ближча?',
    opts: [
      ['🛡️', 'Чітке протистояння добра і зла', 'Lord of the Rings Top Gun Maverick Coco'],
      ['🕶️', 'Складний антигерой на першому плані', 'Breaking Bad Sopranos Nightcrawler'],
      ['🪞', 'Жодна сторона не є бездоганною (сіра мораль)', 'Succession Attack on Titan Princess Mononoke'],
      ['🏢', 'Герой протистоїть безликій системі або бюрократії', 'Andor Chernobyl Severance'],
    ],
  },
  {
    q: 'Яке першоджерело сценарію зазвичай дає найкращий результат для вас?',
    opts: [
      ['📝', 'Оригінальний сценарій, написаний для екрану', 'Parasite Inception Everything Everywhere'],
      ['📖', 'Екранізація роману чи серйозної прози', 'Dune The Martian Silo'],
      ['🎮', 'Якісна адаптація відеогри', 'Arcane Fallout The Last of Us'],
      ['🎨', 'Екранізація коміксу чи манґи (не супергероїка)', 'Oldboy Spider-Verse Scott Pilgrim'],
    ],
  },
  {
    q: 'Скільки ключових персонажів має бути в центрі уваги?',
    opts: [
      ['1️⃣', 'Соло-фокус на одному протагоністі', 'Her Whiplash Joker'],
      ['2️⃣', 'Тісний дует із виразною динамікою', 'Before Sunrise The Nice Guys True Detective'],
      ['👥', 'Компактна команда з 3–6 героїв', 'The Bear Knives Out Succession'],
      ['🌐', 'Великий ансамбль із багатьма сюжетними лініями', 'Game of Thrones Dark Dune'],
    ],
  },
  {
    q: 'Яка історична епоха подій найбільш цікава?',
    opts: [
      ['🏛️', 'Античність або середньовіччя', 'Gladiator The Last Duel Shogun'],
      ['🎩', 'XIX століття та вікторіанська доба', 'The Prestige Little Women Sherlock'],
      ['🎷', 'ХХ століття (1920–1990-ті роки)', 'Oppenheimer Mad Men The Holdovers'],
      ['🚀', 'ХХІ століття або далеке майбутнє', 'Severance Her Blade Runner 2049'],
    ],
  },
  {
    q: 'Який клімат та пора року в кадрі підсилюють занурення?',
    opts: [
      ['❄️', 'Сніжна зима, мороз і гори', 'Fargo Klaus The Hateful Eight'],
      ['🍂', 'Похмура дощова осінь', 'Knives Out Se7en Good Will Hunting'],
      ['☀️', 'Спекотне сонячне літо й море', 'Call Me by Your Name Luca Mamma Mia'],
      ['🏢', 'Безсезонний інтер’єр або космічний вакуум', 'Severance Ex Machina Interstellar'],
    ],
  },
  {
    q: 'Який тип локацій формує потрібне середовище?',
    opts: [
      ['🚂', 'Ізольований простір (поїзд, острів, станція)', 'Snowpiercer The Thing Glass Onion'],
      ['🗼', 'Західноєвропейське або американське місто', 'Before Sunrise Amelie Baby Driver'],
      ['🏮', 'Східноазійський мегаполіс чи давнє поселення', 'Your Name Shoplifters Midnight Diner'],
      ['🏜️', 'Дика природа, пустеля або інша планета', 'Dune Mad Max The Revenant'],
    ],
  },

  // 31–50: Жанрова спеціалізація та структура (Стандарт)
  {
    q: 'Якщо наукова фантастика — який її піджанр?',
    opts: [
      ['🤖', 'Штучний інтелект і робототехніка', 'Ex Machina Her Westworld'],
      ['⏳', 'Подорожі в часі та паралельні реальності', 'Dark Predestination Everything Everywhere'],
      ['🛸', 'Космічні експедиції й контакт із невідомим', 'Arrival Interstellar The Martian'],
      ['🧬', 'Технологічна антиутопія та контроль суспільства', 'Silo Severance Black Mirror'],
    ],
  },
  {
    q: 'Якщо детектив — який формат розслідування?',
    opts: [
      ['🔍', 'Класичний «хто вбивця» серед кола підозрюваних', 'Knives Out Murder on the Orient Express Only Murders'],
      ['🧠', 'Психологічний профайлінг і пошук маніяка', 'Mindhunter Zodiac Prisoners'],
      ['🕶️', 'Шпигунський трилер і розвідка', 'Slow Horses The Americans Tinker Tailor'],
      ['⚖️', 'Судова драма й пошук юридичної істини', 'Anatomy of a Fall 12 Angry Men Extraordinary Attorney Woo'],
    ],
  },
  {
    q: 'Якщо фентезі — яка модель чарівного світу?',
    opts: [
      ['🏰', 'Політика королівств, битви й дракони', 'House of the Dragon The Witcher Game of Thrones'],
      ['✨', 'Світла затишна казка з магією', 'Howls Moving Castle Stardust Frieren'],
      ['🗡️', 'Світ із чіткими правилами, квестами й боями', 'Arcane Avatar The Last Airbender Dungeon Meshi'],
      ['🌙', 'Міське фентезі в сучасному світі', 'Goblin Good Omens Sandman'],
    ],
  },
  {
    q: 'Якщо комедія — який саме її піджанр?',
    opts: [
      ['🥂', 'Гостра соціальна сатира на еліти чи суспільство', 'Triangle of Sadness Parasite Succession'],
      ['🔫', 'Кримінальна комедія з авантюрами', 'The Gentlemen Snatch Game Night'],
      ['💘', 'Романтична комедія з діалогами', 'Palm Springs Crazy Stupid Love Notting Hill'],
      ['🏡', 'Тепла побутова або сімейна комедія', 'Paddington Ted Lasso Modern Family'],
    ],
  },
  {
    q: 'Якщо анімація — який виробничий стиль?',
    opts: [
      ['✨', 'Високобюджетна 3D-анімація великих студій', 'Soul Inside Out Coco'],
      ['🖌️', 'Стилізована 2D/3D-анімація з фактурою', 'Spider-Verse Arcane Blue Eye Samurai'],
      ['🌿', 'Японська мальована анімація', 'Spirited Away Your Name Princess Mononoke'],
      ['🦊', 'Лялькова (stop-motion) або авторська незалежна', 'Fantastic Mr Fox Isle of Dogs Persepolis'],
    ],
  },
  {
    q: 'Якщо азійське кіно, аніме або дорама — який напрям?',
    opts: [
      ['🌸', 'Філософське фентезі або затишний «слайс-оф-лайф»', 'Frieren Mushi-Shi Violet Evergarden'],
      ['⚔️', 'Похмурий драматичний екшн (сьонен / сейнен)', 'Attack on Titan Vinland Saga Jujutsu Kaisen'],
      ['🔪', 'Корейський трилер про помсту або соціальну прірву', 'The Glory Oldboy Parasite'],
      ['💞', 'Романтична або юридична дорама', 'Crash Landing on You Attorney Woo Business Proposal'],
    ],
  },
  {
    q: 'Якщо бойовик — який тип хореографії та дії?',
    opts: [
      ['🥋', 'Реалістичні рукопашні поєдинки та стрільба', 'John Wick Raid Nobody'],
      ['✈️', 'Авіація, автопогоні та масштабні каскадерські трюки', 'Top Gun Maverick Mad Max Fury Road Baby Driver'],
      ['⚔️', 'Холодна зброя та історичні або фентезійні баталії', 'Gladiator Blue Eye Samurai 300'],
      ['🎯', 'Тактичні операції та потайливі проникнення', 'Sicario Mission Impossible Heat'],
    ],
  },
  {
    q: 'Якщо кримінальний жанр — яка фабула?',
    opts: [
      ['💰', 'Продумане технологічне пограбування (heist)', 'Oceans Eleven Money Heist The Town'],
      ['🎩', 'Елегантна афера без стрілянини', 'Catch Me If You Can Lupin Focus'],
      ['🥃', 'Сага про мафію, наркокартель або кримінальний клан', 'The Godfather Breaking Bad Goodfellas'],
      ['🚓', 'Поліцейська рутина та вуличні розслідування', 'The Wire True Detective Broadchurch'],
    ],
  },
  {
    q: 'Якщо біографія або документальна драма — яка сфера?',
    opts: [
      ['🔬', 'Наукові відкриття, фізика та освоєння космосу', 'Oppenheimer Apollo 13 Hidden Figures'],
      ['📰', 'Журналістські викриття й політичні скандали', 'Spotlight All the Presidents Men She Said'],
      ['🎸', 'Музичні легенди та творчий шлях', 'Amadeus Rocketman Sound of Metal'],
      ['🏅', 'Великі спортивні досягнення та рекорди', 'Ford v Ferrari Moneyball Rush'],
    ],
  },
  {
    q: 'Якщо трилер — яке основне джерело напруги?',
    opts: [
      ['🧠', 'Психологічні маніпуляції та газлайтинг', 'Gone Girl Black Swan Whiplash'],
      ['💻', 'Кіберзагрози, корпоративний контроль і дані', 'Mr Robot Severance Ex Machina'],
      ['🌊', 'Боротьба зі стихією, дикою природою або холодом', 'The Revenant Society of the Snow 127 Hours'],
      ['🕵️', 'Державна змова і тотальне стеження', 'Enemy of the State Bourne Identity Condor'],
    ],
  },
  {
    q: 'Який тип стосунків між центральними персонажами цікавить?',
    opts: [
      ['🧑‍🏫', 'Наставник і учень, передача майстерності', 'Whiplash Frieren Good Will Hunting'],
      ['👯', 'Міцна дружба попри життєві обставини', 'Intouchables Green Book Ted Lasso'],
      ['🕵️‍♀️', 'Вимушені напарники з різними методами', 'The Nice Guys Zootopia Rush Hour'],
      ['⚔️', 'Рівноцінні принципові суперники', 'Rush The Prestige Heat'],
    ],
  },
  {
    q: 'Який сімейний фокус доречний у сюжеті?',
    opts: [
      ['👨‍👧', 'Глибока драма батьків і дітей', 'Interstellar Aftersun The Father'],
      ['🏠', 'Неідеальна, але підтримуюча родина', 'Little Miss Sunshine Coco The Mitchells'],
      ['👑', 'Боротьба спадкоємців за владу та капітал', 'Succession House of the Dragon Knives Out'],
      ['🧳', 'Автономний герой без сімейних зав’язків', 'Drive John Wick Before Sunrise'],
    ],
  },
  {
    q: 'Як мають починатися перші 10 хвилин історії?',
    opts: [
      ['💥', 'Різка дія чи вибухова зав’язка одразу з титрів', 'Inception Baby Driver Inglourious Basterds'],
      ['🌫️', 'Таємнича тиша й поступове занурення', 'Blade Runner 2049 Severance True Detective'],
      ['☕', 'Неспішне знайомство з побутом героїв', 'Amelie Frieren The Holdovers'],
      ['🤣', 'Перший яскравий жарт чи іронія на старті', 'Grand Budapest Hotel Deadpool Game Night'],
    ],
  },
  {
    q: 'Яка операторська манера кадру ближча?',
    opts: [
      ['🎥', 'Довгі безперервні плани (ефект присутності)', '1917 Children of Men Birdman'],
      ['📐', 'Симетричні, вивірені композиції (архітектурність)', 'Grand Budapest Hotel Severance Kubrick'],
      ['🏃', 'Динамічна ручна камера (документальний нерв)', 'The Bear Greengrass Bourne'],
      ['🏔️', 'Широкоформатні панорами простору', 'Dune Lawrence of Arabia Interstellar'],
    ],
  },
  {
    q: 'Який виробничий масштаб та авторський підхід обрати?',
    opts: [
      ['🎬', 'Велике авторське блокбастерне кіно', 'Dune Inception Oppenheimer'],
      ['💎', 'Незалежне фестивальне кіно (A24, Канни)', 'Past Lives Aftersun Anatomy of a Fall'],
      ['🍿', 'Міцний глядацький мейнстрім із чіткою драматургією', 'Top Gun Maverick Knives Out Fallout'],
      ['🌀', 'Авангардний експеримент поза канонами', 'Everything Everywhere Poor Things Twin Peaks'],
    ],
  },
  {
    q: 'Яка природа антагоніста робить конфлікт сильнішим?',
    opts: [
      ['🎭', 'Харизматичний і блискучий лиходій', 'No Country for Old Men The Dark Knight Se7en'],
      ['🪞', 'Противник із переконливою власною правдою', 'Princess Mononoke Attack on Titan Heat'],
      ['🌍', 'Безособова сила (природа, система, катастрофа)', 'Chernobyl The Martian Severance'],
      ['🕊️', 'Історія взагалі без злодіїв і ворогів', 'About Time Chef Paddington'],
    ],
  },
  {
    q: 'Чи має бути подорож основою структури сюжету (road movie)?',
    opts: [
      ['🚗', 'Автомобільний маршрут із несподіваними зупинками', 'Green Book Little Miss Sunshine Driving Miss Daisy'],
      ['🚂', 'Подорож потягом, кораблем або літаком', 'Darjeeling Limited Snowpiercer Murder on the Orient Express'],
      ['🥾', 'Піший похід, експедиція чи сходження', 'Wild Into the Wild Touching the Void'],
      ['🏠', 'Стаціонарна дія без переїздів', 'Rear Window Knives Out Severance'],
    ],
  },
  {
    q: 'Яка сфера професійної одержимості вам цікавіша?',
    opts: [
      ['🍳', 'Висока кухня, гастрономія та ремесло', 'The Bear Chef Jiro Dreams of Sushi'],
      ['🎼', 'Виконавська майстерність у музиці й танці', 'Whiplash Black Swan Amadeus'],
      ['💼', 'Фінансові ринки, інвестиції та стартапи', 'Succession Margin Call The Big Short'],
      ['🏥', 'Медицина, порятунок життів або правосуддя', 'ER House MD Spotlight'],
    ],
  },
  {
    q: 'Якщо спортивна чи змагальна тематика — який вид змагань?',
    opts: [
      ['🏎️', 'Автоперегони, швидкість та інженерія', 'Ford v Ferrari Rush Gran Turismo'],
      ['♟️', 'Шахи, аналітика та стратегічне планування', 'The Queens Gambit Moneyball Searching for Bobby Fischer'],
      ['⚽', 'Командні види спорту й розбудова колективу', 'Ted Lasso Miracle Remember the Titans'],
      ['🥊', 'Бокс, ММА та подолання фізичних меж', 'Rocky Creed Warrior'],
    ],
  },
  {
    q: 'Який характер романтичної взаємодії вам цікавіший?',
    opts: [
      ['💬', 'Довгі відверті розмови й поступове зближення', 'Before Sunrise Lost in Translation Past Lives'],
      ['⚡', 'Колючі суперечки та напруга між героями', 'Mr and Mrs Smith Pride and Prejudice Business Proposal'],
      ['🌌', 'Почуття крізь відстань, час або перешкоди', 'About Time Your Name Crash Landing on You'],
      ['🤝', 'Зрілі партнерські стосунки перед випробуваннями', 'Marriage Story Normal People A Separation'],
    ],
  },

  // 51–100: Глибинні теми, піджанри й стилістика (Глибокий)
  {
    q: 'З чиєї точки зору має подаватися кримінальна історія?',
    opts: [
      ['👮', 'Очима детективів та слідчих', 'True Detective Mindhunter Broadchurch'],
      ['🕶️', 'Очима самого злочинця чи антигероя', 'Breaking Bad Better Call Saul Goodfellas'],
      ['⚖️', 'Очима адвоката або журналіста', 'The Lincoln Lawyer Anatomy of a Fall Spotlight'],
      ['👀', 'Очима випадкового свідка чи жертви', 'Rear Window Collateral Prisoners'],
    ],
  },
  {
    q: 'Який механізм роботи з часом у фантастиці цікавіший?',
    opts: [
      ['🔁', 'Повторювана часова петля одного дня', 'Groundhog Day Edge of Tomorrow Palm Springs'],
      ['📜', 'Складні петлі та парадокси між поколіннями', 'Dark Predestination Steins Gate'],
      ['💌', 'Можливість виправити особисту мить минулого', 'About Time Frequency Your Name'],
      ['🧠', 'Подорож у часі через спогади та свідомість', 'Eternal Sunshine Arrival Twelve Monkeys'],
    ],
  },
  {
    q: 'Яка тема у віртуальних світах та ШІ приваблює найбільше?',
    opts: [
      ['🤖', 'Питання свідомості й прав андроїдів', 'Ex Machina Blade Runner 2049 Westworld'],
      ['🎮', 'Повне занурення в цифрову симуляцію', 'The Matrix Ready Player One Thirteenth Floor'],
      ['💔', 'Емоційний зв’язок людини з програмним ШІ', 'Her After Yang Companion'],
      ['👁️', 'Алгоритмічний контроль та соціальний рейтинг', 'Black Mirror Person of Interest Devs'],
    ],
  },
  {
    q: 'Яка соціальна проблематика додає історії ваги?',
    opts: [
      ['🪞', 'Класова нерівність і прірва між елітами й бідними', 'Parasite Triangle of Sadness Snowpiercer'],
      ['🏛️', 'Корупція у державних органах і корпораціях', 'Dark Waters Spotlight Chernobyl'],
      ['💼', 'Вигорання, прекарна праця й корпоративний абсурд', 'Severance Sorry to Bother You Office Space'],
      ['⚖️', 'Боротьба меншин за громадянську справедливість', 'Green Book Hidden Figures Moonlight'],
    ],
  },
  {
    q: 'Який психологічний прийом утримання інтриги вам подобається?',
    opts: [
      ['🌀', 'Ненадійний оповідач, що приховує правду', 'Shutter Island Fight Club Gone Girl'],
      ['🧩', 'Фрагментована пам’ять чи втрата орієнтирів', 'Memento The Father Mulholland Drive'],
      ['🎭', 'Подвійна гра й прихована особистість', 'The Departed Severance The Prestige'],
      ['🗣️', 'Пряма психологічна сповідь без містифікацій', 'Marriage Story Good Will Hunting Aftersun'],
    ],
  },
  {
    q: 'Який різновид постапокаліптичного світу цікавіший?',
    opts: [
      ['🏜️', 'Зруйновані пустки й жорстка боротьба за ресурси', 'Mad Max Fury Road Fallout Book of Eli'],
      ['🏢', 'Ізольовані підземні бункери або закриті поїзди', 'Silo Snowpiercer City of Ember'],
      ['🦠', 'Наслідки глобальної пандемії та природа без людей', 'The Last of Us I Am Legend 28 Days Later'],
      ['🌾', 'Тихий філософський постапокаліпсис без монстрів', 'Station Eleven Children of Men Melancholia'],
    ],
  },
  {
    q: 'Який сюжетний вектор у космічній фантастиці обираєте?',
    opts: [
      ['🧑‍🚀', 'Технічне виживання людини в безповітряному просторі', 'The Martian Gravity Apollo 13'],
      ['👽', 'Перший контакт із позаземною формою життя', 'Arrival Contact Annihilation'],
      ['🚀', 'Повстання колоній та галактична політика', 'Andor The Expanse Dune'],
      ['🤠', 'Пригоди космічних контрабандистів на окраїнах', 'Firefly The Mandalorian Cowboy Bebop'],
    ],
  },
  {
    q: 'Якщо горор чи містика — який саме піджанр?',
    opts: [
      ['🏚️', 'Готичні маєтки й сімейні привиди', 'The Haunting of Hill House Crimson Peak The Others'],
      ['🌾', 'Фольклорний горор, секти й давні ритуали', 'Midsommar The Witch Hereditary'],
      ['🧠', 'Психологічний соціальний трилер-горор', 'Get Out Black Swan Rosemarys Baby'],
      ['🧬', 'Науково-фантастичний або біологічний боді-горор', 'Alien The Thing Annihilation'],
    ],
  },
  {
    q: 'Яка костюмна фактура додає задоволення від перегляду?',
    opts: [
      ['👑', 'Розкішні історичні вбрання й декорації палаців', 'The Favourite Shogun House of the Dragon'],
      ['🧥', 'Бездоганний сучасний стріт-лук і класика', 'The Gentlemen Drive Baby Driver'],
      ['🎷', 'Елегантна мода 1920–1960-х років', 'Mad Men La La Land Talented Mr Ripley'],
      ['🦾', 'Футуристична броня й утилітарний дизайн майбутнього', 'Dune Blade Runner 2049 Fifth Element'],
    ],
  },
  {
    q: 'Якою мірою доречний магічний реалізм у буденному сюжеті?',
    opts: [
      ['🦋', 'Ніжні поетичні метафори й дива у місті', 'Amelie Big Fish Midnight in Paris'],
      ['🌊', 'Глибокі філософські притчі з символізмом', 'Spirited Away Life of Pi Tree of Life'],
      ['🕰️', 'Легке фантастичне правило для розкриття почуттів', 'About Time Groundhog Day Palm Springs'],
      ['🪨', 'Суворий матеріалістичний реалізм без символізму', 'Spotlight The Bear Sicario'],
    ],
  },
  {
    q: 'Який сценарій камерного кіно в 1–2 локаціях приваблює?',
    opts: [
      ['⚖️', 'Напружені дебати в залі засідань чи кабінеті', '12 Angry Men Conspiracy Mass'],
      ['🍷', 'Вечеря або вечірка, де розкриваються секрети', 'Perfect Strangers Carnage Coherency'],
      ['🚗', 'Один герой у пастці чи в дорозі (телефон, авто)', 'Locke Buried Phone Booth'],
      ['🏝️', 'Ізольований готель або маєток із незнайомцями', 'Knives Out Ex Machina Bad Times at the El Royale'],
    ],
  },
  {
    q: 'Який рівень графічності насильства допустимий у криміналі?',
    opts: [
      ['🎩', 'Безкровні інтелектуальні афери й загадки', 'Knives Out Lupin Catch Me If You Can'],
      ['🎬', 'Стилізований екшн без надмірного натуралізму', 'John Wick Kingsman Baby Driver'],
      ['🩸', 'Суворий, неприкрашений реалізм подій', 'Sicario No Country for Old Men Oldboy'],
      ['🧠', 'Психологічний тиск без фізичної жорстокості', 'Mindhunter Zodiac Anatomy of a Fall'],
    ],
  },
  {
    q: 'Яка сфера мистецтва та культури цікава як тема сюжету?',
    opts: [
      ['🎬', 'Створення фільмів, режисура та театр', 'Babylon Birdman Singin in the Rain'],
      ['✍️', 'Письменники, романи та журналістика', 'Adaptation American Fiction The French Dispatch'],
      ['🎨', 'Живопис, скульптура, дизайн та архітектура', 'Loving Vincent The Brutalist Phantom Thread'],
      ['📺', 'Телеіндустрія, шоубізнес і медіаманіпуляції', 'The Truman Show Network The Morning Show'],
    ],
  },
  {
    q: 'Яка ретро-естетика на екрані приваблює найбільше?',
    opts: [
      ['📼', '1980-ті: синтезатори, неон і аналогова техніка', 'Stranger Things Drive Super 8'],
      ['🗂️', '1960–70-ті: офісний ретрофутуризм і тепла плівка', 'Severance Mad Men Zodiac'],
      ['🎷', '1920–50-ті: класичний нуар, джаз і ретро-авто', 'Chinatown LA Confidential Babylon'],
      ['💠', 'Чиста сучасність або стерильний мінімалізм без ретро', 'Ex Machina Her Black Mirror'],
    ],
  },
  {
    q: 'Якщо кіберпанк — який його акцент?',
    opts: [
      ['🦾', 'Неонові вулиці, імпланти та найманці', 'Cyberpunk Edgerunners Ghost in the Shell Blade Runner 2049'],
      ['🧠', 'Корпоративний контроль і злам пам’яті', 'Severance Total Recall Altered Carbon'],
      ['🔫', 'Стрімкий техно-бойовик із біомеханікою', 'Upgrade Dredd Alita Battle Angel'],
      ['💔', 'Камерна драма про цифрову самотність у мегаполісі', 'Her After Yang Blade Runner'],
    ],
  },
  {
    q: 'Який варіант сюжету з «подвійним життям» цікавіший?',
    opts: [
      ['🕵️', 'Агент або коп під глибоким прикриттям', 'The Departed Donnie Brasco The Americans'],
      ['🧠', 'Технологічно розділена свідомість («робота проти дому»)', 'Severance Moon Knight Fight Club'],
      ['🧪', 'Звичайна людина веде таємний кримінальний бізнес', 'Breaking Bad Ozark Barry'],
      ['🦸', 'Комедійна сімейна таємниця агентів чи шпигунів', 'Spy x Family Mr and Mrs Smith The Incredibles'],
    ],
  },
  {
    q: 'Яка тема освіти, юності або становлення цікавіша?',
    opts: [
      ['🎓', 'Натхненний викладач і розкриття таланту', 'Dead Poets Society Good Will Hunting The Holdovers'],
      ['🥁', 'Безжальна конкуренція в академії чи консерваторії', 'Whiplash Black Swan The Queens Gambit'],
      ['🚲', 'Перехідний вік і перші самостійні рішення', 'Stand by Me Lady Bird Boyhood'],
      ['🏫', 'Студентські роки, кампус і пошук ідентичності', 'Normal People Booksmart Sex Education'],
    ],
  },
  {
    q: 'Як ви ставитеся до поєднання кількох жанрів в одному творі?',
    opts: [
      ['🎭', 'Драмеді: тонка суміш болю й гумору', 'Fleabag Banshees of Inisherin Succession'],
      ['🚀', 'Гібрид фантастики з вестерном або детективом', 'Firefly Cowboy Bebop Blade Runner'],
      ['💘', 'Романтика з елементами трилера або петлі часу', 'Palm Springs Eternal Sunshine Vertigo'],
      ['🎯', 'Чистий моножанр без змішування інтонацій', 'Top Gun Maverick Spotlight 1917'],
    ],
  },
  {
    q: 'Якщо фільм чи серіал про катастрофу — який тип події?',
    opts: [
      ['☢️', 'Техногенна аварія та дії ліквідаторів', 'Chernobyl Deepwater Horizon Five Days at Memorial'],
      ['☄️', 'Сатиричний або психологічний погляд на кінець світу', 'Dont Look Up Melancholia Seeking a Friend'],
      ['🚀', 'Аварійна ситуація в космосі на орбіті', 'Apollo 13 Gravity The Martian'],
      ['🌊', 'Стихійне лихо на морі або в горах', 'The Impossible Everest Society of the Snow'],
    ],
  },
  {
    q: 'Який часовий проміжок охоплює основний сюжет?',
    opts: [
      ['🌃', 'Шалені події однієї ночі до світанку', 'After Hours Collateral Good Time'],
      ['⏱️', 'Критична криза в межах 24 годин', '1917 Margin Call Locke'],
      ['🗓️', 'Кілька переломних днів або тиждень відпустки', 'Aftersun The Holdovers White Lotus'],
      ['📆', 'Довга хроніка років або цілого життя', 'Boyhood Forrest Gump Pachinko'],
    ],
  },
  {
    q: 'Якщо дія пов’язана з водою чи морем — який сетінг?',
    opts: [
      ['🌊', 'Підводні човни й глибоководна напруга', 'Das Boot The Hunt for Red October Crimson Tide'],
      ['⛵', 'Океанські експедиції, шторми та виживання', 'Life of Pi Master and Commander All Is Lost'],
      ['🏮', 'Містика віддаленого узбережжя або маяка', 'The Lighthouse Midnight Mass Shutter Island'],
      ['🐠', 'Яскрава морська або прибережна анімація', 'Finding Nemo Luca Ponyo'],
    ],
  },
  {
    q: 'Який напрям східної бойової або міфологічної культури цікавить?',
    opts: [
      ['⚔️', 'Історичні самураї, клани й кодекс честі', 'Shogun Seven Samurai Blue Eye Samurai'],
      ['🐉', 'Духи, східне фентезі й легенди', 'Spirited Away Demon Slayer Goblin'],
      ['🥋', 'Класичне кунг-фу або динамічний азійський екшн', 'Crouching Tiger Hidden Dragon Raid Kung Fu Hustle'],
      ['🕶️', 'Сучасні якудза, тріади й неоновий кримінал', 'Tokyo Vice Infernal Affairs Oldboy'],
    ],
  },
  {
    q: 'Якщо європейське кіно — яка національна традиція ближча?',
    opts: [
      ['🇸🇪', 'Скандинавський холодний нуар і психологія', 'The Bridge Another Round Worst Person in the World'],
      ['🇫🇷', 'Французька інтелектуальна драма або шарм', 'Anatomy of a Fall Amelie Intouchables'],
      ['🇬🇧', 'Британський кримінал, шпигунство й сарказм', 'Slow Horses The Gentlemen Sherlock'],
      ['🇪🇸', 'Іспанський або італійський темпераментний трилер', 'The Invisible Guest Money Heist Cinema Paradiso'],
    ],
  },
  {
    q: 'Який бізнес-аспект цікавить у корпоративних сюжетах?',
    opts: [
      ['📈', 'Фінансові спекуляції, банки та великі злиття', 'Succession The Big Short Billions'],
      ['💻', 'Створення технологічних продуктів і стартапів', 'The Social Network Silicon Valley Halt and Catch Fire'],
      ['⚖️', 'Корпоративні шахрайства й розслідування аудиторів', 'The Dropout Bad Education Enron'],
      ['🛒', 'Родинний малий бізнес або локальне виробництво', 'The Bear Chef Bob Belcher'],
    ],
  },
  {
    q: 'Якщо вестерн або прикордонні історії — який формат?',
    opts: [
      ['🤠', 'Сучасний суворий нео-вестерн', 'No Country for Old Men Hell or High Water Yellowstone'],
      ['🏜️', 'Класичний вестерн Дикого Заходу', 'The Good the Bad and the Ugly True Grit Tombstone'],
      ['🔫', 'Стилізований ревізіоністський вестерн', 'Django Unchained The Hateful Eight Deadwood'],
      ['🚀', 'Космічний фронтир за законами вестерну', 'The Mandalorian Firefly Cowboy Bebop'],
    ],
  },
  {
    q: 'Яка роль технологій і медіа у побуті персонажів?',
    opts: [
      ['🔬', 'Науковий прогрес і винахідництво на благо', 'The Martian Apollo 13 Hidden Figures'],
      ['📱', 'Соцмережі, алгоритми й вірусна слава', 'Black Mirror Social Network Nightcrawler'],
      ['🛰️', 'Втрата приватності та тотальне стеження', 'Person of Interest Enemy of the State The Lives of Others'],
      ['🌲', 'Світ без смартфонів і сучасного цифрового шуму', 'Frieren Lord of the Rings Little Women'],
    ],
  },
  {
    q: 'Яка інтонація переважає в анімації для старшої аудиторії?',
    opts: [
      ['🎨', 'Серйозна трагедія та політична драма', 'Arcane Blue Eye Samurai Grave of the Fireflies'],
      ['🦊', 'Інтелігентна сатира та іронія', 'Fantastic Mr Fox BoJack Horseman Rick and Morty'],
      ['✨', 'Тепла філософська рефлексія про життя', 'Soul Inside Out Frieren'],
      ['⚡', 'Стильний візуальний бойовик і драйв', 'Spider-Verse Chainsaw Man Jujutsu Kaisen'],
    ],
  },
  {
    q: 'Який аспект політики й держави розкритий у сюжеті?',
    opts: [
      ['👑', 'Боротьба за трон, коаліції та владу', 'House of the Dragon House of Cards Borgen'],
      ['🕵️', 'Закулісні операції холодної війни', 'The Americans Tinker Tailor Bridge of Spies'],
      ['🗳️', 'Передвиборчі кампанії, піар і маніпуляції', 'Succession Vice Wag the Dog'],
      ['🔥', 'Народний спротив та підпільна революція', 'Andor V for Vendetta Les Miserables'],
    ],
  },
  {
    q: 'Як у сюжеті співвідносяться доля та воля героя?',
    opts: [
      ['🔥', 'Герой рішуче ламає наперед визначену долю', 'Gattaca Shawshank Redemption Andor'],
      ['🌀', 'Неминучість фатуму в дусі античної трагедії', 'Dark Oldboy No Country for Old Men'],
      ['🎲', 'Ланцюг абсурдних випадковостей веде до мети', 'Snatch Everything Everywhere Amelie'],
      ['🌱', 'Тихе прийняття змін і знаходження спокою', 'Perfect Days Frieren Soul'],
    ],
  },
  {
    q: 'Який тип минулого або ностальгії досліджує стрічка?',
    opts: [
      ['🚲', 'Теплі пригоди дитинства очима дорослого', 'Stand by Me Moonrise Kingdom My Neighbor Totoro'],
      ['🧠', 'Спроба стерти або відтворити болючі спогади', 'Eternal Sunshine Aftersun Reminiscence'],
      ['💌', 'Нездійсненне кохання й зустріч через багато років', 'Past Lives In the Mood for Love Cinema Paradiso'],
      ['📜', 'Дослідження родинних таємниць і старих архівів', 'Coco Incendies Knives Out'],
    ],
  },
  {
    q: 'Якщо медична або психологічна тема — який фокус?',
    opts: [
      ['🏥', 'Інтенсивна робота лікарні й боротьба за пацієнтів', 'ER The Pitt House MD'],
      ['🛋️', 'Сеанси психотерапії та подолання травми', 'Good Will Hunting Shrinking In Treatment'],
      ['🦠', 'Полювання на джерело загадкової епідемії', 'Contagion Station Eleven Chernobyl'],
      ['🧠', 'Дослідження неврології та граничних станів розуму', 'Awakenings A Beautiful Mind Shutter Island'],
    ],
  },
  {
    q: 'Хто веде аматорське або позасистемне розслідування?',
    opts: [
      ['🔍', 'Сусіди або звичайні громадяни-ентузіасти', 'Only Murders in the Building Game Night Rear Window'],
      ['📰', 'Журналісти-розслідувачі великого видання', 'Spotlight Zodiac All the Presidents Men'],
      ['🎙️', 'Подкастер або кінодокументаліст', 'Searching Bodkin Archive 81'],
      ['🕵️', 'Списаний зі служби екс-детектив', 'Slow Horses Mare of Easttown The Big Lebowski'],
    ],
  },
  {
    q: 'Який рівень умовності кіномови прийнятний?',
    opts: [
      ['🌀', 'Сюрреалізм, сни та логіка абсурду', 'Poor Things Twin Peaks Mulholland Drive'],
      ['🎭', 'Театралізовані декорації й розмовна умовність', 'Asteroid City Dogville Grand Budapest Hotel'],
      ['🪞', 'Метакіно, що обігрує штампи жанру', 'Cabin in the Woods Adaptation Scream'],
      ['🎥', 'Прозора реалістична форма без авторських трюків', 'Spotlight Manchester by the Sea The Holdovers'],
    ],
  },
  {
    q: 'Яка міфологічна чи фольклорна традиція цікава?',
    opts: [
      ['⚡', 'Скандинавські, грецькі чи кельтські міфи', 'The Northman Song of the Sea American Gods'],
      ['🕯️', 'Релігійні ордени, теологічні загадки й дилеми', 'Conclave Silence The Name of the Rose'],
      ['🌲', 'Локальний народний фольклор і лісові легенди', 'Princess Mononoke Wolfwalkers Mavka'],
      ['🔭', 'Світський раціоналістичний світогляд без міфів', 'Contact Interstellar Ex Machina'],
    ],
  },
  {
    q: 'Який стиль монтажу бойових та динамічних сцен ближчий?',
    opts: [
      ['⚡', 'Ритмічний кліповий монтаж під музику', 'Baby Driver Scott Pilgrim Spider-Verse'],
      ['🎥', 'Чіткі широкі плани без тряски камери', 'John Wick Raid Mad Max Fury Road'],
      ['🌊', 'Безперервні єдині дублі боїв', 'Daredevil Extraction Atomic Blonde'],
      ['⏳', 'Стилізоване уповільнення руху (slow-motion)', 'The Matrix 300 Dredd'],
    ],
  },
  {
    q: 'Яка форма людської самотності розкрита в центрі сюжету?',
    opts: [
      ['🏔️', 'Фізична ізоляція серед дикої природи чи в космосі', 'Cast Away The Martian Moon'],
      ['🌃', 'Відчуження у переповненому сучасному мегаполісі', 'Lost in Translation Her Taxi Driver'],
      ['🤝', 'Зустріч двох самотніх людей із різних світів', 'Intouchables The Holdovers Station Agent'],
      ['🌿', 'Гармонійне усамітнення й увага до дрібниць', 'Perfect Days Barakamon Spring Summer Fall Winter'],
    ],
  },
  {
    q: 'Якщо воєнна або антивоєнна тема — який ракурс?',
    opts: [
      ['🏠', 'Життя цивільних та виживання в тилу', 'The Pianist Jojo Rabbit Grave of the Fireflies'],
      ['⚔️', 'Реалістична хроніка військових операцій', '1917 Band of Brothers Saving Private Ryan'],
      ['🧠', 'Психологічний надлам та антивоєнна притча', 'All Quiet on the Western Front Apocalypse Now Come and See'],
      ['🕵️', 'Таємні операції розвідки та дипломатії', 'The Imitation Game Dunkirk Munich'],
    ],
  },
  {
    q: 'Який напрям візуальної культури та стилю домінує в кадрі?',
    opts: [
      ['👗', 'Висока мода, ательє та світ подіумів', 'Phantom Thread Cruella The Devil Wears Prada'],
      ['🧥', 'Субкультурний гранж і стріт-естетика 90-х', 'Trainspotting Euphoria Mid90s'],
      ['🏛️', 'Витончений архітектурний мінімалізм', 'Ex Machina Severance Past Lives'],
      ['⚙️', 'Брутальна індустріальна або стімпанк-фактура', 'Arcane Mad Max Metropolis'],
    ],
  },
  {
    q: 'Як формується групова динаміка у командних сюжетах?',
    opts: [
      ['🎯', 'Злагоджені профі з чітким розподілом функцій', 'Oceans Eleven Mission Impossible Money Heist'],
      ['🧩', 'Різношерсті аутсайдери змушені притиратися', 'Guardians of the Galaxy Arcane Slow Horses'],
      ['🕰️', 'Ветерани повертаються разом на фінальну справу', 'Heat Leverage Logan Lucky'],
      ['🔪', 'Усередині команди переховується таємний зрадник', 'The Thing Reservoir Dogs Among Us'],
    ],
  },
  {
    q: 'Який звуковий комфорт та динаміка гучності доречні?',
    opts: [
      ['🔊', 'Потужний кінотеатральний бас і вибухи', 'Dune Mad Max Top Gun Maverick'],
      ['🎵', 'Драйвовий ліцензований саундтрек без канонади', 'Baby Driver Guardians of the Galaxy Sing Street'],
      ['🎹', 'Делікатна акустика без різких перепадів гучності', 'Past Lives Chef About Time'],
      ['🔇', 'Тихий мінімалізм із акцентом на чисті голоси', '12 Angry Men Perfect Days Locke'],
    ],
  },
  {
    q: 'Який аспект амбіцій і влади є ядром драми?',
    opts: [
      ['👑', 'Політична або ділова корона за будь-яку ціну', 'Succession Wolf of Wall Street There Will Be Blood'],
      ['🥁', 'Одержимість досконалістю у творчості чи спорті', 'Whiplash Black Swan Tar'],
      ['🪞', 'Заздрість і прихована боротьба за статус', 'The Talented Mr Ripley Saltburn Parasite'],
      ['🌿', 'Свідомий вихід із гонки заради простого життя', 'Perfect Days Soul Walter Mitty'],
    ],
  },
  {
    q: 'Якщо в сюжеті присутня гра або система правил — яка саме?',
    opts: [
      ['🔺', 'Жорстокі турніри на виживання із правилами', 'Squid Game Alice in Borderland Battle Royale'],
      ['🧩', 'Інтелектуальні квести, пастки й загадки', 'Saw Cube Escape Room'],
      ['🎰', 'Азарт, покер, ставки та ризик у казино', 'Casino Royale Mollys Game Rounders'],
      ['🐉', 'Рольові, настільні чи командні пригоди', 'Dungeons Dragons Honor Among Thieves Game Night'],
    ],
  },
  {
    q: 'Яка гендерна перспектива протагоніста цікавить у цій історії?',
    opts: [
      ['👑', 'Харизматична головна героїня в центрі подій', 'Frieren The Queens Gambit Anatomy of a Fall'],
      ['🧔', 'Чоловічий погляд на кризу й відповідальність', 'The Bear Manchester by the Sea True Detective'],
      ['⚖️', 'Паритетний тандем чоловіка й жінки', 'Before Sunrise Severance Mr and Mrs Smith'],
      ['🌐', 'Поліфонічний ансамбль із багатьма героями', 'Succession Parasite Magnolia'],
    ],
  },
  {
    q: 'Яка міська архітектурна фактура виглядає найцікавіше?',
    opts: [
      ['🏰', 'Старовинні європейські вулички й мостові', 'In Bruges Amelie Before Sunrise'],
      ['🏮', 'Неонові багаторівневі квартали Східної Азії', 'Cyberpunk Edgerunners Blade Runner Chungking Express'],
      ['🏭', 'Похмурі індустріальні або портові передмістя', 'The Wire Peaky Blinders Mare of Easttown'],
      ['🏙️', 'Скляні хмарочоси сучасних фінансових центрів', 'Succession Mr Robot Margin Call'],
    ],
  },
  {
    q: 'Який рівень комедії в анімації підходить зараз?',
    opts: [
      ['🦊', 'Багаторівнева сатира для дорослої аудиторії', 'Zootopia Fantastic Mr Fox BoJack Horseman'],
      ['🤪', 'Стрімкий візуальний гумор і ексцентричність', 'The Mitchells vs Machines Lego Movie Spider-Verse'],
      ['🌸', 'Ніжна життєва іронія й теплота', 'Spy x Family Kikis Delivery Service Totoro'],
      ['⚔️', 'Повна відсутність гумору — серйозна драма чи екшн', 'Arcane Blue Eye Samurai Princess Mononoke'],
    ],
  },
  {
    q: 'Якщо формат антології — яка її структура?',
    opts: [
      ['🤖', 'Окрема науково-фантастична притча в кожній серії', 'Black Mirror Love Death and Robots Twilight Zone'],
      ['🕵️', 'Новий кримінальний сюжет у кожному сезоні', 'Fargo True Detective The White Lotus'],
      ['🎨', 'Різні анімаційні студії та стилі в одній збірці', 'Star Wars Visions The Animatrix Secret Level'],
      ['🎞️', 'Єдина наскрізна історія замість антології', 'Severance Dark Succession'],
    ],
  },
  {
    q: 'Який мотив дороги або втечі є рушієм сюжету?',
    opts: [
      ['🚓', 'Втеча від закону або переслідувачів', 'The Fugitive Catch Me If You Can Good Time'],
      ['🏡', 'Довге повернення до рідних місць через роки', 'Paris Texas The Straight Story Odyssey'],
      ['🔎', 'Пошук зниклої людини у незнайомому краю', 'Prisoners Searching Wind River'],
      ['🧭', 'Наукова чи археологічна експедиція до невідомого', 'Annihilation The Lost City of Z Interstellar'],
    ],
  },
  {
    q: 'Яка емоційна температура діалогів у драмі ближча?',
    opts: [
      ['🧊', 'Стриманий підтекст, де головне лишається невисловленим', 'Remains of the Day Past Lives In the Mood for Love'],
      ['🔥', 'Відверті емоційні зіткнення й чесні суперечки', 'Marriage Story The Bear Succession'],
      ['⚖️', 'Раціональне доведення правоти фактами й логікою', '12 Angry Men Spotlight Anatomy of a Fall'],
      ['☕', 'Невимушена дружня розмова без гострих кутів', 'Before Sunrise Chef Ted Lasso'],
    ],
  },
  {
    q: 'Який віковий етап героїв у центрі уваги?',
    opts: [
      ['🌱', 'Підлітковий вік і перше пізнання світу', 'Stranger Things Stand by Me Lady Bird'],
      ['🔥', 'Молодість, старт кар’єри та пошук місця', 'Whiplash Frances Ha Worst Person in the World'],
      ['🧭', 'Зрілий вік і переосмислення життєвого курсу', 'Severance Another Round The Bear'],
      ['🕰️', 'Старший вік, підбиття підсумків і спадок', 'The Father Up Perfect Days'],
    ],
  },
  {
    q: 'Яка точка зору та спосіб оповіді (наратив) вам цікавіші?',
    opts: [
      ['📖', 'Суб’єктивна розповідь від першої особи', 'Mr Robot Fleabag Fight Club'],
      ['👁️', 'Об’єктивний погляд всезнаючого оповідача', 'Dune Oppenheimer Parasite'],
      ['🔄', 'Одна подія очима різних персонажів (ефект Расьомона)', 'Rashomon The Last Duel Knives Out'],
      ['🎥', 'Спостереження «камера як свідок» (документальний стиль)', 'The Office Nomadland Anatomy of a Fall'],
    ],
  },

  // 101–120: Детальне стилістичне налаштування (Максимум)
  {
    q: 'Який підхід до екранізації міфів та коміксів вам ближчий?',
    opts: [
      ['🖤', 'Похмурий приземлений реалізм і деконструкція', 'The Batman Watchmen The Boys'],
      ['🎨', 'Експресивний візуальний поп-арт і стиль', 'Spider-Verse Scott Pilgrim Sin City'],
      ['⚔️', 'Класичний високий героїчний епос', 'Lord of the Rings Gladiator Dune'],
      ['🤪', 'Самоіронічна комедійна пародія на канон', 'Deadpool Guardians of the Galaxy The Tick'],
    ],
  },
  {
    q: 'Який колорит у шпигунських трилерах приваблює?',
    opts: [
      ['🌧️', 'Похмурі реалістичні будні розвідки без глянцю', 'Slow Horses Tinker Tailor Soldier Spy The Spy Who Came in'],
      ['🍸', 'Динамічні міжнародні операції з елегантним стилем', 'Casino Royale Mission Impossible The Man from UNCLE'],
      ['🏃', 'Оперативник-одинак тікає від власних спецслужб', 'The Bourne Identity Three Days of the Condor Jackal'],
      ['📜', 'Шпигунство доби світових конфліктів і холодної війни', 'The Americans Bridge of Spies Munich'],
    ],
  },
  {
    q: 'Якщо тема кулінарії та їжі — який формат сюжету?',
    opts: [
      ['🔥', 'Жорсткий перфекціонізм і стрес професійної кухні', 'The Bear Boiling Point Burnt'],
      ['🍜', 'Тихий затишний нічний бар із історіями відвідувачів', 'Midnight Diner Tampopo The Taste of Things'],
      ['🚚', 'Вулична їжа, фудтрак і пошук творчої свободи', 'Chef Julie and Julia Eat Drink Man Woman'],
      ['🐭', 'Надихаюча кулінарна анімація чи казка', 'Ratatouille Spirited Away Dungeon Meshi'],
    ],
  },
  {
    q: 'Як подаються філософські ідеї у стрічці?',
    opts: [
      ['🗣️', 'Через яскраві діалоги й суперечки персонажів', 'My Dinner with Andre Before Sunset Waking Life'],
      ['🌊', 'Через візуальні образи та символізм без прямих пояснень', 'Tree of Life Stalker 2001 A Space Odyssey'],
      ['🚀', 'Вплетено у динамічний жанр фантастики чи трилера', 'Arrival Matrix Ex Machina'],
      ['☕', 'Через прості буденні дії персонажів', 'Perfect Days Paterson Soul'],
    ],
  },
  {
    q: 'Яка природна стихія стає головним викликом на виживання?',
    opts: [
      ['🏔️', 'Високогір’я, холод і лавини', 'Society of the Snow Everest The Revenant'],
      ['🏜️', 'Палюча пустеля й нестача води', 'Dune Lawrence of Arabia 127 Hours'],
      ['🌿', 'Тропічні джунглі та ізоляція від цивілізації', 'Lost City of Z Apocalypto Aguirre'],
      ['🌊', 'Відкритий океан і шторми', 'Life of Pi All Is Lost In the Heart of the Sea'],
    ],
  },
  {
    q: 'Яка техніка візуалізації руху в анімації подобається більше?',
    opts: [
      ['✏️', 'Класична плавна покадрова 2D-промальовка', 'Spirited Away Klaus Wolfwalkers'],
      ['🖌️', 'Гібридне 3D із мальованою штриховкою коміксу', 'Spider-Verse Arcane Puss in Boots Last Wish'],
      ['✨', 'Фотореалістична сучасна 3D-графіка', 'Soul Coco Rango'],
      ['📐', 'Стримана стилізована графіка з площинними формами', 'Samurai Jack Persepolis Song of the Sea'],
    ],
  },
  {
    q: 'Який мотив помсти або справедливості вам ближчий?',
    opts: [
      ['♟️', 'Холоднокровний багатоходовий план розплати', 'The Glory Count of Monte Cristo Oldboy'],
      ['🔥', 'Стрімка силова відплата за близьких', 'John Wick Gladiator Sicario'],
      ['🕊️', 'Відмова від помсти заради морального звільнення', 'Vinland Saga Three Billboards Unforgiven'],
      ['⚖️', 'Публічний суд і викриття перед законом', 'Dark Waters Spotlight Judgment at Nuremberg'],
    ],
  },
  {
    q: 'Яка траєкторія змін головного героя найцікавіша?',
    opts: [
      ['🌱', 'Моральне зростання й набуття сміливості', 'Frieren Good Will Hunting Lord of the Rings'],
      ['🖤', 'Трагічне падіння і втрата моральних орієнтирів', 'Breaking Bad Godfather There Will Be Blood'],
      ['🧘', 'Прийняття себе і звільнення від зайвих очікувань', 'Soul Everything Everywhere Walter Mitty'],
      ['🛡️', 'Незламний герой, який змінює світ навколо себе', 'Paddington Shawshank Redemption 12 Angry Men'],
    ],
  },
  {
    q: 'Чи приваблює мотив таємних товариств і закритих спільнот?',
    opts: [
      ['🏛️', 'Закриті елітні ордени, конклави й таємні клуби', 'Eyes Wide Shut Conclave Angels and Demons'],
      ['🎓', 'Тісні студентські чи наукові гуртки зі своїми секретами', 'Dead Poets Society Kill Your Darlings Saltburn'],
      ['🔥', 'Підпільні мережі спротиву в тоталітарному світі', 'Andor V for Vendetta Silo'],
      ['☀️', 'Прозоре повсякденне суспільство без конспірології', 'Ted Lasso The Bear Chef'],
    ],
  },
  {
    q: 'Яка внутрішня структура епізодів у серіалі зручніша?',
    opts: [
      ['📋', 'Процедурал: кожна серія — окрема завершена справа', 'Sherlock House MD Poker Face'],
      ['🕸️', 'Суцільна наскрізна арка з кліфгенгерами наприкінці', 'Breaking Bad Dark Severance'],
      ['⚖️', 'Справа тижня плюс спільна сезонна таємниця', 'True Detective X-Files Person of Interest'],
      ['☕', 'Невеликі затишні історії без напруги кінцівок', 'Ted Lasso Frieren Midnight Diner'],
    ],
  },
  {
    q: 'Яка тема архітектури та інженерії приваблює на екрані?',
    opts: [
      ['🏛️', 'Величні будівлі та доля архітектора', 'The Brutalist Columbus Fountainhead'],
      ['🏭', 'Занедбані споруди, зони відчуження й індустріальна пам’ять', 'Stalker Chernobyl Dark'],
      ['🚀', 'Мегаструктури, космічні кораблі та станції', 'Interstellar Foundation Elysium'],
      ['🏡', 'Затишне ремісництво й облаштування простору', 'Paterson Perfect Days Kikis Delivery Service'],
    ],
  },
  {
    q: 'Який підхід до історичної драми для вас переконливіший?',
    opts: [
      ['📜', 'Скрупульозна документальна точність подій і фактів', 'Spotlight Chernobyl Zodiac'],
      ['👤', 'Доля маловідомої людини на тлі великої епохи', 'Shogun The Pianist Cold War'],
      ['🎭', 'Психологічний портрет суперечливої історичної постаті', 'Oppenheimer Amadeus Tár'],
      ['🥂', 'Іронічна стилізація історичних міфів', 'The Favourite The Great Inglourious Basterds'],
    ],
  },
  {
    q: 'Який прийом звуку в трилері створює найкращий саспенс?',
    opts: [
      ['🌫️', 'Низькочастотний тривожний гул і ембієнт', 'Sicario Arrival Blade Runner 2049'],
      ['🎻', 'Різка напружена струнна оркестровка', 'Psycho Black Swan There Will Be Blood'],
      ['🤫', 'Повна тиша, кроки, скрип і дихання в темряві', 'No Country for Old Men A Quiet Place Rosemarys Baby'],
      ['⏰', 'Нав’язливий метроном, цокання або індустріальний ритм', 'Dunkirk Whiplash Tenet'],
    ],
  },
  {
    q: 'Яка комедія про робочі будні смішить найбільше?',
    opts: [
      ['🗂️', 'Абсурдна офісна бюрократія і керівництво', 'The Office Silicon Valley Severance'],
      ['🎬', 'Творчий хаос за лаштунками шоу чи кіно', 'The Studio Tropic Thunder 30 Rock'],
      ['⚖️', 'Гостра конкуренція на межі професійного фолу', 'Succession Veep Thank You for Smoking'],
      ['🌱', 'Комічне освоєння незвичної для героя професії', 'Ted Lasso The Intern My Cousin Vinny'],
    ],
  },
  {
    q: 'Який рівень наукової достовірності очікується у фантастиці?',
    opts: [
      ['🔭', 'Сувора наукова точність і реальна фізика (Hard Sci-Fi)', 'The Martian Interstellar Apollo 13'],
      ['🧪', 'Правдоподібна теорія на межі сучасної науки', 'Arrival Ex Machina Gattaca'],
      ['🌌', 'Художня фантастика без пояснення технічних деталей', 'Severance Her Eternal Sunshine'],
      ['🪄', 'Космічна чи міфічна казка без прив’язки до науки', 'Star Wars Guardians of the Galaxy Dune'],
    ],
  },
  {
    q: 'Що стає першоджерелом загрози в науково-фантастичних трилерах?',
    opts: [
      ['🧬', 'Неконтрольована біотехнологія, клони або вірус', 'Gattaca Annihilation Orphan Black'],
      ['🤖', 'Збій автономної системи керування або ШІ', '2001 A Space Odyssey Ex Machina Upgrade'],
      ['🌀', 'Порушення законів простору, часу або реальності', 'Coherence Primer Dark'],
      ['🏭', 'Жадібність корпорацій при колонізації чи видобутку', 'Alien Avatar Silo'],
    ],
  },
  {
    q: 'Яка міра деталізації предметного побуту в кадрі подобається?',
    opts: [
      ['🍲', 'Гіперреалістичні деталі щоденної рутини й праці', 'The Bear Shoplifters Manchester by the Sea'],
      ['🎀', 'Естетизовані, ретельно стилізовані інтер’єри', 'Grand Budapest Hotel Amelie Phantom Thread'],
      ['⬜', 'Стерильний функціональний мінімалізм', 'Ex Machina Severance Gattaca'],
      ['🏰', 'Пишна багатошарова декоративність світу', 'Lord of the Rings Poor Things Blade Runner 2049'],
    ],
  },
  {
    q: 'Як формується співпраця групи героїв у пригодницькій історії?',
    opts: [
      ['🛠️', 'Кожен учасник закриває унікальну технічну роль', 'Inception Oceans Eleven Leverage'],
      ['🔥', 'Постійна суперечка лідерів усередині команди', 'Succession The Avengers Alien'],
      ['🤝', 'Взаємна довіра, що загартовується в небезпеці', 'Lord of the Rings Andor Stranger Things'],
      ['🐺', 'Одинаки об’єднуються тимчасово на одну місію', 'Seven Samurai The Suicide Squad Guardians of the Galaxy'],
    ],
  },
  {
    q: 'Яка композиційна форма завершення фінальної сцени ближча?',
    opts: [
      ['⚡', 'Стрімка кульмінація без затяжного прощання', 'Whiplash Parasite Sicario'],
      ['🌅', 'Тривалий спокійний епілог після розв’язання конфлікту', 'Lord of the Rings Oppenheimer Past Lives'],
      ['🔁', 'Символічне віддзеркалення першої сцени твору', 'Breaking Bad The Godfather Shawshank Redemption'],
      ['🧩', 'Короткий фінальний кадр, що перевертає зміст побаченого', 'Inception Shutter Island Usual Suspects'],
    ],
  },
  {
    q: 'Який рівень концентрації уваги ви готові приділити сюжету?',
    opts: [
      ['☕', 'Легке залучення без необхідності запам’ятовувати імена', 'Paddington Chef Mamma Mia'],
      ['🎬', 'Звичайне комфортне стеження за основною інтригою', 'Knives Out Top Gun Maverick Ted Lasso'],
      ['🔍', 'Уважне відстежування деталей, дат і візуальних підказок', 'Severance Zodiac Mindhunter'],
      ['🧠', 'Максимальне аналітичне занурення без жодного відволікання', 'Dark Tenet Primer'],
    ],
  },
];

export const QUESTIONS_120: QuizQuestion[] = RAW_BLUEPRINTS.map((bp, idx) => ({
  q: `${idx + 1}. ${bp.q}`,
  opts: bp.opts.map(([emoji, label, term]) => ({
    emoji,
    label,
    term,
  })),
}));

const TRANSLATED_QUESTION_PACKS: Partial<Record<LangCode, TranslatedQuestionRow[]>> = {
  pl: PL_QUESTIONS,
  de: DE_QUESTIONS,
  fr: FR_QUESTIONS,
  cs: CS_QUESTIONS,
  sk: SK_QUESTIONS,
  lt: LT_QUESTIONS,
  lv: LV_QUESTIONS,
  et: ET_QUESTIONS,
  ro: RO_QUESTIONS,
  it: IT_QUESTIONS,
  es: ES_QUESTIONS,
  sv: SV_QUESTIONS,
  fi: FI_QUESTIONS,
  da: DA_QUESTIONS,
  nl: NL_QUESTIONS,
};

const localizedQuestionCache: Partial<Record<LangCode, QuizQuestion[]>> = {
  uk: QUESTIONS_120,
};

export function getQuestionsForLang(lang: LangCode): QuizQuestion[] {
  const cached = localizedQuestionCache[lang];
  if (cached) return cached;

  const rows = TRANSLATED_QUESTION_PACKS[lang];
  if (!rows) return QUESTIONS_120;

  const built: QuizQuestion[] = RAW_BLUEPRINTS.map((bp, idx) => {
    const row = rows[idx];
    if (!row) return QUESTIONS_120[idx];
    return {
      q: `${idx + 1}. ${row[0]}`,
      opts: bp.opts.map(([emoji, fallbackLabel, term], optIdx) => ({
        emoji,
        label: row[optIdx + 1] || fallbackLabel,
        term,
      })),
    };
  });

  localizedQuestionCache[lang] = built;
  return built;
}
