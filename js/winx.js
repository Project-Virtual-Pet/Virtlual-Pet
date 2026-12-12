/* =========================================================
   Winx Virtual Pet — уся логіка гри (winx.html)
   Підключається в winx.html: <script src="js/winx.js"></script>
   Картинки лежать у images/winx/
   ========================================================= */
const FAIRIES = [
  {
    id: "bloom",
    sprite: "images/winx/bloom_fairy.png", // ФЕЯ БЕЗ ФОНУ (Блум)
    name: "Блум",
    power: "Вогонь Дракона",
    accent: "#38bdf8",
    accent2: "#fb923c",
    glow: "rgba(56, 189, 248, 0.45)",
    sparkle: "🔥",
    greeting: "Привіт! Я Блум — допоможеш мені та Кіко підготуватися до дня в Алфеї?",
    images: {
      living: "images/winx/bloom_living.jpg",
      food: "images/winx/bloom_kitchen.jpg",
      drink: "images/winx/bloom_kitchen.jpg",
      wardrobe: "images/winx/bloom_living.jpg",
      bath: "images/winx/bloom_bath.jpg",
      sleep: "images/winx/bloom_bedroom.jpg"
    },
    foods: [
      { icon: "🍕", name: "Піца із сиром", sub: "+25 до ситості", boost: 25, react: "Ммм, гаряча піца — улюблена страва! 🔥" },
      { icon: "🥞", name: "Панкейки з ягодами", sub: "+22 до ситості", boost: 22, react: "Солодкі панкейки заряджають Вогонь Дракона!" },
      { icon: "🧁", name: "Морквяний капкейк", sub: "+20 • радість Кіко", boost: 20, react: "Кіко у захваті від морквяного капкейка! 🐰" },
      { icon: "🥐", name: "Круасан із шоколадом", sub: "+18 до ситості", boost: 18, react: "Хрусткий круасан — ідеальний сніданок!" }
    ],
    drinks: [
      { icon: "☕", name: "Какао з маршмелоу", sub: "+25 до пиття", boost: 25, react: "Тепле какао таке затишне!" },
      { icon: "🍊", name: "Апельсиновий фреш", sub: "+22 до пиття", boost: 22, react: "Свіжий цитрусовий заряд енергії!" },
      { icon: "🍓", name: "Ягідний смузі", sub: "+20 до пиття", boost: 20, react: "Ягідний смак просто чарівний!" }
    ],
    outfits: [
      { icon: "🧚‍♀️", name: "Базовий образ феї", sub: "Блакитний сяючий сет і крила", aura: "rgba(56,189,248,0.12)" },
      { icon: "🐰", name: "Піжама з кроликами", sub: "М'який домашній образ із зірочками", aura: "rgba(192,132,252,0.16)" },
      { icon: "🔥", name: "Вогняна сукня", sub: "Помаранчево-бірюзовий вечірній образ", aura: "rgba(251,146,60,0.18)" }
    ],
    soaps: [
      { icon: "🔥", name: "Мило-вогник", sub: "Апельсин і мед", color: "rgba(251,146,60,0.65)" },
      { icon: "⭐", name: "Блакитна зірочка", sub: "Блискуча піна", color: "rgba(56,189,248,0.65)" },
      { icon: "🧴", name: "Ванільна крем-пінка", sub: "Ніжний догляд", color: "rgba(253,230,138,0.7)" }
    ],
    scenario: [
      "Привітатися з Блум у вітальні",
      "Нагодувати Блум і пригостити Кіко на кухні",
      "Дати улюблений напій",
      "Обрати новий образ у гардеробі",
      "Обрати мило та скупати Блум у ванні",
      "Вкласти спати під зоряний балдахін"
    ]
  },
  {
    id: "stella",
    sprite: "images/winx/stella_fairy.png", // ФЕЯ БЕЗ ФОНУ (Стелла)
    name: "Стелла",
    power: "Сонце і Місяць",
    accent: "#fbbf24",
    accent2: "#f472b6",
    glow: "rgba(251, 191, 36, 0.45)",
    sparkle: "☀️",
    greeting: "Привіт, стилісте! Я Стелла — влаштуймо найсяючіший день на Солярії!",
    images: {
      living: "images/winx/stella_living.jpg",
      food: "images/winx/stella_kitchen.jpg",
      drink: "images/winx/stella_kitchen.jpg",
      wardrobe: "images/winx/stella_living.jpg",
      bath: "images/winx/stella_bath.jpg",
      sleep: "images/winx/stella_bedroom.jpg"
    },
    foods: [
      { icon: "🍬", name: "Макаруни Солярії", sub: "+24 до ситості", boost: 24, react: "Ідеальні макаруни — красиво і смачно! ✨" },
      { icon: "🥭", name: "Салат із манго", sub: "+22 до ситості", boost: 22, react: "Сонячне манго дарує блиск!" },
      { icon: "🥑", name: "Авокадо-тост", sub: "+20 до ситості", boost: 20, react: "Модний перекус перед показом!" },
      { icon: "🥧", name: "Золота тарталетка", sub: "+25 до ситості", boost: 25, react: "Справжній королівський десерт!" }
    ],
    drinks: [
      { icon: "🍹", name: "Манговий лимонад", sub: "+25 до пиття", boost: 25, react: "Освіжаюче й суперстильно! ☀️" },
      { icon: "🍓", name: "Полуничний мілкшейк", sub: "+22 до пиття", boost: 22, react: "Рожевий мілкшейк піднімає настрій!" },
      { icon: "🍑", name: "Персиковий чай", sub: "+20 до пиття", boost: 20, react: "Ніжний аромат персика — краса!" }
    ],
    outfits: [
      { icon: "☀️", name: "Базовий образ феї", sub: "Помаранчевий блискучий сет і крила", aura: "rgba(251,191,36,0.14)" },
      { icon: "🎀", name: "Шовковий халатик", sub: "Рожева піжама з маскою для сну", aura: "rgba(244,114,182,0.16)" },
      { icon: "👑", name: "Сукня принцеси", sub: "Вечірнє золото Солярії", aura: "rgba(250,204,21,0.2)" }
    ],
    soaps: [
      { icon: "☀️", name: "Шимер-сонечко", sub: "Золоті блискітки", color: "rgba(250,204,21,0.7)" },
      { icon: "🌙", name: "Персиковий півмісяць", sub: "Ароматна бомбочка", color: "rgba(251,146,60,0.65)" },
      { icon: "💎", name: "Рожевий кристал", sub: "Квітковий спа-гель", color: "rgba(244,114,182,0.65)" }
    ],
    scenario: [
      "Привітатися зі Стеллою біля золотого дзеркала",
      "Обрати стильний перекус на кухні",
      "Освіжити Стеллу лимонадом або мілкшейком",
      "Влаштувати примірку в гардеробі",
      "Провести спа-купання із шимер-милом",
      "Увімкнути місячне світло для відпочинку"
    ]
  },
  {
    id: "flora",
    sprite: "images/winx/flora_fairy.png", // ФЕЯ БЕЗ ФОНУ (Флора)
    name: "Флора",
    power: "Сила Природи",
    accent: "#f472b6",
    accent2: "#34d399",
    glow: "rgba(52, 211, 153, 0.45)",
    sparkle: "🌸",
    greeting: "Вітаю! Я Флора — у моїй оранжереї сьогодні розквітли нові троянди.",
    images: {
      living: "images/winx/flora_living.jpg",
      food: "images/winx/flora_kitchen.jpg",
      drink: "images/winx/flora_kitchen.jpg",
      wardrobe: "images/winx/flora_living.jpg",
      bath: "images/winx/flora_bath.jpg",
      sleep: "images/winx/flora_bedroom.jpg"
    },
    foods: [
      { icon: "🥧", name: "Ягідний пиріг", sub: "+25 до ситості", boost: 25, react: "Який ніжний аромат ягід і м'яти! 🌸" },
      { icon: "🥗", name: "Квітковий салат", sub: "+22 до ситості", boost: 22, react: "Свіжість самої природи!" },
      { icon: "🍯", name: "Тости з інжиром", sub: "+20 до ситості", boost: 20, react: "Мед та інжир — чудове поєднання!" },
      { icon: "🍓", name: "Полуниця з вершками", sub: "+23 до ситості", boost: 23, react: "Солодко й дуже затишно!" }
    ],
    drinks: [
      { icon: "🍵", name: "Ромашковий чай", sub: "+25 до пиття", boost: 25, react: "Трав'яний чай дарує гармонію 🌿" },
      { icon: "🥝", name: "Зелений смузі", sub: "+22 до пиття", boost: 22, react: "Ківі та яблуко — заряд свіжості!" },
      { icon: "💜", name: "Лавандовий лимонад", sub: "+20 до пиття", boost: 20, react: "Легкий квітковий смак!" }
    ],
    outfits: [
      { icon: "🌸", name: "Базовий образ феї", sub: "Рожева сукня-пелюстка і крила", aura: "rgba(244,114,182,0.14)" },
      { icon: "🌿", name: "М'ятна піжама", sub: "Затишний сет із листочками", aura: "rgba(52,211,153,0.16)" },
      { icon: "🌷", name: "Образ садівниці", sub: "Квітковий сарафан із фартухом", aura: "rgba(167,243,208,0.18)" }
    ],
    soaps: [
      { icon: "🌹", name: "Бутон троянди", sub: "Мило ручної роботи", color: "rgba(244,114,182,0.68)" },
      { icon: "🌿", name: "М'ятний листочок", sub: "Трав'яна свіжість", color: "rgba(52,211,153,0.68)" },
      { icon: "💜", name: "Лавандова піна", sub: "Заспокійливий догляд", color: "rgba(192,132,252,0.68)" }
    ],
    scenario: [
      "Завітати до Флори у квітучу оранжерею",
      "Пригостити Флору ягідною або квітковою стравою",
      "Заварити ароматний трав'яний напій",
      "Підібрати природний образ у гардеробі",
      "Скупати Флору у ванні з пелюстками та милом",
      "Приглушити світлячків на час сну"
    ]
  },
  {
    id: "musa",
    sprite: "images/winx/musa_fairy.png", // ФЕЯ БЕЗ ФОНУ (Муза)
    name: "Муза",
    power: "Сила Музики",
    accent: "#fb7185",
    accent2: "#a855f7",
    glow: "rgba(251, 113, 133, 0.45)",
    sparkle: "🎵",
    greeting: "Йоу, привіт! Я Муза — допоможи мені набратися сил перед репетицією!",
    images: {
      living: "images/winx/musa_living.jpg",
      food: "images/winx/musa_kitchen.jpg",
      drink: "images/winx/musa_kitchen.jpg",
      wardrobe: "images/winx/musa_living.jpg",
      bath: "images/winx/musa_bath.jpg",
      sleep: "images/winx/musa_bedroom.jpg"
    },
    foods: [
      { icon: "🍜", name: "Теплий рамен", sub: "+25 до ситості", boost: 25, react: "О так, рамен — топ перед концертом! 🎵" },
      { icon: "🍣", name: "Сет ролів", sub: "+22 до ситості", boost: 22, react: "Смакота, ритм одразу повертається!" },
      { icon: "🍡", name: "Полуничні моті", sub: "+20 до ситості", boost: 20, react: "М'які моті — найкраща солодка пауза!" },
      { icon: "🥨", name: "Хрусткі снеки", sub: "+18 до ситості", boost: 18, react: "Зручно перекусити прямо в студії!" }
    ],
    drinks: [
      { icon: "🧋", name: "Бабл-ті з тапіокою", sub: "+25 до пиття", boost: 25, react: "Бабл-ті — мій абсолютний фаворит!" },
      { icon: "🍒", name: "Вишнева газована", sub: "+22 до пиття", boost: 22, react: "Шипить прямо в такт музиці! 🎶" },
      { icon: "🍵", name: "Матча-лате", sub: "+20 до пиття", boost: 20, react: "Чудово бадьорить для нових хітів!" }
    ],
    outfits: [
      { icon: "🎵", name: "Базовий образ феї", sub: "Рубіновий сет і бузкові крила", aura: "rgba(251,113,133,0.16)" },
      { icon: "🎧", name: "Піжама з нотами", sub: "Вільний фіолетовий домашній сет", aura: "rgba(168,85,247,0.18)" },
      { icon: "🎤", name: "Концертний лук", sub: "Сценічна блискуча куртка", aura: "rgba(244,63,94,0.2)" }
    ],
    soaps: [
      { icon: "🎼", name: "Скрипковий ключ", sub: "Малинова піна", color: "rgba(251,113,133,0.7)" },
      { icon: "🫐", name: "Ягідний біт", sub: "Бузковий гель-піна", color: "rgba(168,85,247,0.7)" },
      { icon: "🍒", name: "Вишневе сердечко", sub: "Яскравий аромат", color: "rgba(244,63,94,0.7)" }
    ],
    scenario: [
      "Зловити ритм із Музою в її музичній студії",
      "Нагодувати Музу улюбленою азійською стравою",
      "Дати бабл-ті або освіжаючий напій",
      "Змінити образ у гардеробі",
      "Влаштувати пінну ванну з музичним милом",
      "Увімкнути тихий нічник для відпочинку"
    ]
  },
  {
    id: "tecna",
    sprite: "images/winx/tecna_fairy.png", // ФЕЯ БЕЗ ФОНУ (Текна)
    name: "Текна",
    power: "Сила Технологій",
    accent: "#a855f7",
    accent2: "#84cc16",
    glow: "rgba(132, 204, 22, 0.42)",
    sparkle: "⚡",
    greeting: "Система активна! Я Текна — доведімо всі показники до 100%.",
    images: {
      living: "images/winx/tecna_living.jpg",
      food: "images/winx/tecna_kitchen.jpg",
      drink: "images/winx/tecna_kitchen.jpg",
      wardrobe: "images/winx/tecna_living.jpg",
      bath: "images/winx/tecna_bath.jpg",
      sleep: "images/winx/tecna_bedroom.jpg"
    },
    foods: [
      { icon: "🍱", name: "Розумний бенто-бокс", sub: "+25 до ситості", boost: 25, react: "Ідеальний баланс нутрієнтів: 100%! ⚡" },
      { icon: "🍫", name: "Енерго-батончик", sub: "+20 до ситості", boost: 20, react: "Швидке підзаряджання виконано!" },
      { icon: "🥪", name: "Сендвіч із сиром", sub: "+22 до ситості", boost: 22, react: "Практично і смачно!" },
      { icon: "🫐", name: "Чорничний чизкейк", sub: "+24 до ситості", boost: 24, react: "Схвалюю цей солодкий апгрейд!" }
    ],
    drinks: [
      { icon: "🧪", name: "Лаймовий коктейль", sub: "+25 до пиття", boost: 25, react: "Вітамінний рівень відновлено! 💚" },
      { icon: "💧", name: "Блакитний ізотонік", sub: "+22 до пиття", boost: 22, react: "Оптимальна гідратація!" },
      { icon: "☕", name: "Розумне какао", sub: "+20 до пиття", boost: 20, react: "Температура рівно 62°C — ідеально!" }
    ],
    outfits: [
      { icon: "⚡", name: "Базовий образ феї", sub: "Лавандовий комбінезон і крила", aura: "rgba(168,85,247,0.16)" },
      { icon: "👾", name: "Піксельний сет", sub: "Сріблясто-фіолетова піжама", aura: "rgba(132,204,22,0.16)" },
      { icon: "💠", name: "Голографік-сукня", sub: "Геометричний футуристичний лук", aura: "rgba(56,189,248,0.18)" }
    ],
    soaps: [
      { icon: "⬢", name: "Лаймовий гексагон", sub: "Піксельний кристал", color: "rgba(132,204,22,0.7)" },
      { icon: "🌌", name: "Космічний перламутр", sub: "Лавандова піна", color: "rgba(168,85,247,0.7)" },
      { icon: "🧊", name: "М'ятний куб", sub: "Освіжаючий ефект", color: "rgba(45,212,191,0.7)" }
    ],
    scenario: [
      "Активувати панель Текни у смарт-кімнаті",
      "Поповнити ситість збалансованою їжею",
      "Зарядитися вітамінним напоєм",
      "Просканувати новий образ у гардеробі",
      "Запустити смарт-ванну з обраним милом",
      "Увімкнути режим цифрового зоряного сну"
    ]
  },
  {
    id: "layla",
    sprite: "images/winx/layla_fairy.png", // ФЕЯ БЕЗ ФОНУ (Лейла)
    name: "Лейла",
    power: "Хвилі та Морфікс",
    accent: "#2dd4bf",
    accent2: "#f472b6",
    glow: "rgba(45, 212, 191, 0.45)",
    sparkle: "🌊",
    greeting: "Привіт! Я Лейла — після танців біля океану час смачно поїсти та освіжитися!",
    images: {
      living: "images/winx/layla_living.jpg",
      food: "images/winx/layla_kitchen.jpg",
      drink: "images/winx/layla_kitchen.jpg",
      wardrobe: "images/winx/layla_living.jpg",
      bath: "images/winx/layla_bath.jpg",
      sleep: "images/winx/layla_bedroom.jpg"
    },
    foods: [
      { icon: "🥣", name: "Тропік смузі-боул", sub: "+25 до ситості", boost: 25, react: "Суперенергія для нових танців! 🌊" },
      { icon: "🐟", name: "Лосось із рисом", sub: "+24 до ситості", boost: 24, react: "Чудовий обід принцеси Андроса!" },
      { icon: "🍍", name: "Фруктові шпажки", sub: "+20 до ситості", boost: 20, react: "Соковиті тропічні фрукти!" },
      { icon: "🥥", name: "Кокосове печиво", sub: "+19 до ситості", boost: 19, react: "Хрустке та ароматне!" }
    ],
    drinks: [
      { icon: "🥥", name: "Кокосова вода", sub: "+25 до пиття", boost: 25, react: "Мов свіжий бриз на Андросі! 🌊" },
      { icon: "🧊", name: "Океанський лимонад", sub: "+22 до пиття", boost: 22, react: "Бадьорить після тренування!" },
      { icon: "🍉", name: "Кавуновий сік", sub: "+20 до пиття", boost: 20, react: "Літня свіжість у кожному ковтку!" }
    ],
    outfits: [
      { icon: "🌊", name: "Базовий образ феї", sub: "Лаймово-бірюзовий сет і крила", aura: "rgba(45,212,191,0.16)" },
      { icon: "🐚", name: "Піжама з мушлями", sub: "Легкий морський домашній образ", aura: "rgba(56,189,248,0.16)" },
      { icon: "💃", name: "Курортна сукня", sub: "Хвиля морфіксу та аквамарину", aura: "rgba(244,114,182,0.18)" }
    ],
    soaps: [
      { icon: "🐚", name: "Мило-мушля", sub: "Морський бриз", color: "rgba(45,212,191,0.72)" },
      { icon: "🫧", name: "Желе «Морфікс»", sub: "Рожева густа піна", color: "rgba(244,114,182,0.72)" },
      { icon: "🦪", name: "Кокосова перлина", sub: "Ніжна бомбочка", color: "rgba(224,242,254,0.8)" }
    ],
    scenario: [
      "Привітатися з Лейлою біля вікна з видом на океан",
      "Нагодувати Лейлу після тренування",
      "Освіжити тропічним напоєм",
      "Приміряти новий образ у гардеробі",
      "Наповнити ванну піною з морським милом",
      "Дати Лейлі відпочити під шум хвиль"
    ]
  }
];

const ROOM_LABELS = {
  living: "🏠 Вітальня",
  food: "🍰 Кухня • Їжа",
  drink: "🥤 Кухня • Пиття",
  wardrobe: "👗 Гардероб",
  bath: "🛁 Ванна та мило",
  sleep: "🌙 Спальня"
};

const state = {
  fairyId: null,
  room: "living",
  perFairy: {}
};

function getFairyState(id) {
  if (!state.perFairy[id]) {
    state.perFairy[id] = {
      hunger: 65,
      thirst: 70,
      clean: 60,
      energy: 75,
      mood: 65,
      outfitIdx: 0,
      soapIdx: 0,
      soaped: false,
      sleeping: false,
      steps: [true, false, false, false, false, false]
    };
  }
  return state.perFairy[id];
}

const selectScreen = document.getElementById("selectScreen");
const gameScreen = document.getElementById("gameScreen");
const fairyGrid = document.getElementById("fairyGrid");
const btnBackSelect = document.getElementById("btnBackSelect");
const btnSparkle = document.getElementById("btnSparkle");
const sceneViewport = document.getElementById("sceneViewport");
const sceneImg = document.getElementById("sceneImg");
const fairySprite = document.getElementById("fairySprite");
const sceneOverlayTint = document.getElementById("sceneOverlayTint");
const roomBadge = document.getElementById("roomBadge");
const outfitBadge = document.getElementById("outfitBadge");
const speechBubble = document.getElementById("speechBubble");
const fxLayer = document.getElementById("fxLayer");
const actionTray = document.getElementById("actionTray");
const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioProgress = document.getElementById("scenarioProgress");
const scenarioList = document.getElementById("scenarioList");
const quickSwitcher = document.getElementById("quickSwitcher");

function clamp(v) {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function getCurrentFairy() {
  return FAIRIES.find(f => f.id === state.fairyId);
}

function applyTheme(fairy) {
  document.documentElement.style.setProperty("--accent", fairy.accent);
  document.documentElement.style.setProperty("--accent-2", fairy.accent2);
  document.documentElement.style.setProperty("--accent-glow", fairy.glow);
}

function renderSelection() {
  fairyGrid.innerHTML = FAIRIES.map(f => `
    <button class="fairy-card" data-select="${f.id}" type="button">
      <div class="fairy-card-img-wrap">
        <img src="${f.images.living}" alt="${f.name} — ${f.power}">
        <span class="fairy-chip">${f.sparkle} ${f.power}</span>
      </div>
      <div class="fairy-card-body">
        <div>
          <h3>${f.name}</h3>
          <span>Фея • 6 сцен догляду</span>
        </div>
        <span class="play-pill">Обрати →</span>
      </div>
    </button>
  `).join("");

  fairyGrid.querySelectorAll("[data-select]").forEach(btn => {
    btn.addEventListener("click", () => openFairy(btn.dataset.select));
  });
}

function openFairy(id) {
  state.fairyId = id;
  state.room = "living";
  const fairy = getCurrentFairy();
  applyTheme(fairy);
  selectScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  btnBackSelect.classList.remove("hidden");
  btnSparkle.classList.remove("hidden");
  renderGame(fairy.greeting);
  spawnParticles(fairy.sparkle, 8);
}

function animateBarWidth(el, targetPct) {
  const fromPct = parseFloat(el.style.width) || 0;
  if (Math.abs(targetPct - fromPct) < 0.1) {
    el.style.width = targetPct + "%";
    return;
  }
  animateValue(320, (t) => {
    const ease = 1 - Math.pow(1 - t, 3);
    el.style.width = (fromPct + (targetPct - fromPct) * ease).toFixed(1) + "%";
  });
}

function updateStatsUI(fs) {
  document.getElementById("valMood").textContent = fs.mood + "%";
  animateBarWidth(document.getElementById("barMood"), fs.mood);
  document.getElementById("valHunger").textContent = fs.hunger + "%";
  animateBarWidth(document.getElementById("barHunger"), fs.hunger);
  document.getElementById("valThirst").textContent = fs.thirst + "%";
  animateBarWidth(document.getElementById("barThirst"), fs.thirst);
  document.getElementById("valClean").textContent = fs.clean + "%";
  animateBarWidth(document.getElementById("barClean"), fs.clean);
  document.getElementById("valEnergy").textContent = fs.energy + "%";
  animateBarWidth(document.getElementById("barEnergy"), fs.energy);
}

function renderScenario(fairy, fs) {
  scenarioTitle.textContent = "Сценарій: " + fairy.name;
  const doneCount = fs.steps.filter(Boolean).length;
  scenarioProgress.textContent = doneCount + " / " + fs.steps.length;
  scenarioList.innerHTML = fairy.scenario.map((txt, idx) => `
    <li class="scenario-step ${fs.steps[idx] ? "done" : ""}">
      <span class="step-check">${fs.steps[idx] ? "✓" : idx + 1}</span>
      <span>${txt}</span>
    </li>
  `).join("");

  quickSwitcher.innerHTML = FAIRIES.map(f => `
    <button class="mini-fairy-btn ${f.id === fairy.id ? "active" : ""}" data-switch="${f.id}" type="button">
      ${f.sparkle} ${f.name}
    </button>
  `).join("");

  quickSwitcher.querySelectorAll("[data-switch]").forEach(btn => {
    btn.addEventListener("click", () => openFairy(btn.dataset.switch));
  });
}

function playMagic(fs) {
  fs.mood = clamp(fs.mood + 15);
  updateStatsUI(fs);
}

function renderTray(fairy, fs) {
  if (state.room === "living") {
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>${fairy.sparkle} Вітальня: ${fairy.name}</h3>
        <span class="tray-hint">Натисни на кімнату або обери дію знизу</span>
      </div>
      <div class="item-grid">
        <button class="item-card" id="actMagic" type="button">
          <span class="item-icon">${fairy.sparkle}</span>
          <div><div class="item-title">Спалах магії</div><div class="item-sub">Підняти настрій феї</div></div>
        </button>
        <button class="item-card" id="actGoFood" type="button">
          <span class="item-icon">🍰</span>
          <div><div class="item-title">Перейти на кухню</div><div class="item-sub">4 страви на вибір</div></div>
        </button>
        <button class="item-card" id="actGoBath" type="button">
          <span class="item-icon">🛁</span>
          <div><div class="item-title">Ванна та мило</div><div class="item-sub">3 види фірмового мила</div></div>
        </button>
      </div>
    `;
    document.getElementById("actMagic").addEventListener("click", () => {
      playMagic(fs);
      spawnFlash();
      spawnParticles(fairy.sparkle, 12);
      setSpeech(fairy.name + " сяє силою «" + fairy.power + "»! " + fairy.sparkle);
    });
    document.getElementById("actGoFood").addEventListener("click", () => setRoom("food"));
    document.getElementById("actGoBath").addEventListener("click", () => setRoom("bath"));
  } else if (state.room === "food") {
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>🍰 Вибір їжі для ${fairy.name}</h3>
        <span class="tray-hint">Натисни на страву, щоб нагодувати фею</span>
      </div>
      <div class="item-grid">
        ${fairy.foods.map((item, idx) => `
          <button class="item-card" data-food="${idx}" type="button">
            <span class="item-icon">${item.icon}</span>
            <div><div class="item-title">${item.name}</div><div class="item-sub">${item.sub}</div></div>
          </button>
        `).join("")}
      </div>
    `;
    actionTray.querySelectorAll("[data-food]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = fairy.foods[Number(btn.dataset.food)];
        fs.hunger = clamp(fs.hunger + item.boost);
        fs.steps[1] = true;
        updateStatsUI(fs);
        renderScenario(fairy, fs);
        spawnParticles(item.icon, 9);
        setSpeech(item.react);
      });
    });
  } else if (state.room === "drink") {
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>🥤 Вибір пиття для ${fairy.name}</h3>
        <span class="tray-hint">Обери улюблений напій</span>
      </div>
      <div class="item-grid">
        ${fairy.drinks.map((item, idx) => `
          <button class="item-card" data-drink="${idx}" type="button">
            <span class="item-icon">${item.icon}</span>
            <div><div class="item-title">${item.name}</div><div class="item-sub">${item.sub}</div></div>
          </button>
        `).join("")}
      </div>
    `;
    actionTray.querySelectorAll("[data-drink]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = fairy.drinks[Number(btn.dataset.drink)];
        fs.thirst = clamp(fs.thirst + item.boost);
        fs.energy = clamp(fs.energy + 6);
        fs.steps[2] = true;
        updateStatsUI(fs);
        renderScenario(fairy, fs);
        spawnParticles(item.icon, 8);
        setSpeech(item.react);
      });
    });
  } else if (state.room === "wardrobe") {
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>👗 Гардероб ${fairy.name} (3 образи)</h3>
        <span class="tray-hint">Натисни на вбрання для магічного перевдягання</span>
      </div>
      <div class="item-grid">
        ${fairy.outfits.map((item, idx) => `
          <button class="item-card ${fs.outfitIdx === idx ? "selected" : ""}" data-outfit="${idx}" type="button">
            <span class="item-icon">${item.icon}</span>
            <div><div class="item-title">${item.name}</div><div class="item-sub">${item.sub}</div></div>
          </button>
        `).join("")}
      </div>
    `;
    actionTray.querySelectorAll("[data-outfit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.outfit);
        fs.outfitIdx = idx;
        fs.steps[3] = true;
        const outfit = fairy.outfits[idx];
        spawnFlash();
        spawnParticles("✨", 10);
        renderGame("Готово! Одягнено образ: «" + outfit.name + "» ✨");
      });
    });
  } else if (state.room === "bath") {
    const soap = fairy.soaps[fs.soapIdx];
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>🛁 Ванна та вибір мила</h3>
        <span class="tray-hint">1) Обери мило → 2) Намиль → 3) Змий душем</span>
      </div>
      <div class="item-grid">
        ${fairy.soaps.map((item, idx) => `
          <button class="item-card ${fs.soapIdx === idx ? "selected" : ""}" data-soap="${idx}" type="button">
            <span class="item-icon">${item.icon}</span>
            <div><div class="item-title">${item.name}</div><div class="item-sub">${item.sub}</div></div>
          </button>
        `).join("")}
      </div>
      <div class="bath-controls">
        <button id="btnLather" class="btn-pill primary" type="button">🫧 Намилити (${soap.name})</button>
        <button id="btnRinse" class="btn-pill" type="button">🚿 Змити душем</button>
      </div>
    `;
    actionTray.querySelectorAll("[data-soap]").forEach(btn => {
      btn.addEventListener("click", () => {
        fs.soapIdx = Number(btn.dataset.soap);
        renderTray(fairy, fs);
        setSpeech("Обрано мило «" + fairy.soaps[fs.soapIdx].name + "»! Тепер намиль фею 🫧");
      });
    });
    document.getElementById("btnLather").addEventListener("click", () => {
      const activeSoap = fairy.soaps[fs.soapIdx];
      fs.soaped = true;
      fs.clean = clamp(fs.clean + 18);
      updateStatsUI(fs);
      spawnBubbles(activeSoap.color, 14);
      setSpeech("Ароматна піна від «" + activeSoap.name + "»! Тепер можна змити душем 🚿");
    });
    document.getElementById("btnRinse").addEventListener("click", () => {
      fs.soaped = false;
      fs.clean = 100;
      fs.steps[4] = true;
      updateStatsUI(fs);
      renderScenario(fairy, fs);
      spawnParticles("✨", 12);
      setSpeech(fairy.name + " сяє чистотою! Чистота 100% ✨");
    });
  } else if (state.room === "sleep") {
    actionTray.innerHTML = `
      <div class="tray-header">
        <h3>🌙 Спальня ${fairy.name}</h3>
        <span class="tray-hint">Перемкни нічний режим, щоб відновити енергію</span>
      </div>
      <div class="bath-controls">
        <button id="btnToggleSleep" class="btn-pill primary" type="button">
          ${fs.sleeping ? "☀️ Прокинутися" : "🌙 Вкласти спати"}
        </button>
      </div>
    `;
    document.getElementById("btnToggleSleep").addEventListener("click", () => {
      fs.sleeping = !fs.sleeping;
      if (fs.sleeping) {
        fs.energy = 100;
        fs.steps[5] = true;
        spawnParticles("💤", 8);
        renderGame("Солодких снів, " + fairy.name + "... Енергію відновлено до 100% 🌙");
      } else {
        spawnParticles("☀️", 8);
        renderGame("Доброго ранку! " + fairy.name + " сповнена сил! ✨");
      }
    });
  }
}

function setRoom(room) {
  state.room = room;
  const fairy = getCurrentFairy();
  const fs = getFairyState(fairy.id);
  if (room !== "sleep") fs.sleeping = false;
  renderGame();
}

function setSpeech(text) {
  speechBubble.textContent = text;
}

function renderGame(customSpeech) {
  const fairy = getCurrentFairy();
  const fs = getFairyState(fairy.id);
  const outfit = fairy.outfits[fs.outfitIdx];

  sceneImg.src = fairy.images[state.room] || fairy.images.living;
  sceneImg.alt = fairy.name + " — " + ROOM_LABELS[state.room];
  const showOverlay = (state.room === "food" || state.room === "drink" || state.room === "bath" || state.room === "sleep");
  fairySprite.src = fairy.sprite;
  fairySprite.alt = fairy.name + " — фея на локації";
  fairySprite.classList.toggle("hidden", !showOverlay);
  fairySprite.classList.toggle("in-bath", state.room === "bath");
  fairySprite.classList.toggle("in-sleep", state.room === "sleep");

  roomBadge.textContent = ROOM_LABELS[state.room];
  outfitBadge.textContent = outfit.icon + " " + outfit.name;
  sceneOverlayTint.style.background = fs.sleeping
    ? "radial-gradient(circle at top, rgba(30,27,75,0.45), rgba(15,23,42,0.55))"
    : outfit.aura;
  sceneViewport.classList.toggle("sleeping", fs.sleeping);

  document.querySelectorAll(".room-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.room === state.room);
  });

  updateStatsUI(fs);
  renderTray(fairy, fs);
  renderScenario(fairy, fs);
  if (customSpeech) setSpeech(customSpeech);
}

// Уся анімація та таймінги керуються через JavaScript (без CSS-анімацій)
function animateValue(durationMs, onFrame, onDone) {
  const start = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - start) / durationMs);
    onFrame(progress);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else if (onDone) {
      onDone();
    }
  }
  requestAnimationFrame(tick);
}

function spawnParticles(symbol, count) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx-particle";
    el.textContent = symbol;
    el.style.left = (15 + Math.random() * 70) + "%";
    el.style.top = (35 + Math.random() * 45) + "%";
    el.style.opacity = "0";
    fxLayer.appendChild(el);
    const delay = Math.random() * 250;
    setTimeout(() => {
      animateValue(1200, (t) => {
        const ease = 1 - Math.pow(1 - t, 3);
        const opacity = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
        const y = 10 - 105 * ease;
        const scale = 0.7 + 0.4 * Math.sin(t * Math.PI);
        el.style.opacity = String(Math.max(0, opacity));
        el.style.transform = `translateY(${y}px) scale(${scale})`;
      }, () => el.remove());
    }, delay);
  }
}

function spawnBubbles(color, count) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx-bubble";
    const size = 18 + Math.random() * 34;
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.background = color;
    el.style.left = (15 + Math.random() * 70) + "%";
    el.style.top = (30 + Math.random() * 50) + "%";
    el.style.opacity = "0";
    fxLayer.appendChild(el);
    const delay = Math.random() * 300;
    setTimeout(() => {
      animateValue(1550, (t) => {
        const ease = 1 - Math.pow(1 - t, 2);
        const opacity = t < 0.25 ? (t / 0.25) * 0.95 : (1 - (t - 0.25) / 0.75) * 0.95;
        const y = -90 * ease;
        const scale = 0.45 + 0.8 * ease;
        el.style.opacity = String(Math.max(0, opacity));
        el.style.transform = `translateY(${y}px) scale(${scale})`;
      }, () => el.remove());
    }, delay);
  }
}

function spawnFlash() {
  const el = document.createElement("div");
  el.className = "fx-flash";
  el.style.opacity = "0";
  fxLayer.appendChild(el);
  animateValue(650, (t) => {
    const opacity = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
    el.style.opacity = String(Math.max(0, opacity));
  }, () => el.remove());
}

// Плавне ширяння феї на локації через requestAnimationFrame (JS)
let floatFrameId = null;
function startFairyFloatLoop() {
  if (floatFrameId) cancelAnimationFrame(floatFrameId);
  function loop(now) {
    if (!fairySprite.classList.contains("hidden")) {
      const offsetY = Math.sin(now / 520) * -6;
      fairySprite.style.transform = `translateX(-50%) translateY(${offsetY.toFixed(2)}px)`;
    }
    floatFrameId = requestAnimationFrame(loop);
  }
  floatFrameId = requestAnimationFrame(loop);
}
startFairyFloatLoop();

document.querySelectorAll(".room-btn").forEach(btn => {
  btn.addEventListener("click", () => setRoom(btn.dataset.room));
});

btnBackSelect.addEventListener("click", () => {
  gameScreen.classList.add("hidden");
  selectScreen.classList.remove("hidden");
  btnBackSelect.classList.add("hidden");
  btnSparkle.classList.add("hidden");
});

btnSparkle.addEventListener("click", () => {
  const fairy = getCurrentFairy();
  if (!fairy) return;
  playMagic(getFairyState(fairy.id));
  spawnFlash();
  spawnParticles(fairy.sparkle, 12);
  setSpeech(fairy.name + ": «Силу " + fairy.power + " активовано!» " + fairy.sparkle);
});

sceneViewport.addEventListener("click", () => {
  const fairy = getCurrentFairy();
  if (!fairy) return;
  const fs = getFairyState(fairy.id);
  if (state.room === "bath") {
    spawnBubbles(fairy.soaps[fs.soapIdx].color, 10);
  } else {
    spawnParticles(fairy.sparkle, 7);
  }
});

renderSelection();

setInterval(() => {
  if (document.hidden || gameScreen.classList.contains("hidden")) return;
  const fs = getFairyState(state.fairyId);
  if (fs.sleeping && state.room === "sleep") return;
  fs.hunger = clamp(fs.hunger - 1);
  fs.energy = clamp(fs.energy - 1);
  fs.mood = clamp(fs.mood - 1);
  updateStatsUI(fs);
}, 10000);
