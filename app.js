(() => {
  "use strict";

  const activities = [
    { id: "shop", title: "Ауыл дүкені", icon: "🛒", color: "peach", group: "money", detail: "Себет жинап, кассир болып сатып алушыға қайтарым бер.", xp: 30, point: [16, 30] },
    { id: "money", title: "Ақша санау", icon: "🪙", color: "gold", group: "money", detail: "Тиындарды санап, төлемге дәл келетін әмиянды тап.", xp: 25, point: [38, 30] },
    { id: "discount", title: "Жеңілдік детективі", icon: "🏷️", color: "lilac", group: "money", detail: "Екі дүкеннің ұсынысын салыстырып, тиімді бағаны тап.", xp: 30, point: [61, 30] },
    { id: "budget", title: "Отбасы бюджеті", icon: "🏡", color: "mint", group: "plan", detail: "Шығынды жоспарлап, күтпеген жағдайға қор қалдыр.", xp: 35, point: [85, 30] },
    { id: "savings", title: "Арман банкі", icon: "🐷", color: "pink", group: "plan", detail: "Төрт апта бойы шешім қабылдап, арманыңа ақша жина.", xp: 35, point: [13, 58] },
    { id: "decisions", title: "Саналы шешім", icon: "🧩", color: "sky", group: "plan", detail: "Жағдай жазылған карталарды қажеттілік, қалау немесе жинақ санатына бөл.", xp: 30, point: [38, 56] },
    { id: "travel", title: "Саяхат", icon: "🚌", color: "sky", group: "plan", detail: "Бағыт таңдап, жолда жаңа жағдай болса, шығынды қайта жоспарла.", xp: 30, point: [62, 58] },
    { id: "exchange", title: "Теңге айырбасы", icon: "🔄", color: "mint", group: "money", detail: "Теңге құрастырып, дәл тиындармен құлып аш.", xp: 25, point: [86, 58] },
    { id: "safety", title: "Қауіпсіздік", icon: "🛡️", color: "lilac", group: "game", detail: "Күмәнді хабарға қалай жауап беру керегін оқиға ішінде шеш.", xp: 30, point: [12, 89] },
    { id: "workshop", title: "Кәсіп шеберханасы", icon: "🧺", color: "peach", group: "money", detail: "Жәрмеңкеде баға қойып, ең көп пайда әкелетін нұсқаны тап.", xp: 35, point: [36, 89] },
    { id: "tournament", title: "Топтық турнир", icon: "🏆", color: "gold", group: "game", detail: "Командамен ұпай жинап, түбіртек эстафетасында қайтарымды тап.", xp: 40, point: [62, 89] },
    { id: "diagnostic", title: "Бастапқы сынақ", icon: "🎯", color: "pink", group: "game", detail: "Біліміңді тексеріп, есептерді тиындардың көмегімен шығар.", xp: 20, point: [87, 89] },
  ];
  const groups = { all: "Барлық тапсырма", money: "Ақша және есеп", plan: "Жоспарлау", game: "Сынақ пен ойын" };
  const activityById = new Map(activities.map(activity => [activity.id, activity]));
  const numberFormat = new Intl.NumberFormat("kk-KZ");
  const formatNumber = value => numberFormat.formatToParts(value)
    .map(part => part.type === "group" ? "\u00a0" : part.value).join("");
  const money = value => `${formatNumber(value)} ₸`;
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const storageKey = "tenge-auyly:1";
  const main = document.querySelector("#main");
  const view = document.querySelector("#view");
  const toast = document.querySelector("#toast");
  let timer;
  let activeGroup = "all";
  let state = { completed: [], data: {} };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.data && typeof saved.data === "object" && !Array.isArray(saved.data)) state.data = saved.data;
    if (Array.isArray(saved?.completed)) state.completed = [...new Set(saved.completed.filter(id => activityById.has(id)))];
  } catch {
    // The activities still work in browsers that block local storage.
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Keep results available in memory for the current visit.
    }
  }

  function totals() {
    const xp = state.completed.reduce((sum, id) => sum + activityById.get(id).xp, 0);
    return { xp, coins: xp * 5, done: state.completed.length };
  }

  function updateHeader() {
    const stats = totals();
    document.querySelector("#xp").textContent = formatNumber(stats.xp);
    document.querySelector("#coins").textContent = formatNumber(stats.coins);
  }

  function announce(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("visible"), 4300);
  }

  function clearProgress() {
    state = { completed: [], data: {} };
    clearTimeout(timer);
    toast.textContent = "";
    toast.classList.remove("visible");
    updateHeader();
  }

  function restart() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Progress is only available in memory when storage is blocked.
    }
    clearProgress();
    navigate(true);
    announce("Нәтиже нөлденді. Тапсырмаларды қайта бастай аласың.");
  }

  function isDone(id) {
    return state.completed.includes(id);
  }

  function complete(activity) {
    if (isDone(activity.id)) return false;
    state.completed.push(activity.id);
    save();
    updateHeader();
    const status = view.querySelector(".mission-status");
    if (status) {
      status.textContent = "✓ Орындалды";
      status.classList.add("is-complete");
    }
    showNextStop(activity);
    announce(`Тапсырма орындалды! +${activity.xp} XP · +${money(activity.xp * 5)}`);
    return true;
  }

  function card(activity) {
    return `<a href="#${activity.id}" class="mission-card" data-color="${activity.color}">
      <span class="mission-icon" aria-hidden="true">${activity.icon}</span>
      <span class="mission-name">${activity.title}</span>
      <span class="mission-detail">${activity.detail}</span>
      <span class="mission-foot"><span class="mission-xp">✦ ${activity.xp} XP</span>${isDone(activity.id) ? '<span class="done-mark">✓ Орындалды</span>' : "<span>Тапсырманы ашу</span>"}</span>
    </a>`;
  }

  function mapArtwork() {
    return `<div class="village-art" role="group" aria-label="Ауылдың 12 интерактивті нүктесі">
      <img src="./assets/village-map.webp" width="1536" height="1024" alt="Тау бөктеріндегі ауылдың картасы. Соқпақтар дүкенді, киіз үйді, мектепті және басқа тапсырма орындарын жалғайды.">
      ${activities.map((activity, index) => {
        const [x, y] = activity.point;
        const done = isDone(activity.id);
        return `<a class="map-pin${done ? " pin-done" : ""}" href="#${activity.id}" data-color="${activity.color}"
          style="--pin-x:${x}%;--pin-y:${y}%" aria-label="${index + 1}. ${activity.title}${done ? ", орындалды" : ""}">
          <span aria-hidden="true">${index + 1}</span><span class="pin-label" aria-hidden="true">${activity.title}</span>
        </a>`;
      }).join("")}
    </div>`;
  }

  function mapIndex() {
    return `<nav class="map-index" aria-label="Картадағы тапсырмалар тізімі">
      <h2>Ауылдың 12 нүктесі</h2>
      <ol>${activities.map((activity, index) => {
        const done = isDone(activity.id);
        return `<li><a href="#${activity.id}" data-color="${activity.color}"${done ? ` aria-label="${index + 1}. ${activity.title}, орындалды"` : ""}>
          <span class="map-index-number">${index + 1}</span><span>${activity.title}</span>${done ? '<span class="map-index-check" aria-hidden="true">✓</span>' : ""}
        </a></li>`;
      }).join("")}</ol>
    </nav>`;
  }

  function missionSection(title, intro, list, home = false) {
    return `<section class="missions" aria-labelledby="missions-title">
      <div class="section-head">
        <div><h2 id="missions-title">${title}</h2><p>${intro}</p></div>
        ${home ? '<a class="btn secondary view-all" href="#map">Барлық тапсырма</a>' : ""}
      </div>
      ${home ? "" : `<div class="filters" aria-label="Тапсырма санаттары">${Object.entries(groups).map(([key, label]) =>
        `<button class="filter" type="button" data-group="${key}" aria-pressed="${activeGroup === key}">${label}</button>`).join("")}</div>`}
      <div class="mission-grid" data-mission-grid>${list.map(card).join("")}</div>
    </section>`;
  }

  function home() {
    return `<section class="hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="hero-eyebrow"><span></span> 2–4-сынып · Қаржылық сауаттылық</p>
        <h1 id="home-title">Теңге ауылына<br><em>қош келдің!</em></h1>
        <p class="hero-intro">Картадағы 12 нүктенің бірін бас. Дүкенге бар, бюджет құр немесе арманыңа ақша жинап көр.</p>
        <div class="inline-actions">
          <a class="btn hero-primary" href="#map"><span aria-hidden="true">▦</span> Ауыл картасын ашу</a>
          <a class="btn hero-secondary" href="#diagnostic">Бастапқы сынақ</a>
        </div>
      </div>
      ${mapArtwork()}
    </section>
    ${missionSection("Ауыл тапсырмалары", "Қалаған тапсырмаңнан баста. Әр орындалған тапсырма үшін ұпай жинайсың.", [activityById.get("shop"), activityById.get("budget"), activityById.get("savings"), activityById.get("tournament")], true)}
    <section class="progress-strip" aria-label="Менің жетістігім">
      <span class="strip-icon" aria-hidden="true">★</span>
      <div><h2>Менің жетістігім</h2><p>${totals().done} / ${activities.length} тапсырма орындалды</p></div>
      <a class="btn secondary" href="#progress">Нәтижені көру</a>
    </section>`;
  }

  function villageMap() {
    const list = activities.filter(activity => activeGroup === "all" || activity.group === activeGroup);
    return `<section class="map-intro" aria-labelledby="map-title">
      <div class="map-heading">
        <div><a href="#home" class="breadcrumb">Басты бет</a><h1 id="map-title">Ауыл картасы</h1><p>Нөмірді немесе тізімдегі атауды басып, тапсырманы аш.</p></div>
        <button class="btn secondary" type="button" data-random-task><span aria-hidden="true">🎲</span> Кездейсоқ тапсырма</button>
      </div>
      <div class="map-board">${mapArtwork()}${mapIndex()}</div>
    </section>
    ${missionSection("Барлық тапсырма", "Саған қызық тақырыпты таңда.", list)}`;
  }

  function about() {
    return `<section class="page-heading about-heading">
      <a href="#home" class="breadcrumb">Басты бет</a>
      <h1>Сайт туралы</h1>
      <p>«Теңге ауылы» — 2–4-сынып оқушыларына арналған қазақ тіліндегі қаржылық сауаттылық сайты.</p>
    </section>
    <div class="about-layout">
      <section class="activity-card about-learn" aria-labelledby="about-learn-title">
        <h2 id="about-learn-title" class="card-title">Ауылда не үйренесің?</h2>
        <p>Картадағы 12 тапсырма арқылы ақшаны санауды, саудадағы қайтарымды есептеуді, бюджет құруды және мақсатқа ақша жинауды үйренесің.</p>
        <p>Өз бетіңше жаттыға аласың немесе сыныптастарыңмен бір құрылғыда топтық турнир ойнайсың. Ұпайың мен орындалған тапсырмаларың осы браузерде сақталады.</p>
        <a class="btn primary" href="#map">Ауыл картасын ашу</a>
      </section>
      <section class="activity-card about-authors" aria-labelledby="authors-title">
        <h2 id="authors-title" class="card-title">Жоба авторлары</h2>
        <ul class="author-list">
          <li><span class="author-initials" aria-hidden="true">ТА</span><strong>Тәңірберген Альдина</strong></li>
          <li><span class="author-initials" aria-hidden="true">ОА</span><strong>Омарова Аяулым</strong></li>
        </ul>
      </section>
    </div>`;
  }

  function progress() {
    const { xp, coins, done } = totals();
    return `<section class="page-heading">
      <a href="#home" class="breadcrumb">Басты бет</a>
      <h1>Менің нәтижем</h1><p>Орындалған тапсырмалар мен жиналған ұпай осы браузерде сақталады.</p>
    </section>
    <section class="activity-card results-summary" aria-label="Жалпы нәтиже">
      <div class="result-stats"><div><strong>${done} / ${activities.length}</strong><span>Тапсырма орындалды</span></div>
      <div><strong>${formatNumber(xp)} XP</strong><span>Жиналған ұпай</span></div>
      <div><strong>${money(coins)}</strong><span>Ойын теңгесі</span></div></div>
      <div class="progress-track" role="progressbar" aria-label="Тапсырмалардың орындалуы" aria-valuemin="0" aria-valuemax="${activities.length}" aria-valuenow="${done}">
        <span style="width:${done / activities.length * 100}%"></span>
      </div>
      <div class="result-actions">
        <button class="btn secondary small" type="button" data-restart>Қайта бастау</button>
      </div>
    </section>
    <dialog id="restart-dialog" class="activity-card restart-dialog" aria-labelledby="restart-title" aria-describedby="restart-description">
      <h2 id="restart-title" class="card-title">Ойынды қайта бастайсың ба?</h2>
      <p id="restart-description">Ұпайың, ойын теңгең және осы браузерде сақталған тапсырма деректері өшеді.</p>
      <form class="inline-actions" method="dialog">
        <button class="btn secondary small" type="submit" data-cancel-restart autofocus>Болдырмау</button>
        <button class="btn primary small" type="button" data-confirm-restart>Қайта бастау</button>
      </form>
    </dialog>
    ${missionSection("Тапсырмаларым", "Өткен тапсырманы қайта ашуға немесе жаңасын таңдауға болады.", activities, true)}`;
  }

  function showActivity(activity) {
    view.innerHTML = `<section class="page-heading activity-heading">
      <a href="#map" class="breadcrumb">Ауыл картасы</a>
      <div class="activity-heading-row" data-color="${activity.color}">
        <span class="mission-icon" aria-hidden="true">${activity.icon}</span>
        <div><h1>${activity.title}</h1><p>${activity.detail}</p></div>
        <span class="mission-status${isDone(activity.id) ? " is-complete" : ""}">${isDone(activity.id) ? "✓ Орындалды" : `✦ ${activity.xp} XP`}</span>
      </div>
    </section>
    <div id="activity"></div>
    <aside class="next-stop" data-next-stop aria-labelledby="next-stop-title" hidden></aside>`;

    const mount = window.VillageModules?.[activity.id];
    const container = view.querySelector("#activity");
    if (!mount) {
      container.innerHTML = '<p class="activity-card">Тапсырманы ашу мүмкін болмады. Бетті жаңартып көр.</p>';
      return;
    }
    mount(container, {
      money,
      escape,
      complete: () => complete(activity),
      get: (key, fallback) => state.data[activity.id]?.[key] ?? fallback,
      set: (key, value) => {
        state.data[activity.id] = { ...state.data[activity.id], [key]: value };
        save();
      },
    });
    if (isDone(activity.id)) showNextStop(activity);
  }

  function showNextStop(activity) {
    const index = activities.indexOf(activity);
    const remaining = [...activities.slice(index + 1), ...activities.slice(0, index)]
      .filter(place => !isDone(place.id));
    const next = remaining.find(place => place.group === activity.group) ?? remaining[0];
    const panel = view.querySelector("[data-next-stop]");
    panel.innerHTML = next
      ? `<div data-color="${next.color}"><span class="mission-icon" aria-hidden="true">${next.icon}</span>
        <div><p class="eyebrow">Келесі аялдама</p><h2 id="next-stop-title">${next.title}</h2></div></div>
        <a class="btn primary" href="#${next.id}">Келесі тапсырманы ашу</a>`
      : `<div data-color="gold"><span class="mission-icon" aria-hidden="true">🏆</span>
        <div><h2 id="next-stop-title">Ауылдың барлық тапсырмасын аяқтадың!</h2></div></div>
        <a class="btn primary" href="#progress">Нәтижені көру</a>`;
    panel.hidden = false;
  }

  function navigate(focus = false) {
    const pages = {
      home: { title: "Теңге ауылы · Қаржылық сауаттылық", render: home },
      map: { title: "Ауыл картасы · Теңге ауылы", render: villageMap },
      progress: { title: "Менің нәтижем · Теңге ауылы", render: progress },
      about: { title: "Сайт туралы · Теңге ауылы", render: about },
    };
    const route = window.location.hash.slice(1) || "home";
    if (route === "main") {
      main.focus();
      return;
    }
    const activity = activityById.get(route);
    const page = activity ? "map" : (Object.hasOwn(pages, route) ? route : "home");
    document.querySelectorAll(".main-nav a").forEach(link => {
      if (link.hash === `#${page}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.title = activity ? `${activity.title} · Теңге ауылы` : pages[page].title;
    if (activity) showActivity(activity);
    else view.innerHTML = pages[page].render();
    if (focus) {
      window.scrollTo(0, 0);
      const heading = view.querySelector("h1");
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  view.addEventListener("click", event => {
    if (event.target.closest(".results-summary button[data-restart]")) {
      view.querySelector("#restart-dialog").showModal();
      return;
    }
    if (event.target.closest("button[data-confirm-restart]")) {
      view.querySelector("#restart-dialog").close();
      restart();
      return;
    }
    if (event.target.closest("button[data-random-task]")) {
      const unfinished = activities.filter(activity => !isDone(activity.id));
      const choices = unfinished.length ? unfinished : activities;
      window.location.hash = choices[Math.floor(Math.random() * choices.length)].id;
      return;
    }
    const button = event.target.closest("button[data-group]");
    if (!button) return;
    activeGroup = button.dataset.group;
    view.querySelectorAll("button[data-group]").forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    view.querySelector("[data-mission-grid]").innerHTML = activities
      .filter(activity => activeGroup === "all" || activity.group === activeGroup).map(card).join("");
  });
  document.querySelector(".skip-link").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });
  window.addEventListener("hashchange", () => navigate(true));
  window.addEventListener("storage", event => {
    if (event.key !== storageKey || event.newValue !== null) return;
    clearProgress();
    navigate();
  });
  updateHeader();
  navigate();
})();
