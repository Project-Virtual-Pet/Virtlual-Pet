/* =========================================================
   My Virtual Pet — логіка світу My Little Pony.
   Вибір персонажа, кімнати/дії, п'ять шкал, різне насичення їжі,
   завдання догляду та збереження стану в localStorage.
   ========================================================= */
(function () {
  'use strict';

  var PONIES = {
    twilight:   { name: 'Твайлайт Спаркл', house: 'Бібліотека' },
    rainbow:    { name: 'Рейнбоу Деш', house: 'Хмарний будинок' },
    pinkie:     { name: 'Пінкі Пай', house: 'Цукерковий дім' },
    rarity:     { name: 'Реріті', house: 'Бутік «Карусель»' },
    fluttershy: { name: 'Флаттершай', house: 'Котедж у лісі' },
    applejack:  { name: 'Еплджек', house: 'Ферма Світ Епл Акрс' }
  };
  var ORDER = ['twilight', 'rainbow', 'pinkie', 'rarity', 'fluttershy', 'applejack'];
  var TABS = ['living', 'food', 'drink', 'care', 'sleep'];
  var TAB_LABELS = {
    living: 'Вітальня', food: 'Їжа', drink: 'Пиття', care: 'Догляд', sleep: 'Спальня'
  };
  var TAB_ROOMS = { living: 'living', food: 'kitchen', drink: 'kitchen', care: 'living', sleep: 'bedroom' };
  var STATS = ['food', 'water', 'clean', 'energy', 'mood'];
  var LOW = 30;
  var TICK_MS = 3000;
  var LOAD_MS = 3000;
  var SAVE_KEY = 'myVirtualPet.v1';

  var DECAY = {
    twilight:   { food: 1.0, water: 1.0, clean: 0.8, energy: 1.2 },
    rainbow:    { food: 1.4, water: 1.3, clean: 0.8, energy: 1.6 },
    pinkie:     { food: 1.6, water: 1.2, clean: 1.0, energy: 1.1 },
    rarity:     { food: 0.9, water: 1.0, clean: 1.6, energy: 1.0 },
    fluttershy: { food: 0.8, water: 0.9, clean: 0.9, energy: 1.0 },
    applejack:  { food: 1.3, water: 1.5, clean: 1.2, energy: 1.3 }
  };

  var HELLO = {
    twilight:   ['Привіт! Давай почитаємо?', 'Дружба — це магія!'],
    rainbow:    ['Ну що, хто швидший?', 'Я — найкрутіша! Ну… майже.'],
    pinkie:     ['Влаштуємо вечірку?!', 'Ура, ти прийшов!'],
    rarity:     ['Дорогенький, ти сяєш!', 'Усе має бути ідеальним.'],
    fluttershy: ['О… привіт… тихенько.', 'Дякую, що ти поруч.'],
    applejack:  ['Здоровенькі були!', 'Робота сама себе не зробить!']
  };
  var NEED = {
    mood: 'Пограймо разом! 😊', food: 'Я голодна… Нагодуй мене 🍎',
    water: 'Хочу пити… 💧', clean: 'Мені б помитися 🛁', energy: 'Я так втомилась… 💤'
  };

  function $(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  var els = {
    house: $('house'), scene: $('ponyScene'), pony: $('pony'), bubble: $('bubble'),
    roomname: $('roomname'), cards: $('cards'), prev: $('prev'), next: $('next'),
    loadfill: $('loadfill'), actionTray: $('ponyActionTray'), taskList: $('ponyTaskList'),
    progress: $('ponyProgress'), panelTitle: $('ponyPanelTitle'), switcher: $('ponySwitcher')
  };

  var game = { pony: 'twilight', tab: 'living', pets: {} };

  function freshPet() { return { food: 80, water: 60, clean: 45, energy: 40, mood: 65 }; }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data && PONIES[data.pony]) game.pony = data.pony;
      if (data && data.pets) game.pets = data.pets;
    } catch (e) { /* Гра працює і без localStorage. */ }
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ pony: game.pony, pets: game.pets })); }
    catch (e) { /* Збереження може бути недоступне у приватному режимі. */ }
  }
  function pet(id) {
    id = id || game.pony;
    var p = game.pets[id];
    if (!p || typeof p !== 'object') p = game.pets[id] = freshPet();
    var defaults = freshPet();
    STATS.forEach(function (key) { if (typeof p[key] !== 'number') p[key] = defaults[key]; });
    return p;
  }

  function currentScreen() { return (location.hash || '#start').slice(1); }
  function go(name) { location.hash = '#' + name; }
  function cardList() { return all('.card', els.cards); }

  function selectPony(id, silent) {
    if (!PONIES[id]) return;
    game.pony = id;
    cardList().forEach(function (card) {
      card.classList.toggle('selected', card.getAttribute('data-pony') === id);
    });
    if (!silent) save();
  }
  function shiftPony(dir) {
    var i = ORDER.indexOf(game.pony);
    selectPony(ORDER[(i + dir + ORDER.length) % ORDER.length]);
  }

  cardList().forEach(function (card) {
    card.addEventListener('click', function () { selectPony(card.getAttribute('data-pony')); });
    card.addEventListener('dblclick', function () { selectPony(card.getAttribute('data-pony')); go('loading'); });
  });
  els.prev.addEventListener('click', function () { shiftPony(-1); });
  els.next.addEventListener('click', function () { shiftPony(1); });

  document.addEventListener('keydown', function (e) {
    var screen = currentScreen();
    if (screen === 'select') {
      if (e.key === 'ArrowLeft') shiftPony(-1);
      else if (e.key === 'ArrowRight') shiftPony(1);
      else if (e.key === 'Enter') go('loading');
    } else if (screen === 'house') {
      if (e.key === 'ArrowLeft') shiftTab(-1);
      else if (e.key === 'ArrowRight') shiftTab(1);
    } else if (screen === 'start' && e.key === 'Enter') go('universe');
  });

  var loadingFrame = 0;
  function startLoading() {
    cancelAnimationFrame(loadingFrame);
    var started = performance.now();
    function update(now) {
      if (currentScreen() !== 'loading') return;
      var progress = Math.min(100, Math.floor((now - started) / LOAD_MS * 100));
      els.loadfill.style.width = progress + '%';
      $('loadPercent').textContent = progress + '%';
      if (progress < 100) loadingFrame = requestAnimationFrame(update);
      else loadingFrame = requestAnimationFrame(function () {
        if (currentScreen() === 'loading') go('house');
      });
    }
    update(started);
  }

  function renderStats() {
    var p = pet();
    STATS.forEach(function (key) {
      var value = Math.round(p[key]);
      var label = $('value-' + key);
      var bar = $('bar-' + key);
      var item = document.querySelector('.pony-stat-item[data-stat="' + key + '"]');
      if (label) label.textContent = value + '%';
      if (bar) bar.style.width = value + '%';
      if (item) {
        item.classList.toggle('low', value < LOW);
        item.setAttribute('aria-label', (item.querySelector('.pony-stat-label').textContent) + ': ' + value + '%');
      }
    });
  }

  function renderTasks() {
    var p = pet();
    var tasks = [
      { key: 'food', text: 'Нагодувати поні', done: p.food >= 80, icon: '🍎' },
      { key: 'water', text: 'Дати свіжу воду', done: p.water >= 80, icon: '🥤' },
      { key: 'mood', text: 'Підняти настрій грою', done: p.mood >= 80, icon: '😊' },
      { key: 'clean', text: 'Подбати про чистоту', done: p.clean >= 80, icon: '🧼' },
      { key: 'energy', text: 'Допомогти відпочити', done: p.energy >= 80, icon: '🌙' }
    ];
    var doneCount = tasks.filter(function (task) { return task.done; }).length;
    els.panelTitle.textContent = 'Догляд: ' + PONIES[game.pony].name;
    els.progress.textContent = doneCount + ' / ' + tasks.length;
    els.taskList.innerHTML = tasks.map(function (task, index) {
      return '<li class="pony-task ' + (task.done ? 'done' : '') + '">' +
        '<span class="pony-task-check">' + (task.done ? '✓' : (index + 1)) + '</span>' +
        '<span class="pony-task-text">' + task.icon + ' ' + task.text + '</span></li>';
    }).join('');
  }

  function renderSwitcher() {
    els.switcher.innerHTML = ORDER.map(function (id) {
      var shortNames = {
        twilight: 'Твайлайт', rainbow: 'Рейнбоу', pinkie: 'Пінкі',
        rarity: 'Реріті', fluttershy: 'Флаттершай', applejack: 'Еплджек'
      };
      return '<button class="pony-mini-btn ' + (game.pony === id ? 'active' : '') + '" type="button" data-pony-switch="' + id + '">' + shortNames[id] + '</button>';
    }).join('');
    all('[data-pony-switch]', els.switcher).forEach(function (button) {
      button.addEventListener('click', function () {
        var id = button.getAttribute('data-pony-switch');
        if (id === game.pony) return;
        selectPony(id);
        go('loading');
      });
    });
  }

  function actionCard(icon, title, subtitle, action, extraClass) {
    return '<button class="pony-action-card ' + (extraClass || '') + '" type="button" data-action="' + action + '">' +
      '<span class="pony-action-icon">' + icon + '</span><span class="pony-action-copy"><strong>' + title + '</strong><small>' + subtitle + '</small></span></button>';
  }

  function renderActions() {
    var name = PONIES[game.pony].name;
    var content = '';
    if (game.tab === 'living') {
      content = '<div class="pony-tray-header"><h3>🏠 Вітальня: ' + name + '</h3><span>Обери, чим зайнятися разом</span></div><div class="pony-action-grid">' +
        actionCard('😊', 'Погратися разом', 'Підняти настрій на 15%', 'play') +
        actionCard('🍎', 'Перейти на кухню', 'Обрати улюблену їжу', 'open-food') +
        actionCard('🌙', 'Час відпочити', 'Перейти до спальні', 'open-sleep') + '</div>';
    } else if (game.tab === 'food') {
      content = '<div class="pony-tray-header"><h3>🍎 Їжа для ' + name + '</h3><span>Кожен продукт має власне насичення</span></div><div class="pony-action-grid">' +
        actionCard('🍎', 'Яблуко', '+10 до ситості', 'food-apple') +
        actionCard('🥕', 'Морква', '+15 до ситості', 'food-carrot') +
        actionCard('🥧', 'Пиріг', '+30 до ситості', 'food-pie') + '</div>';
    } else if (game.tab === 'drink') {
      content = '<div class="pony-tray-header"><h3>🥤 Напої для ' + name + '</h3><span>Обери, чим освіжити поні</span></div><div class="pony-action-grid">' +
        actionCard('💧', 'Свіжа вода', '+15 до води', 'water') +
        actionCard('🧃', 'Фруктовий сік', '+20 до води', 'juice') + '</div>';
    } else if (game.tab === 'care') {
      content = '<div class="pony-tray-header"><h3>🧼 Догляд за ' + name + '</h3><span>Допоможи поні залишатися чистою</span></div><div class="pony-action-grid">' +
        actionCard('🛁', 'Помити поні', '+20 до чистоти', 'wash') +
        actionCard('🪮', 'Розчесати гриву', '+10 до чистоти', 'brush') + '</div>';
    } else if (game.tab === 'sleep') {
      content = '<div class="pony-tray-header"><h3>🌙 Спальня: ' + name + '</h3><span>Час відновити сили</span></div><div class="pony-action-grid">' +
        actionCard('💤', 'Трохи подрімати', '+20 до сну', 'nap') +
        actionCard('🌙', 'Повноцінний відпочинок', 'Відновити сон до 100%', 'full-sleep') + '</div>';
    }
    els.actionTray.innerHTML = content;
    all('[data-action]', els.actionTray).forEach(function (button) {
      button.addEventListener('click', function () { performAction(button.getAttribute('data-action')); });
    });
  }

  function renderHouse() {
    var id = game.pony;
    var info = PONIES[id];
    var room = TAB_ROOMS[game.tab] || 'living';
    els.house.dataset.pony = id;
    els.scene.setAttribute('data-pony', id);
    els.scene.setAttribute('data-room', room);
    els.pony.src = 'images/ponies/' + id + '.png';
    els.pony.alt = info.name;
    els.scene.style.backgroundImage = 'url("images/houses/' + id + '/' + room + '.png")';
    $('ponyArtName').textContent = info.name;
    els.roomname.textContent = info.house + ' · ' + TAB_LABELS[game.tab];
    all('.pony-room-btn').forEach(function (button) {
      button.classList.toggle('active', button.getAttribute('data-tab') === game.tab);
    });
    renderStats();
    renderActions();
    renderTasks();
    renderSwitcher();
  }

  function setTab(tab) {
    if (TABS.indexOf(tab) < 0) return;
    game.tab = tab;
    renderHouse();
  }
  function shiftTab(dir) {
    var index = TABS.indexOf(game.tab);
    setTab(TABS[(index + dir + TABS.length) % TABS.length]);
  }

  function changeStat(key, amount, message) {
    var p = pet();
    if (p[key] >= 100) {
      say('Мені вже вистачить, дякую! 😊');
      return;
    }
    p[key] = clamp(p[key] + amount);
    renderStats();
    renderTasks();
    save();
    say(message);
    hop();
  }

  function performAction(action) {
    var food = {
      'food-apple': { amount: 10, message: 'Хрум-хрум! Яблучко дуже смачне! 🍎' },
      'food-carrot': { amount: 15, message: 'М-м-м, люблю моркву! 🥕' },
      'food-pie': { amount: 30, message: 'Який смачний пиріг! Дякую! 🥧' }
    };
    if (food[action]) { changeStat('food', food[action].amount, food[action].message); return; }
    var actions = {
      play: function () { changeStat('mood', 15, 'Як весело разом! 😊'); },
      water: function () { changeStat('water', 15, 'Ох, як освіжає! 💧'); },
      juice: function () { changeStat('water', 20, 'Смачний фруктовий сік! 🧃'); },
      wash: function () { changeStat('clean', 20, 'Тепер я чистенька! ✨'); },
      brush: function () { changeStat('clean', 10, 'Моя грива тепер гарна! 🪮'); },
      nap: function () { changeStat('energy', 20, 'Короткий відпочинок додав сил! 💤'); },
      'full-sleep': function () {
        var p = pet();
        p.energy = 100;
        renderStats(); renderTasks(); save();
        say('Солодких снів! Я повністю відпочила! 🌙'); hop();
      },
      'open-food': function () { setTab('food'); },
      'open-sleep': function () { setTab('sleep'); }
    };
    if (actions[action]) actions[action]();
  }

  all('.pony-room-btn').forEach(function (button) {
    button.addEventListener('click', function () { setTab(button.getAttribute('data-tab')); });
  });
  all('.pony-stat-item').forEach(function (button) {
    button.addEventListener('click', function () {
      var tabs = { food: 'food', water: 'drink', clean: 'care', energy: 'sleep', mood: 'living' };
      setTab(tabs[button.getAttribute('data-stat')]);
    });
  });

  var bubbleTimer = null;
  function say(text, ms) {
    els.bubble.textContent = text;
    els.bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { els.bubble.classList.remove('show'); }, ms || 3000);
  }
  function hop() {
    if (!els.pony.animate) return;
    els.pony.animate([
      { transform: 'translateY(0) scale(1,1)' },
      { transform: 'translateY(-6%) scale(.96,1.05)', offset: 0.4 },
      { transform: 'translateY(0) scale(1.05,.95)', offset: 0.7 },
      { transform: 'translateY(0) scale(1,1)' }
    ], { duration: 550, easing: 'ease-in-out' });
  }
  els.pony.addEventListener('click', function () { say(rand(HELLO[game.pony])); hop(); });
  els.scene.addEventListener('click', function (event) {
    if (event.target === els.pony) return;
    say(rand(HELLO[game.pony]));
  });

  function onScreen() {
    var screen = currentScreen();
    if (screen !== 'loading') cancelAnimationFrame(loadingFrame);
    if (screen === 'select') selectPony(game.pony, true);
    else if (screen === 'loading') startLoading();
    else if (screen === 'house') {
      renderHouse();
      setTimeout(function () {
        if (currentScreen() === 'house') say(rand(HELLO[game.pony]), 3200);
      }, 500);
    }
  }
  window.addEventListener('hashchange', onScreen);

  load();
  selectPony(game.pony, true);
  renderHouse();
  onScreen();

  // Показники поступово знижуються, доки відкрита гра.
  setInterval(function () {
    if (currentScreen() !== 'house' || document.hidden) return;
    var p = pet();
    var decay = DECAY[game.pony];
    STATS.forEach(function (key) {
      var amount = key === 'mood' ? 1 : decay[key];
      p[key] = clamp(p[key] - amount);
    });
    renderStats();
    renderTasks();
    save();
  }, TICK_MS);

  // Поні час від часу підказує, чого їй бракує.
  setInterval(function () {
    if (currentScreen() !== 'house' || document.hidden) return;
    var p = pet();
    var lowest = null;
    STATS.forEach(function (key) {
      if (p[key] < LOW && (lowest === null || p[key] < p[lowest])) lowest = key;
    });
    if (lowest) say(NEED[lowest]);
  }, 12000);
})();
