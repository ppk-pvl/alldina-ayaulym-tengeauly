(() => {
  "use strict";

  const products = [
    { id: "pear", name: "Алмұрт", icon: "🍐", price: 150 },
    { id: "bread", name: "Бөлке нан", icon: "🍞", price: 220 },
    { id: "milk", name: "Айран", icon: "🥛", price: 360 },
    { id: "notebook", name: "Дәптер", icon: "📒", price: 170 },
    { id: "pencil", name: "Қарындаш", icon: "✏️", price: 90 },
    { id: "egg", name: "Жұмыртқа", icon: "🥚", price: 80 },
    { id: "juice", name: "Шырын", icon: "🧃", price: 270 },
    { id: "cookie", name: "Печенье", icon: "🍪", price: 320 },
    { id: "book", name: "Ертегі кітабы", icon: "📚", price: 850 },
  ];

  const shopMissions = [
    {
      id: "school",
      name: "Мектепке дайындық",
      icon: "🎒",
      limit: 600,
      items: [["notebook", 2], ["pencil", 2]],
    },
    {
      id: "picnic",
      name: "Достармен серуен",
      icon: "🧺",
      limit: 1000,
      items: [["pear", 2], ["bread", 1], ["milk", 1]],
    },
  ];

  const discounts = [
    { name: "Қаламсауыт", icon: "🖍️", price: 1200, percent: 25, parts: 4 },
    { name: "Құлаққап", icon: "🎧", price: 1600, percent: 10, parts: 10 },
    { name: "Футбол добы", icon: "⚽", price: 2500, percent: 20, parts: 10 },
  ];

  const budgetCategories = [
    { name: "Қажетті заттар", icon: "🏠", color: "#248468", example: "Тамақ пен жолақы" },
    { name: "Қалаулар", icon: "🎈", color: "#c47a22", example: "Ойын-сауық пен тәтті" },
    { name: "Жинақ", icon: "🏦", color: "#4f71c2", example: "Үлкен мақсатқа арналған ақша" },
    { name: "Қайырымдылық", icon: "💛", color: "#b05883", example: "Өзгелерге көмектесуге арналған ақша" },
  ];

  const budgetScenarios = [
    { id: "winter", name: "Қысқа дайындық", icon: "🧤", description: "Күн суытты. Үйге жылы киім мен керек заттар алу керек.", category: 0, minimum: 55 },
    { id: "dream", name: "Ортақ арман", icon: "🚲", description: "Отбасы бірге велосипед алғысы келеді. Осы айда жинақты көбейтіңдер.", category: 2, minimum: 25 },
    { id: "fair", name: "Мектеп жәрмеңкесі", icon: "💛", description: "Сынып мұқтаж отбасыларға қор жинап жатыр. Көмекке ақша бөліңдер.", category: 3, minimum: 15 },
  ];

  const goals = [
    { id: "bicycle", name: "Велосипед", icon: "🚲", price: 2800 },
    { id: "books", name: "Кітаптар", icon: "📚", price: 900 },
    { id: "art", name: "Сурет жинағы", icon: "🎨", price: 750 },
    { id: "blocks", name: "Құрастырғыш", icon: "🧩", price: 1400 },
    { id: "bag", name: "Сөмке", icon: "🎒", price: 1750 },
    { id: "ball", name: "Доп", icon: "🏀", price: 600 },
  ];

  const cashierRounds = [
    { order: "Бөлке нан, айран және алмұрт", price: 730, paid: 1000 },
    { order: "Ертегі кітабы және дәптер", price: 1020, paid: 1500 },
    { order: "Қарындаш, ертегі кітабы және нан", price: 1160, paid: 2000 },
  ];

  const offerDuels = [
    { item: "Сурет дәптері", first: 1000, percent: 20, second: 900, off: 50 },
    { item: "Жапсырмалар", first: 800, percent: 25, second: 720, off: 120 },
    { item: "Түрлі түсті қаламдар", first: 1500, percent: 10, second: 1380, off: 100 },
  ];

  const outingGroups = [
    { name: "Жол", options: [{ label: "Автобус", cost: 360 }, { label: "Шағын көлік", cost: 1200 }] },
    { name: "Ас", options: [{ label: "Үйден алған ас", cost: 450 }, { label: "Асхана", cost: 1050 }] },
    { name: "Серуен", options: [{ label: "Саябақ", cost: 350 }, { label: "Мұражай", cost: 850 }] },
  ];

  const storyWeeks = [
    { icon: "🎨", event: "Достарыңмен көрмеге бару", income: 450, cost: 170 },
    { icon: "🏀", event: "Сыныптың спорт күніне үлес қосу", income: 500, cost: 310 },
    { icon: "🌱", event: "Аулаға гүл егуге көмектесу", income: 400, cost: 230 },
    { icon: "🎭", event: "Достарыңмен қуыршақ театрына бару", income: 550, cost: 450 },
  ];

  function showFeedback(element, tone, message) {
    element.dataset.tone = tone;
    element.textContent = message;
    element.hidden = !message;
  }

  function cashierGame(panel, app) {
    const cash = [10, 20, 50, 100, 200, 500];
    const progress = app.get("cashier-game", {});
    let round = Number.isInteger(progress?.round) && cashierRounds[progress.round] ? progress.round : 0;
    let selected = Array.isArray(progress?.selected) ? progress.selected.filter((value) => cash.includes(value)) : [];
    let complete = progress?.complete === true && selected.reduce((sum, value) => sum + value, 0)
      === cashierRounds[round].paid - cashierRounds[round].price;

    panel.innerHTML = `
      <p class="muted">Қайтарымды есептеп, тиісті ақшаны кассадан таңда.</p>
      <div class="village-play-card">
        <p class="eyebrow" data-cashier-round></p>
        <h3 data-cashier-order></h3>
        <dl class="village-play-stats">
          <div><dt>Сауда құны</dt><dd data-cashier-price></dd></div>
          <div><dt>Сатып алушы берді</dt><dd data-cashier-paid></dd></div>
          <div><dt>Таңдаған ақшаң</dt><dd data-cashier-selected role="status"></dd></div>
        </dl>
        <div class="village-play-money" role="group" aria-label="Қайтарымға қосатын ақша">
          ${cash.map((value) => `<button type="button" data-cash-note="${value}" aria-label="${app.money(value)} қосу">+${app.money(value)}</button>`).join("")}
        </div>
        <p class="village-play-receipt muted" data-cashier-receipt></p>
        <div class="inline-actions">
          <button type="button" class="btn primary small" data-cashier-check>Қайтарымды беру</button>
          <button type="button" class="btn secondary small" data-cashier-undo>Соңғысын алу</button>
          <button type="button" class="btn secondary small" data-cashier-next hidden></button>
        </div>
        <p class="feedback" role="status" hidden></p>
      </div>`;

    const totalLabel = panel.querySelector("[data-cashier-selected]");
    const receipt = panel.querySelector("[data-cashier-receipt]");
    const check = panel.querySelector("[data-cashier-check]");
    const undo = panel.querySelector("[data-cashier-undo]");
    const next = panel.querySelector("[data-cashier-next]");
    const feedback = panel.querySelector(".feedback");
    const moneyButtons = Array.from(panel.querySelectorAll("[data-cash-note]"));
    const total = () => selected.reduce((sum, value) => sum + value, 0);

    function render() {
      const { order, price, paid } = cashierRounds[round];
      panel.querySelector("[data-cashier-round]").textContent = `Сатып алушы ${round + 1} / ${cashierRounds.length}`;
      panel.querySelector("[data-cashier-order]").textContent = order;
      panel.querySelector("[data-cashier-price]").textContent = app.money(price);
      panel.querySelector("[data-cashier-paid]").textContent = app.money(paid);
      totalLabel.textContent = app.money(total());
      const items = cash.map((value) => [value, selected.filter((note) => note === value).length]);
      receipt.textContent = selected.length
        ? items.filter(([, count]) => count).map(([value, count]) => `${app.money(value)} × ${count}`).join(" · ")
        : "Қайтарымға әлі ақша таңдамадың.";
      undo.disabled = !selected.length;
      for (const button of moneyButtons) button.disabled = complete;
      check.hidden = complete;
      undo.hidden = complete;
      next.hidden = !complete;
      next.textContent = round === cashierRounds.length - 1 ? "Қайта ойнау" : "Келесі сатып алушы";
      showFeedback(feedback, complete ? "success" : "", complete
        ? `Дәл бердің! ${app.money(paid)} − ${app.money(price)} = ${app.money(total())}.`
        : "");
    }

    function save() {
      app.set("cashier-game", { round, selected, complete });
    }

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button === next) {
        round = (round + 1) % cashierRounds.length;
        selected = [];
        complete = false;
        save();
        render();
        moneyButtons[0].focus();
      } else if (button === undo && selected.length && !complete) {
        selected.pop();
        save();
        render();
      } else if (button === check && !complete) {
        const { price, paid } = cashierRounds[round];
        const change = paid - price;
        if (total() === change) {
          complete = true;
          save();
          render();
          next.focus();
        } else {
          showFeedback(feedback, "error", total() < change
            ? "Қайтарымға ақша жетпейді. Тағы бір сома қосып көр."
            : "Қайтарым артық шықты. Соңғы қосқан ақшаңды алып көр.");
        }
      } else if (button.dataset.cashNote && !complete) {
        selected.push(Number(button.dataset.cashNote));
        save();
        render();
      }
    });
    render();
  }

  function offerDuel(panel, app) {
    const previous = app.get("offer-duel", {});
    let round = Number.isInteger(previous?.round) && offerDuels[previous.round] ? previous.round : 0;
    let won = previous?.won === true;
    panel.innerHTML = `
      <p class="muted">Бір зат екі дүкенде сатылады. Жеңілдіктен кейін қайсысы арзан болады?</p>
      <div class="village-play-card">
        <p class="eyebrow" data-duel-round></p>
        <h3 data-duel-item></h3>
        <div class="village-play-offers" role="group" aria-label="Қай ұсыныс тиімді?">
          <button type="button" class="option" data-duel-answer="first"><strong>Күн дүкені</strong><span data-duel-first></span></button>
          <button type="button" class="option" data-duel-answer="second"><strong>Ай дүкені</strong><span data-duel-second></span></button>
          <button type="button" class="option" data-duel-answer="equal"><strong>Бағасы тең</strong><span>Екі дүкенде де бірдей</span></button>
        </div>
        <p class="feedback" role="status" hidden></p>
        <button type="button" class="btn secondary small" data-duel-next hidden></button>
      </div>`;
    const feedback = panel.querySelector(".feedback");
    const next = panel.querySelector("[data-duel-next]");
    const answers = Array.from(panel.querySelectorAll("[data-duel-answer]"));

    function prices() {
      const { first, percent, second, off } = offerDuels[round];
      const firstFinal = first * (100 - percent) / 100;
      const secondFinal = second - off;
      const answer = firstFinal === secondFinal ? "equal" : firstFinal < secondFinal ? "first" : "second";
      return { firstFinal, secondFinal, answer };
    }

    function render() {
      const { item, first, percent, second, off } = offerDuels[round];
      panel.querySelector("[data-duel-round]").textContent = `Салыстыру ${round + 1} / ${offerDuels.length}`;
      panel.querySelector("[data-duel-item]").textContent = item;
      panel.querySelector("[data-duel-first]").textContent = `${app.money(first)} · ${percent}% жеңілдік`;
      panel.querySelector("[data-duel-second]").textContent = `${app.money(second)} · ${app.money(off)} жеңілдік`;
      const { firstFinal, secondFinal, answer } = prices();
      for (const button of answers) {
        button.disabled = won;
        button.dataset.match = won && button.dataset.duelAnswer === answer;
      }
      next.hidden = !won;
      next.textContent = round === offerDuels.length - 1 ? "Қайта салыстыру" : "Келесі зат";
      showFeedback(feedback, won ? "success" : "", won
        ? `Дұрыс! Күн дүкенінде ${app.money(firstFinal)}, Ай дүкенінде ${app.money(secondFinal)}.`
        : "");
    }

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button === next) {
        round = (round + 1) % offerDuels.length;
        won = false;
        app.set("offer-duel", { round, won });
        render();
        answers[0].focus();
      } else if (button.dataset.duelAnswer && !won) {
        if (button.dataset.duelAnswer !== prices().answer) {
          showFeedback(feedback, "error", "Әр дүкеннің жеңілдігін шегеріп, шыққан екі бағаны салыстыр.");
          return;
        }
        won = true;
        app.set("offer-duel", { round, won });
        render();
        next.focus();
      }
    });
    render();
  }

  function outingGame(panel, app) {
    const allowance = 3000;
    const reserve = 450;
    const saved = app.get("outing-game", {});
    const choices = outingGroups.map((_, index) => saved?.choices?.[index] === 0 ? 0 : 1);
    let checked = saved?.checked === true;
    panel.innerHTML = `
      <p class="muted">Отбасыға жол, ас және серуен таңда. Қолда ${app.money(allowance)} бар. Күтпеген шығынға кемінде ${app.money(reserve)} қалсын.</p>
      <div class="village-play-trip">
        ${outingGroups.map(({ name, options }, group) => `
          <fieldset>
            <legend>${name}</legend>
            ${options.map(({ label, cost }, index) => `
              <label class="village-play-radio">
                <input type="radio" name="outing-group-${group}" value="${index}" data-outing-group="${group}" ${choices[group] === index ? "checked" : ""}>
                <span>${label} <strong>${app.money(cost)}</strong></span>
              </label>
            `).join("")}
          </fieldset>
        `).join("")}
      </div>
      <dl class="village-play-stats" aria-label="Серуеннің есебі">
        <div><dt>Шығын</dt><dd data-outing-cost></dd></div>
        <div><dt data-outing-label>Қолда қалады</dt><dd data-outing-reserve></dd></div>
      </dl>
      <button type="button" class="btn primary small" data-outing-check>Серуенге шығу</button>
      <p class="feedback" role="status" hidden></p>`;

    const costLabel = panel.querySelector("[data-outing-cost]");
    const reserveLabel = panel.querySelector("[data-outing-label]");
    const reserveAmount = panel.querySelector("[data-outing-reserve]");
    const feedback = panel.querySelector(".feedback");

    function costs() {
      const cost = outingGroups.reduce((sum, group, index) => sum + group.options[choices[index]].cost, 0);
      return { cost, remaining: allowance - cost };
    }

    function render() {
      const { cost, remaining } = costs();
      costLabel.textContent = app.money(cost);
      reserveLabel.textContent = remaining < 0 ? "Бюджеттен артық" : "Қолда қалады";
      reserveAmount.textContent = app.money(Math.abs(remaining));
      reserveAmount.dataset.match = remaining >= reserve;
      if (!checked || remaining < reserve) {
        showFeedback(feedback, "", "");
        return;
      }
      const surprise = choices[2] === 0
        ? { cost: 350, message: "Саябақта жаңбыр жауды, қолшатыр алдың." }
        : { cost: 300, message: "Мұражайдан шығарда су алдың." };
      showFeedback(feedback, "success", `${surprise.message} Қордан ${app.money(surprise.cost)} жұмсап, ${app.money(remaining - surprise.cost)} сақтап қалдың.`);
    }

    panel.addEventListener("change", (event) => {
      const group = event.target.dataset.outingGroup;
      if (group === undefined) return;
      choices[Number(group)] = Number(event.target.value);
      checked = false;
      app.set("outing-game", { choices, checked });
      render();
    });
    panel.querySelector("[data-outing-check]").addEventListener("click", () => {
      const { remaining } = costs();
      if (remaining < reserve) {
        showFeedback(feedback, "error", remaining < 0
          ? "Жоспар бюджетке сыймайды. Жолдың, астың немесе серуеннің бірін ауыстыр."
          : `Күтпеген шығынға тағы ${app.money(reserve - remaining)} керек. Қай шығынды азайтуға болады?`);
        return;
      }
      checked = true;
      app.set("outing-game", { choices, checked });
      render();
    });
    render();
  }

  function savingsStory(panel, app) {
    const target = 1300;
    const previous = app.get("savings-story", []);
    const choices = Array.isArray(previous)
      ? previous.slice(0, storyWeeks.length).filter((choice) => typeof choice === "boolean")
      : [];
    panel.innerHTML = `
      <p class="muted">Төрт аптада ${app.money(target)} жинап, кемінде екі ортақ іске үлес қос.</p>
      <ol class="village-play-timeline" aria-label="Ойын апталары">
        ${storyWeeks.map((_, index) => `<li>${index + 1}-апта</li>`).join("")}
      </ol>
      <dl class="village-play-stats">
        <div><dt>Жиналғаны</dt><dd data-story-saved></dd></div>
        <div><dt>Қатысқан іс</dt><dd data-story-participation></dd></div>
      </dl>
      <div class="village-play-card">
        <h3 data-story-title tabindex="-1"></h3>
        <p data-story-income></p>
        <div class="inline-actions" data-story-choices>
          <button type="button" class="btn primary small" data-story-choice="join"></button>
          <button type="button" class="btn secondary small" data-story-choice="save">Ақшаны жинаққа қалдыру</button>
        </div>
        <p class="feedback" role="status" hidden></p>
        <div class="inline-actions">
          <button type="button" class="btn secondary small" data-story-undo>Бір апта артқа</button>
          <button type="button" class="btn secondary small" data-story-reset hidden>Қайта бастау</button>
        </div>
      </div>`;

    const title = panel.querySelector("[data-story-title]");
    const income = panel.querySelector("[data-story-income]");
    const actions = panel.querySelector("[data-story-choices]");
    const join = panel.querySelector('[data-story-choice="join"]');
    const undo = panel.querySelector("[data-story-undo]");
    const reset = panel.querySelector("[data-story-reset]");
    const feedback = panel.querySelector(".feedback");
    const timeline = Array.from(panel.querySelectorAll(".village-play-timeline li"));

    function render() {
      const week = storyWeeks[choices.length];
      const cash = choices.reduce((sum, included, index) => {
        const { income: amount, cost } = storyWeeks[index];
        return sum + amount - (included ? cost : 0);
      }, 0);
      const shared = choices.filter(Boolean).length;
      panel.querySelector("[data-story-saved]").textContent = `${app.money(cash)} / ${app.money(target)}`;
      panel.querySelector("[data-story-participation]").textContent = `${shared} / 2`;
      timeline.forEach((item, index) => {
        const processed = index < choices.length;
        item.dataset.state = processed ? "done" : index === choices.length ? "current" : "upcoming";
        item.textContent = processed ? `${index + 1}-апта ✓` : `${index + 1}-апта`;
        if (index === choices.length) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      undo.disabled = !choices.length;
      actions.hidden = !week;
      income.hidden = !week;
      reset.hidden = Boolean(week);
      if (week) {
        title.textContent = `${week.icon} ${week.event}`;
        income.textContent = `Осы аптада қолыңа ${app.money(week.income)} түсті.`;
        join.textContent = `${app.money(week.cost)} бөліп, қатысу`;
        showFeedback(feedback, "", "");
      } else {
        title.textContent = "Төрт апта аяқталды";
        const passed = cash >= target && shared >= 2;
        const suggestion = cash < target && shared < 2
          ? "Қолжетімді шараларды таңдап, екі шартты да орындап көр."
          : cash < target
            ? "Жинақ жетпеді. Қолжетімді шара таңдап көр."
            : "Енді екі ортақ іске ақша бөліп көр.";
        showFeedback(feedback, passed ? "success" : "info", passed
          ? `${app.money(cash)} жинадың және ${shared} ортақ іске үлес қостың!`
          : suggestion);
      }
    }

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button === undo) choices.pop();
      else if (button === reset) choices.length = 0;
      else if (button.dataset.storyChoice && choices.length < storyWeeks.length) choices.push(button === join);
      else return;
      app.set("savings-story", choices);
      render();
      title.focus();
    });
    render();
  }

  function shop(container, app) {
    const allowance = 2500;
    const previousCart = app.get("shop-cart", {});
    const cart = Object.fromEntries(products.map(({ id }) => {
      const quantity = Number(previousCart?.[id]);
      return [id, Number.isSafeInteger(quantity) && quantity > 0 ? Math.min(quantity, 99) : 0];
    }));
    const missionProgress = app.get("shop-missions", {});
    let mission = shopMissions.find(({ id }) => id === missionProgress?.selected);
    const completedMissions = new Set(shopMissions.filter(({ id }) =>
      Array.isArray(missionProgress?.completed) && missionProgress.completed.includes(id)
    ).map(({ id }) => id));

    container.innerHTML = `
      <details class="activity-card village-play">
        <summary><span aria-hidden="true">🪙</span> Кассада қайтарым бер</summary>
        <div class="village-play-content" data-cashier-game></div>
      </details>
      <div class="activity-grid village-shop">
        <section class="activity-card">
          <h2 class="card-title">Дүкен сөрелері</h2>
          <p class="muted">Сатып алғың келетін заттарды себетке сал.</p>
          <section class="village-workshop" aria-labelledby="shop-mission-title">
            <h3 id="shop-mission-title">Сатып алу тапсырмасы</h3>
            <div class="village-choice-list" aria-label="Сатып алу тапсырмасын таңда" role="group">
              ${shopMissions.map(({ id, name, icon }) => `
                <button type="button" class="btn secondary small" data-shop-mission="${id}" aria-pressed="false">
                  <span aria-hidden="true">${icon}</span> ${name}
                </button>
              `).join("")}
            </div>
            <div class="village-workshop-detail" data-mission-detail hidden>
              <p data-mission-limit></p>
              <ul class="village-mission-list" aria-label="Сатып алу тізімі"></ul>
              <button type="button" class="btn secondary small" data-check-mission>Тізімді тексеру</button>
              <p class="feedback" data-mission-feedback role="status" hidden></p>
            </div>
          </section>
          <div class="village-product-grid">
            ${products.map(({ id, name, icon, price }) => `
              <article class="village-product">
                <span class="village-product-icon" aria-hidden="true">${icon}</span>
                <h3>${name}</h3>
                <strong>${app.money(price)}</strong>
                <button type="button" class="btn secondary small" data-add="${id}" aria-label="${name} себетке қосу">+ Себетке</button>
                <span class="village-product-count" data-count="${id}" hidden></span>
              </article>
            `).join("")}
          </div>
        </section>
        <section class="activity-card activity-aside" aria-labelledby="shop-cart-title">
          <h2 class="card-title" id="shop-cart-title">Менің себетім</h2>
          <p class="village-amount-chip">Әмияныңда <strong>${app.money(allowance)}</strong> бар</p>
          <p class="muted" id="shop-empty">Себет әзірге бос.</p>
          <ul class="village-cart-list" aria-label="Себеттегі заттар" hidden></ul>
          <p class="village-screen-reader" id="shop-cart-status" role="status"></p>
          <form class="village-form">
            <p>Заттардың бағасын қос. Содан кейін әмиянда қанша ақша қалатынын есепте.</p>
            <label class="field" for="shop-total">Себеттің жалпы құны (₸)
              <input id="shop-total" type="number" min="0" step="1" inputmode="numeric" placeholder="Жауабың" required>
            </label>
            <label class="field" for="shop-change">Қалатын ақша (₸)
              <input id="shop-change" type="number" min="0" step="1" inputmode="numeric" placeholder="Жауабың" required>
            </label>
            <div class="inline-actions">
              <button type="submit" class="btn primary" data-check>Жауапты тексеру</button>
              <button type="button" class="btn secondary small" data-clear>Себетті тазарту</button>
            </div>
            <p class="feedback" role="status" hidden></p>
          </form>
        </section>
      </div>
    `;
    cashierGame(container.querySelector("[data-cashier-game]"), app);

    const list = container.querySelector(".village-cart-list");
    const empty = container.querySelector("#shop-empty");
    const status = container.querySelector("#shop-cart-status");
    const checkoutForm = container.querySelector("form");
    const feedback = checkoutForm.querySelector(".feedback");
    const totalField = container.querySelector("#shop-total");
    const changeField = container.querySelector("#shop-change");
    const check = container.querySelector("[data-check]");
    const clear = container.querySelector("[data-clear]");
    const missionButtons = Array.from(container.querySelectorAll("[data-shop-mission]"));
    const missionDetail = container.querySelector("[data-mission-detail]");
    const missionList = container.querySelector(".village-mission-list");
    const missionFeedback = container.querySelector("[data-mission-feedback]");

    function basketTotal() {
      return products.reduce((sum, { id, price }) => sum + cart[id] * price, 0);
    }

    function refreshMission() {
      missionButtons.forEach((button) => {
        const id = button.dataset.shopMission;
        const finished = completedMissions.has(id);
        const { name } = shopMissions.find((entry) => entry.id === id);
        button.setAttribute("aria-pressed", id === mission?.id);
        button.setAttribute("aria-label", finished ? `${name}, орындалған` : name);
        button.dataset.finished = finished;
      });
      missionDetail.hidden = !mission;
      if (!mission) return;
      container.querySelector("[data-mission-limit]").textContent = `Тізімдегі заттарға ${app.money(mission.limit)} дейін жұмса.`;
      missionList.innerHTML = mission.items.map(([id, required]) => {
        const { name } = products.find((product) => product.id === id);
        return `<li data-fulfilled="${cart[id] >= required}"><span>${name}</span><strong>${cart[id]} / ${required}</strong></li>`;
      }).join("");
    }

    function saveMission() {
      app.set("shop-missions", { selected: mission?.id, completed: [...completedMissions] });
    }

    function refreshCart() {
      const selected = products.filter(({ id }) => cart[id] > 0);
      const quantity = selected.reduce((sum, { id }) => sum + cart[id], 0);
      list.innerHTML = selected.map(({ id, name, price }) => `
        <li>
          <span>${name} × ${cart[id]}</span>
          <strong>${app.money(price * cart[id])}</strong>
          <button type="button" class="village-remove" data-remove="${id}" aria-label="${name} санын біреуге азайту">−</button>
        </li>
      `).join("");
      empty.hidden = quantity > 0;
      list.hidden = quantity === 0;
      check.disabled = quantity === 0;
      clear.hidden = quantity === 0;
      status.textContent = quantity ? `Себетте ${quantity} зат бар.` : "Себет бос.";
      for (const { id } of products) {
        const count = container.querySelector(`[data-count="${id}"]`);
        count.hidden = cart[id] === 0;
        count.textContent = `Себетте ${cart[id]}`;
        container.querySelector(`[data-add="${id}"]`).disabled = cart[id] >= 99;
      }
      refreshMission();
    }

    function saveCart() {
      app.set("shop-cart", cart);
      showFeedback(feedback, "", "");
      showFeedback(missionFeedback, "", "");
      refreshCart();
    }

    container.querySelector(".village-product-grid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-add]");
      if (!button) return;
      cart[button.dataset.add]++;
      saveCart();
    });

    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove]");
      if (!button) return;
      const id = button.dataset.remove;
      cart[id]--;
      saveCart();
      const next = container.querySelector(`[data-remove="${id}"]`) || container.querySelector(`[data-add="${id}"]`);
      next.focus();
    });

    clear.addEventListener("click", () => {
      for (const { id } of products) cart[id] = 0;
      totalField.value = "";
      changeField.value = "";
      saveCart();
      container.querySelector("[data-add]").focus();
    });

    missionButtons.forEach((button) => button.addEventListener("click", () => {
      mission = shopMissions.find(({ id }) => id === button.dataset.shopMission);
      saveMission();
      refreshMission();
      showFeedback(missionFeedback, completedMissions.has(mission.id) ? "success" : "",
        completedMissions.has(mission.id) ? "Бұл тізімді бір рет орындадың. Басқа себетпен де байқап көр." : "");
    }));

    container.querySelector("[data-check-mission]").addEventListener("click", () => {
      if (!mission) return;
      if (mission.items.some(([id, required]) => cart[id] < required)) {
        showFeedback(missionFeedback, "error", "Тізімге тағы зат керек. Әр қатардағы сандарды салыстыр.");
      } else if (basketTotal() > mission.limit) {
        showFeedback(missionFeedback, "error", "Себет тапсырмаға бөлінген ақшадан қымбат. Артық заттарды алып көр.");
      } else {
        completedMissions.add(mission.id);
        saveMission();
        refreshMission();
        showFeedback(missionFeedback, "success", "Тізімдегі заттардың бәрі бар әрі ақшаң жетті!");
      }
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const total = basketTotal();
      if (!total) return;
      if (total > allowance) {
        showFeedback(feedback, "error", "Таңдаған заттарың әмияныңдағы ақшадан қымбат. Себеттен бір затты алып көр.");
      } else if (totalField.valueAsNumber !== total) {
        showFeedback(feedback, "error", "Себеттің жалпы құны сәйкес келмеді. Әр жолдағы құнды қайта қосып көр.");
      } else if (changeField.valueAsNumber !== allowance - total) {
        showFeedback(feedback, "error", "Себет құны дұрыс! Енді әмияндағы ақшадан сол соманы шегер.");
      } else {
        showFeedback(feedback, "success", `Дұрыс! ${app.money(total)} жұмсадың, әмияныңда ${app.money(allowance - total)} қалды.`);
        app.complete();
      }
    });

    refreshCart();
  }

  function discount(container, app) {
    const saved = app.get("discount-progress", {});
    let current = Number.isInteger(saved?.current) ? Math.max(0, Math.min(saved.current, discounts.length - 1)) : 0;
    let solved = saved?.solved === true;

    container.innerHTML = `
      <details class="activity-card village-play">
        <summary><span aria-hidden="true">🏷️</span> Екі дүкеннің ұсынысын салыстыр</summary>
        <div class="village-play-content" data-offer-duel></div>
      </details>
      <div class="activity-grid">
        <section class="activity-card">
          <p class="eyebrow" data-question-number></p>
          <h2 class="card-title" data-discount-title tabindex="-1"></h2>
          <div class="village-offer">
            <span class="village-offer-icon" aria-hidden="true" data-discount-icon></span>
            <div><span class="muted">Бастапқы баға</span><strong data-original-price></strong></div>
            <div><span class="muted">Жеңілдік</span><strong data-discount-percent></strong></div>
          </div>
          <form class="village-form">
            <label class="field" for="discount-price">Жеңілдіктен кейінгі баға (₸)
              <input id="discount-price" type="number" min="0" step="1" inputmode="numeric" placeholder="Жаңа баға" required>
            </label>
            <label class="field" for="discount-saving">Үнемдейтін ақша (₸)
              <input id="discount-saving" type="number" min="0" step="1" inputmode="numeric" placeholder="Үнем" required>
            </label>
            <div class="inline-actions">
              <button type="submit" class="btn primary">Жауапты тексеру</button>
              <button type="button" class="btn secondary" data-next-discount hidden>Келесі ұсыныс</button>
            </div>
            <p class="feedback" role="status" hidden></p>
          </form>
        </section>
        <aside class="activity-card activity-aside">
          <h2 class="card-title">Есептеу жолы</h2>
          <ol class="village-steps">
            <li>Бастапқы баға мен жеңілдік пайызын оқы.</li>
            <li>Жеңілдік сомасын тап. Ол — үнемдейтін ақшаң.</li>
            <li>Бастапқы бағадан сол соманы шегер.</li>
          </ol>
          <section class="village-workshop" aria-labelledby="discount-helper-title">
            <h3 id="discount-helper-title">Бағаны бөліктерге бөл</h3>
            <p class="muted" data-discount-hint></p>
            <div class="village-price-parts" role="group" aria-label="Бағаның тең бөліктерін белгіле"></div>
            <p class="village-price-result" data-discount-parts-result role="status"></p>
          </section>
        </aside>
      </div>
    `;
    offerDuel(container.querySelector("[data-offer-duel]"), app);

    const priceField = container.querySelector("#discount-price");
    const savingField = container.querySelector("#discount-saving");
    const submit = container.querySelector("[type=submit]");
    const next = container.querySelector("[data-next-discount]");
    const feedback = container.querySelector("form .feedback");
    const partsGrid = container.querySelector(".village-price-parts");
    const partsResult = container.querySelector("[data-discount-parts-result]");

    function savingsFor(offer) {
      return offer.price * offer.percent / 100;
    }

    function updateParts() {
      const { parts, percent, price } = discounts[current];
      const marked = partsGrid.querySelectorAll('[aria-pressed="true"]').length;
      const markedPercent = marked * 100 / parts;
      partsResult.dataset.match = markedPercent === percent;
      partsResult.textContent = markedPercent === percent
        ? `Дәл келді! ${percent}% жеңілдік — ${app.money(price * marked / parts)}.`
        : `Белгілегенің ${markedPercent}%. Жеңілдік ${percent}%.`;
    }

    function renderOffer() {
      const offer = discounts[current];
      const savedAmount = savingsFor(offer);
      const final = current === discounts.length - 1;
      container.querySelector("[data-question-number]").textContent = `Ұсыныс ${current + 1} / ${discounts.length}`;
      container.querySelector("[data-discount-title]").textContent = offer.name;
      container.querySelector("[data-discount-icon]").textContent = offer.icon;
      container.querySelector("[data-original-price]").textContent = app.money(offer.price);
      container.querySelector("[data-discount-percent]").textContent = `−${offer.percent}%`;
      const share = 100 / offer.parts;
      container.querySelector("[data-discount-hint]").textContent = `Әр бөлік — ${share}%. Жеңілдікке сәйкес бөліктерді белгіле.`;
      partsGrid.dataset.parts = offer.parts;
      partsGrid.innerHTML = Array.from({ length: offer.parts }, (_, index) => `
        <button type="button" aria-pressed="false" aria-label="${index + 1}-бөлік, ${share}%">${share}%</button>
      `).join("");
      updateParts();
      priceField.readOnly = solved;
      priceField.value = solved ? offer.price - savedAmount : "";
      savingField.readOnly = solved;
      savingField.value = solved ? savedAmount : "";
      submit.hidden = solved;
      next.hidden = !solved;
      next.textContent = final ? "Қайта бастау" : "Келесі ұсыныс";
      if (solved) {
        const summary = `Жаңа баға — ${app.money(offer.price - savedAmount)}. Үнем — ${app.money(savedAmount)}.`;
        showFeedback(feedback, "success", final ? `Үш ұсынысты да шығардың! ${summary}` : `Дұрыс! ${summary}`);
      } else {
        showFeedback(feedback, "", "");
      }
    }

    partsGrid.addEventListener("click", (event) => {
      const part = event.target.closest("button");
      if (!part) return;
      part.setAttribute("aria-pressed", part.getAttribute("aria-pressed") === "false");
      updateParts();
    });

    container.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (solved) return;
      const offer = discounts[current];
      const savings = savingsFor(offer);
      if (savingField.valueAsNumber !== savings) {
        showFeedback(feedback, "error", "Алдымен жеңілдіктің сомасын есепте. «Есептеу жолы» бөлімін қарап көр.");
      } else if (priceField.valueAsNumber !== offer.price - savings) {
        showFeedback(feedback, "error", "Үнемді дұрыс таптың. Жаңа баға шығу үшін сол соманы бастапқы бағадан шегер.");
      } else {
        solved = true;
        app.set("discount-progress", { current, solved });
        renderOffer();
        next.focus();
        if (current === discounts.length - 1) app.complete();
      }
    });

    next.addEventListener("click", () => {
      current = (current + 1) % discounts.length;
      solved = false;
      app.set("discount-progress", { current, solved });
      renderOffer();
      container.querySelector("[data-discount-title]").focus();
    });

    renderOffer();
  }

  function budget(container, app) {
    const allowance = 3000;
    const sample = [50, 25, 15, 10];
    const saved = app.get("budget-allocation", null);
    const valid = Array.isArray(saved) && saved.length === budgetCategories.length
      && saved.every((value) => Number.isInteger(value) && value >= 0 && value <= 100 && value % 5 === 0);
    const startingValues = valid ? saved : [30, 20, 15, 5];
    const savedScenario = app.get("budget-scenario", null);
    let scenario = budgetScenarios.find(({ id }) => id === savedScenario);

    container.innerHTML = `
      <details class="activity-card village-play">
        <summary><span aria-hidden="true">🧺</span> Отбасылық серуенді жоспарла</summary>
        <div class="village-play-content" data-outing-game></div>
      </details>
      <div class="activity-grid">
        <section class="activity-card">
          <h2 class="card-title">Қаражатты бөліп көр</h2>
          <p class="village-amount-chip">Отбасы қаражаты <strong>${app.money(allowance)}</strong></p>
          <form class="village-form">
            <div class="village-allocations">
              ${budgetCategories.map(({ name, icon, color }, index) => `
                <div class="village-allocation" style="--allocation-color: ${color}">
                  <div>
                    <label for="budget-category-${index}"><span aria-hidden="true">${icon}</span> ${name}</label>
                    <output for="budget-category-${index}" data-budget-value="${index}"></output>
                  </div>
                  <input type="range" id="budget-category-${index}" min="0" max="100" step="5" value="${startingValues[index]}">
                </div>
              `).join("")}
            </div>
            <div class="village-budget-bar" aria-hidden="true">
              ${budgetCategories.map(({ color }) => `<span style="background-color: ${color}"></span>`).join("")}
            </div>
            <div class="village-budget-totals">
              <strong data-budget-total></strong>
              <span data-budget-balance></span>
            </div>
            <div class="inline-actions">
              <button type="submit" class="btn primary">Жоспарды тексеру</button>
              <button type="button" class="btn secondary" data-budget-example>Үлгі жоспар</button>
            </div>
            <p class="feedback" role="status" hidden></p>
          </form>
        </section>
        <aside class="activity-card activity-aside">
          <h2 class="card-title">Жоспардың шарттары</h2>
          <ul class="village-steps">
            <li>Барлық қаражатты бөл. Үлестердің қосындысы 100% болуы керек.</li>
            <li>Қажетті заттарға кемінде 40% қалдыр.</li>
            <li>Жинаққа кемінде 10% бөл.</li>
          </ul>
          <section class="village-workshop" aria-labelledby="budget-scenario-title">
            <h3 id="budget-scenario-title">Отбасында не болды?</h3>
            <div class="village-choice-list" aria-label="Отбасы жағдайын таңда" role="group">
              ${budgetScenarios.map(({ id, name, icon }) => `
                <button type="button" class="btn secondary small" data-budget-scenario="${id}" aria-pressed="false">
                  <span aria-hidden="true">${icon}</span> ${name}
                </button>
              `).join("")}
            </div>
            <div class="village-workshop-detail" data-scenario-detail hidden>
              <p data-scenario-brief></p>
              <p class="village-price-result" data-scenario-target></p>
              <button type="button" class="btn secondary small" data-check-scenario>Оқиғаға сай тексеру</button>
              <p class="feedback" data-scenario-feedback role="status" hidden></p>
            </div>
          </section>
          <dl class="village-budget-key">
            ${budgetCategories.map(({ name, example }) => `<div><dt>${name}</dt><dd>${example}</dd></div>`).join("")}
          </dl>
        </aside>
      </div>
    `;
    outingGame(container.querySelector("[data-outing-game]"), app);

    const ranges = Array.from(container.querySelectorAll('input[type="range"]'));
    const outputs = Array.from(container.querySelectorAll("[data-budget-value]"));
    const segments = Array.from(container.querySelectorAll(".village-budget-bar span"));
    const balance = container.querySelector("[data-budget-balance]");
    const feedback = container.querySelector("form .feedback");
    const valueInTenge = (percent) => allowance * percent / 100;
    const scenarioButtons = Array.from(container.querySelectorAll("[data-budget-scenario]"));
    const scenarioDetail = container.querySelector("[data-scenario-detail]");
    const scenarioTarget = container.querySelector("[data-scenario-target]");
    const scenarioFeedback = container.querySelector("[data-scenario-feedback]");

    function updateScenario(values) {
      scenarioButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.budgetScenario === scenario?.id));
      scenarioDetail.hidden = !scenario;
      if (!scenario) return;
      const { category, description, minimum } = scenario;
      container.querySelector("[data-scenario-brief]").textContent = description;
      scenarioTarget.dataset.match = values[category] >= minimum;
      scenarioTarget.textContent = `${budgetCategories[category].name}: қазір ${values[category]}%, кемінде ${minimum}% керек.`;
    }

    function updateAllocation() {
      const values = ranges.map((range) => range.valueAsNumber);
      const total = values.reduce((sum, value) => sum + value, 0);
      values.forEach((value, index) => {
        const label = `${value}% · ${app.money(valueInTenge(value))}`;
        ranges[index].setAttribute("aria-valuetext", label);
        outputs[index].textContent = label;
        segments[index].style.width = `${100 * value / Math.max(100, total)}%`;
      });
      container.querySelector("[data-budget-total]").textContent = `Бөлінгені ${total}%`;
      balance.dataset.over = total > 100;
      balance.textContent = total > 100
        ? `Артық ${app.money(valueInTenge(total - 100))}`
        : `Бөлінбегені ${app.money(valueInTenge(100 - total))}`;
      updateScenario(values);
      return { values, total };
    }

    function planIssue(values, total) {
      if (total < 100) return "Қаражаттың бір бөлігі әлі бөлінген жоқ. Үлестерді 100%-ға жеткіз.";
      if (total > 100) return "Үлестердің қосындысы 100%-дан асып кетті. Бір үлесті азайтып көр.";
      if (values[0] < 40) return "Қажетті заттардың үлесін кемінде 40%-ға жеткіз.";
      if (values[2] < 10) return "Жинақтың үлесін кемінде 10%-ға жеткіз.";
      return "";
    }

    const form = container.querySelector("form");
    form.addEventListener("input", () => {
      const { values } = updateAllocation();
      app.set("budget-allocation", values);
      showFeedback(feedback, "", "");
      showFeedback(scenarioFeedback, "", "");
    });

    container.querySelector("[data-budget-example]").addEventListener("click", () => {
      ranges.forEach((range, index) => { range.value = sample[index]; });
      updateAllocation();
      app.set("budget-allocation", sample);
      showFeedback(feedback, "info", "Үлгіде қажетті заттарға қаражаттың жартысы бөлінген. Осы жоспарды тексер немесе үлестерін өзгерт.");
      showFeedback(scenarioFeedback, "", "");
    });

    scenarioButtons.forEach((button) => button.addEventListener("click", () => {
      scenario = budgetScenarios.find(({ id }) => id === button.dataset.budgetScenario);
      app.set("budget-scenario", scenario.id);
      updateAllocation();
      showFeedback(scenarioFeedback, "", "");
    }));

    container.querySelector("[data-check-scenario]").addEventListener("click", () => {
      if (!scenario) return;
      const { values, total } = updateAllocation();
      const issue = planIssue(values, total);
      if (issue) {
        showFeedback(scenarioFeedback, "error", issue);
      } else if (values[scenario.category] < scenario.minimum) {
        showFeedback(scenarioFeedback, "error", `Оқиғаға сай келу үшін осы үлесті ${scenario.minimum}%-ға жеткіз.`);
      } else {
        showFeedback(scenarioFeedback, "success", "Жоспарың отбасының жаңа жағдайына сай келді!");
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const { values, total } = updateAllocation();
      const issue = planIssue(values, total);
      if (issue) {
        showFeedback(feedback, "error", issue);
      } else {
        showFeedback(feedback, "success", "Жоспар дайын! Барлық қаражат бөлінді, күнделікті қажетке де, жинаққа да ақша жетеді.");
        app.complete();
      }
    });

    updateAllocation();
  }

  function savings(container, app) {
    const stored = app.get("savings-state", {});
    let goal = goals.find(({ id }) => id === stored?.selected) || goals[0];
    const forecastWeeks = Number.isInteger(stored?.forecastWeeks)
      ? Math.min(12, Math.max(1, stored.forecastWeeks))
      : 4;
    const ledgers = Object.fromEntries(goals.map(({ id, price }) => {
      const ledger = stored?.ledgers?.[id];
      const amount = Number.isSafeInteger(ledger?.amount) ? Math.max(0, Math.min(ledger.amount, price)) : 0;
      const weeks = Number.isSafeInteger(ledger?.weeks) ? Math.max(0, Math.min(ledger.weeks, price)) : 0;
      const deposit = Number.isSafeInteger(ledger?.deposit) && ledger.deposit > 0 ? Math.min(ledger.deposit, 10000) : 100;
      return [id, { amount, weeks, deposit }];
    }));

    container.innerHTML = `
      <details class="activity-card village-play">
        <summary><span aria-hidden="true">📅</span> Төрт апталық жинақ ойыны</summary>
        <div class="village-play-content" data-savings-story></div>
      </details>
      <div class="activity-grid">
        <section class="activity-card">
          <h2 class="card-title">Мақсатыңды таңда</h2>
          <p class="muted">Әр аптада аздап ақша бөліп, таңдаған затыңа жина.</p>
          <div class="village-goal-grid" role="group" aria-label="Жинақ мақсаттары">
            ${goals.map(({ id, name, icon, price }) => `
              <button type="button" class="option village-goal" data-goal="${id}" aria-pressed="false">
                <span aria-hidden="true">${icon}</span>
                <strong>${name}</strong>
                <small>${app.money(price)}</small>
              </button>
            `).join("")}
          </div>
          <form class="village-form">
            <label class="field" for="weekly-deposit">Апта сайын жинайтын ақша (₸)
              <input id="weekly-deposit" type="number" min="1" max="10000" step="1" inputmode="numeric" required>
            </label>
            <div class="inline-actions">
              <button type="submit" class="btn primary" data-deposit>Бір аптаның ақшасын салу</button>
              <button type="button" class="btn secondary small" data-reset-savings>Жинақты қайта бастау</button>
            </div>
            <p class="feedback" role="status" hidden></p>
          </form>
        </section>
        <aside class="activity-card activity-aside">
          <h2 class="card-title" data-goal-title>Жинақ</h2>
          <dl class="village-savings-values">
            <div><dt>Жиналды</dt><dd data-saved-amount>0 ₸</dd></div>
            <div><dt>Мақсат сомасы</dt><dd data-goal-amount></dd></div>
          </dl>
          <progress class="village-savings-progress" value="0" max="100" aria-label="Жинақтың орындалуы"></progress>
          <p class="muted" data-savings-remaining></p>
          <p class="muted" data-weeks-elapsed></p>
          <section class="village-workshop" aria-labelledby="savings-forecast-title">
            <h3 id="savings-forecast-title">Алдағы апталарды жоспарла</h3>
            <p class="muted">Апта санын өзгертіп, болашақтағы жинағыңды көр.</p>
            <div class="village-allocation village-forecast-range">
              <div>
                <label for="savings-forecast-weeks">Болжам мерзімі</label>
                <output for="savings-forecast-weeks" data-forecast-label></output>
              </div>
              <input type="range" id="savings-forecast-weeks" min="1" max="12" step="1" value="${forecastWeeks}">
            </div>
            <p class="village-price-result" data-savings-forecast aria-live="polite"></p>
            <p class="muted" data-savings-projection></p>
          </section>
        </aside>
      </div>
    `;
    savingsStory(container.querySelector("[data-savings-story]"), app);

    const amountField = container.querySelector("#weekly-deposit");
    const feedback = container.querySelector("form .feedback");
    const depositButton = container.querySelector("[data-deposit]");
    const resetButton = container.querySelector("[data-reset-savings]");
    const goalButtons = Array.from(container.querySelectorAll("[data-goal]"));
    const progress = container.querySelector("progress");
    const projection = container.querySelector("[data-savings-projection]");
    const forecastRange = container.querySelector("#savings-forecast-weeks");
    const forecastLabel = container.querySelector("[data-forecast-label]");
    const forecast = container.querySelector("[data-savings-forecast]");

    function saveState() {
      app.set("savings-state", { selected: goal.id, ledgers, forecastWeeks: forecastRange.valueAsNumber });
    }

    function updateProjection() {
      const savedAmount = ledgers[goal.id].amount;
      const remaining = goal.price - savedAmount;
      const weeks = forecastRange.valueAsNumber;
      forecastLabel.textContent = `${weeks} апта`;
      forecastRange.setAttribute("aria-valuetext", `${weeks} апта`);
      const canForecast = amountField.validity.valid;
      const predictedAmount = canForecast
        ? Math.min(goal.price, savedAmount + amountField.valueAsNumber * weeks)
        : savedAmount;
      forecast.dataset.match = predictedAmount >= goal.price;
      forecast.textContent = canForecast
        ? `${weeks} аптадан кейін ${app.money(predictedAmount)} жиналады.`
        : "Болжау үшін апталық соманы енгіз.";
      if (!remaining) {
        projection.textContent = "Мақсатыңа жеттің!";
      } else if (!canForecast) {
        projection.textContent = "";
      } else {
        projection.textContent = `Тағы ${Math.ceil(remaining / amountField.valueAsNumber)} апта керек.`;
      }
    }

    function updateGoal() {
      const { amount, weeks } = ledgers[goal.id];
      const remaining = goal.price - amount;
      container.querySelector("[data-goal-title]").textContent = goal.name;
      container.querySelector("[data-saved-amount]").textContent = app.money(amount);
      container.querySelector("[data-goal-amount]").textContent = app.money(goal.price);
      container.querySelector("[data-savings-remaining]").textContent = `Жинауға қалғаны ${app.money(remaining)}`;
      container.querySelector("[data-weeks-elapsed]").textContent = weeks ? `Өткен уақыт — ${weeks} апта.` : "";
      progress.max = goal.price;
      progress.value = amount;
      depositButton.disabled = remaining === 0;
      resetButton.hidden = amount === 0;
      goalButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.goal === goal.id));
      updateProjection();
    }

    container.querySelector(".village-goal-grid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-goal]");
      if (!button) return;
      goal = goals.find(({ id }) => id === button.dataset.goal);
      amountField.value = ledgers[goal.id].deposit;
      showFeedback(feedback, "", "");
      saveState();
      updateGoal();
    });

    amountField.addEventListener("input", () => {
      if (amountField.validity.valid) {
        ledgers[goal.id].deposit = amountField.valueAsNumber;
        saveState();
      }
      updateProjection();
    });

    forecastRange.addEventListener("input", updateProjection);
    forecastRange.addEventListener("change", saveState);

    container.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const ledger = ledgers[goal.id];
      const contribution = Math.min(amountField.valueAsNumber, goal.price - ledger.amount);
      if (!contribution) return;
      const priorPercent = 100 * ledger.amount / goal.price;
      ledger.amount += contribution;
      ledger.weeks++;
      ledger.deposit = amountField.valueAsNumber;
      saveState();
      updateGoal();
      if (ledger.amount === goal.price) {
        showFeedback(feedback, "success", `Мақсатыңа ${ledger.weeks} аптада жеттің. Жинағың — ${app.money(ledger.amount)}!`);
        app.complete();
      } else {
        const milestone = [75, 50, 25].find((percent) => priorPercent < percent && 100 * ledger.amount / goal.price >= percent);
        showFeedback(feedback, milestone ? "success" : "info", milestone
          ? `Жарайсың, мақсатыңның ${milestone}%-ына жеттің! Осы аптада ${app.money(contribution)} қостың.`
          : `Осы аптада ${app.money(contribution)} қостың.`);
      }
    });

    resetButton.addEventListener("click", () => {
      const ledger = ledgers[goal.id];
      ledger.amount = 0;
      ledger.weeks = 0;
      saveState();
      showFeedback(feedback, "info", "Осы мақсат үшін жинақты қайта бастадың.");
      updateGoal();
      amountField.focus();
    });

    amountField.value = ledgers[goal.id].deposit;
    updateGoal();
  }

  Object.assign(window.VillageModules ||= {}, { shop, discount, budget, savings });
})();
