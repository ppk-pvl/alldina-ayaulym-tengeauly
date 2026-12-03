(() => {
  "use strict";

  const exchanges = [
    { target: 100, coins: [10, 20, 50], lock: { amount: 90, slots: 3 } },
    { target: 180, coins: [20, 50, 100], lock: { amount: 170, slots: 3 } },
    { target: 250, coins: [20, 50, 100], lock: { amount: 220, slots: 3 } },
    { target: 400, coins: [50, 100, 200], lock: { amount: 350, slots: 4 } },
  ];

  function gameRounds(app, key, count) {
    const saved = app.get(key, []);
    const wins = new Set(Array.isArray(saved) ? saved.filter(round => Number.isInteger(round) && round >= 0 && round < count) : []);
    return {
      get size() { return wins.size; },
      win(index) {
        if (wins.has(index)) return;
        wins.add(index);
        app.set(key, [...wins]);
      },
    };
  }

  function coinLock(panel, round, index, record, app) {
    const { coins, lock } = round;
    panel.innerHTML = `<h3><span aria-hidden="true">🔒</span> Тиын құлпы</h3>
      <p>Құлыпты ашу үшін ${lock.slots} ұяға тиын салып, ${app.money(lock.amount)} құрастыр.</p>
      <div class="lock-slots" aria-label="Құлыптағы тиын ұялары">
        ${Array.from({ length: lock.slots }, (_, position) =>
          `<button class="lock-slot" type="button" data-slot="${position}" disabled></button>`).join("")}
      </div>
      <div class="lock-coins" aria-label="Қолжетімді тиындар">
        ${coins.map(coin => `<button class="coin-disc" type="button" data-lock-coin="${coin}" aria-label="${coin} теңгені ұяға салу">${coin}<span aria-hidden="true">₸</span></button>`).join("")}
      </div>
      <p class="lock-total">Жиналған сома <strong><output>${app.money(0)}</output></strong></p>
      <div class="inline-actions">
        <button class="btn primary small" type="button" data-open-lock disabled>Құлыпты ашу</button>
        <button class="btn secondary small" type="button" data-clear-lock>Тазалау</button>
      </div>
      <p class="feedback" role="status" hidden></p>
      <p class="challenge-record"></p>`;
    const slots = Array(lock.slots).fill(null);
    const slotButtons = [...panel.querySelectorAll("[data-slot]")];
    const coinButtons = [...panel.querySelectorAll("[data-lock-coin]")];
    const feedback = panel.querySelector(".feedback");
    const submit = panel.querySelector("[data-open-lock]");
    const total = () => slots.reduce((sum, coin) => sum + (coin ?? 0), 0);

    function update() {
      const full = slots.every(coin => coin !== null);
      slotButtons.forEach((button, position) => {
        const coin = slots[position];
        button.textContent = coin === null ? "·" : coin;
        button.setAttribute("aria-label", coin === null ? `${position + 1}-ұя бос` : `${position + 1}-ұядан ${coin} теңгені алу`);
        button.disabled = coin === null;
      });
      coinButtons.forEach(button => { button.disabled = full; });
      submit.disabled = !full;
      panel.querySelector("output").value = app.money(total());
      panel.querySelector(".challenge-record").textContent = `Ашылған құлыптар: ${record.size} / ${exchanges.length}`;
    }

    coinButtons.forEach(button => button.addEventListener("click", () => {
      const position = slots.indexOf(null);
      if (position === -1) return;
      slots[position] = Number(button.dataset.lockCoin);
      feedback.hidden = true;
      update();
      if (!submit.disabled) submit.focus();
    }));
    slotButtons.forEach((button, position) => button.addEventListener("click", () => {
      slots[position] = null;
      feedback.hidden = true;
      update();
      coinButtons[0].focus();
    }));
    panel.querySelector("[data-clear-lock]").addEventListener("click", () => {
      slots.fill(null);
      feedback.hidden = true;
      update();
      coinButtons[0].focus();
    });
    submit.addEventListener("click", () => {
      const difference = total() - lock.amount;
      feedback.hidden = false;
      feedback.dataset.tone = difference === 0 ? "success" : "error";
      if (difference !== 0) {
        feedback.textContent = difference > 0
          ? `Сома ${app.money(difference)} артық. Бір тиынды кішірегіне ауыстырып көр.`
          : `Сомаға ${app.money(-difference)} жетпей тұр. Бір тиынды үлкенірегіне ауыстыр.`;
        return;
      }
      record.win(index);
      feedback.textContent = `Құлып ашылды! ${lock.slots} тиынмен ${app.money(lock.amount)} жинадың.`;
      update();
    });
    update();
  }

  function exchange(container, app) {
    let index = 0;
    const locks = gameRounds(app, "coin-locks", exchanges.length);
    function render(focus = false) {
      const round = exchanges[index];
      const { target, coins } = round;
      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          <p class="eyebrow">${index + 1} / ${exchanges.length} тапсырма</p>
          <h2 class="card-title" tabindex="-1">Тиындармен ${app.money(target)} құрастыр</h2>
          <p class="muted">Әр тиынның санын «+» және «−» арқылы өзгерт.</p>
          <div class="coin-grid">${coins.map(coin => `<div class="coin-card">
            <strong class="coin-disc">${coin}<span>₸</span></strong>
            <div class="coin-controls">
              <button class="btn secondary small" type="button" data-delta="-1" data-coin="${coin}" aria-label="${coin} теңгелік тиынды азайту" disabled>−</button>
              <output aria-label="${coin} теңгелік тиын саны" data-count="${coin}">0</output>
              <button class="btn secondary small" type="button" data-delta="1" data-coin="${coin}" aria-label="${coin} теңгелік тиынды қосу">+</button>
            </div>
          </div>`).join("")}</div>
          <p class="coin-total">Жиналған сома <strong><output>${app.money(0)}</output></strong></p>
          <div class="inline-actions">
            <button class="btn primary" data-check type="button">Жауапты тексеру</button>
            <button class="btn secondary" data-next type="button" hidden>${index + 1 === exchanges.length ? "Нәтижені көру" : "Келесі тапсырма"}</button>
            <button class="btn secondary" data-alternative type="button" hidden>Басқа тәсілді тап</button>
          </div>
          <p class="feedback" role="status" hidden></p>
        </section>
        <aside class="activity-card activity-aside">
          <h2 class="card-title">Мысал</h2>
          <p class="muted">100 теңгені екі 50 теңгелік тиынмен немесе бес 20 теңгелік тиынмен құрауға болады.</p>
          <section class="workshop-challenge coin-lock"></section>
        </aside>
      </div>`;
      coinLock(container.querySelector(".coin-lock"), round, index, locks, app);
      if (focus) container.querySelector("h2").focus();
      const counts = new Map(coins.map(coin => [coin, 0]));
      const total = () => coins.reduce((sum, coin) => sum + coin * counts.get(coin), 0);
      const feedback = container.querySelector(".feedback");
      const next = container.querySelector("[data-next]");
      const alternative = container.querySelector("[data-alternative]");
      const check = container.querySelector("[data-check]");
      let firstCombination = null;

      function updateCoins() {
        for (const [coin, count] of counts) {
          container.querySelector(`[data-count="${coin}"]`).value = count;
          container.querySelector(`[data-coin="${coin}"][data-delta="-1"]`).disabled = count === 0;
          container.querySelector(`[data-coin="${coin}"][data-delta="1"]`).disabled = false;
        }
        container.querySelector(".coin-total output").value = app.money(total());
      }

      const counters = container.querySelectorAll("[data-delta]");
      counters.forEach(button => button.addEventListener("click", () => {
        const coin = Number(button.dataset.coin);
        counts.set(coin, counts.get(coin) + Number(button.dataset.delta));
        updateCoins();
        feedback.hidden = true;
      }));
      check.addEventListener("click", () => {
        const value = total();
        feedback.hidden = false;
        feedback.dataset.tone = "error";
        if (value !== target) {
          feedback.textContent = value < target
            ? `Тағы ${app.money(target - value)} қосып көр.`
            : `Сома ${app.money(value - target)} артық. Тиын санын азайт.`;
          return;
        }
        const combination = [...counts.values()].join(",");
        if (combination === firstCombination) {
          feedback.textContent = "Бұл тәсілді қолданып көрдің. Тиындардың санын өзгертіп, сол соманы қайта жина.";
          return;
        }
        feedback.dataset.tone = "success";
        feedback.textContent = firstCombination === null
          ? `Дұрыс! Таңдаған тиындарыңның жалпы құны ${app.money(target)}.`
          : `Тамаша! ${app.money(target)} жинаудың екінші тәсілін таптың.`;
        if (firstCombination === null) {
          firstCombination = combination;
          alternative.hidden = false;
        }
        counters.forEach(button => { button.disabled = true; });
        check.disabled = true;
        next.hidden = false;
        next.focus();
      });
      alternative.addEventListener("click", () => {
        for (const coin of coins) counts.set(coin, 0);
        updateCoins();
        alternative.hidden = true;
        check.disabled = false;
        feedback.hidden = false;
        feedback.dataset.tone = "info";
        feedback.textContent = `Тиындардың басқа жиынтығымен ${app.money(target)} құрастыр.`;
        container.querySelector('[data-delta="1"]').focus();
      });
      next.addEventListener("click", () => {
        index++;
        if (index < exchanges.length) render(true);
        else finish(container, app, "Төрт соманы да тиынмен дұрыс құрастырдың.", () => {
          index = 0;
          render(true);
        });
      });
    }
    render();
  }

  const stalls = [
    { name: "Лимонад", icon: "🍋", intro: "Лимонад дайындап, жәрмеңкеде 8 стақан саттың.", quantity: 8, price: 150, cost: 700, market: [[100, 10], [150, 8], [220, 5]] },
    { name: "Кітапбелгі", icon: "📚", intro: "Өз қолыңмен 6 кітапбелгі жасап саттың.", quantity: 6, price: 200, cost: 450, market: [[150, 9], [200, 6], [250, 4]] },
    { name: "Тоқаш", icon: "🥐", intro: "Наубайханашыға көмектесіп, 9 тоқаш саттың.", quantity: 9, price: 180, cost: 900, market: [[130, 12], [180, 9], [230, 8]] },
  ];

  function marketStall(panel, stall, index, record, app) {
    const { market, cost } = stall;
    panel.innerHTML = `<h3><span aria-hidden="true">🎪</span> Сауда күні</h3>
      <p>Сатып алушы бір данадан алады. Ең көп пайда әкелетін бағаны таңдап, сөрені аш.</p>
      <div class="market-options" aria-label="Баға нұсқалары">
        ${market.map(([price, buyers], offer) => `<button class="option" type="button" data-offer="${offer}" aria-pressed="false">
          <strong>${app.money(price)}</strong><span>${buyers} сатып алушы</span>
        </button>`).join("")}
      </div>
      <button class="btn primary small" type="button" data-open-stall disabled>Сөрені ашу</button>
      <div class="market-receipt" aria-label="Сауда қорытындысы" hidden></div>
      <p class="feedback" role="status" hidden></p>
      <p class="challenge-record"></p>`;
    const options = [...panel.querySelectorAll("[data-offer]")];
    const receipt = panel.querySelector(".market-receipt");
    const feedback = panel.querySelector(".feedback");
    const open = panel.querySelector("[data-open-stall]");
    let offer = null;

    function updateRecord() {
      panel.querySelector(".challenge-record").textContent = `Үздік сөрелер: ${record.size} / ${stalls.length}`;
    }

    options.forEach((button, position) => button.addEventListener("click", () => {
      offer = position;
      options.forEach(option => option.setAttribute("aria-pressed", String(option === button)));
      receipt.hidden = true;
      feedback.hidden = true;
      open.disabled = false;
    }));
    open.addEventListener("click", () => {
      if (offer === null) return;
      const [price, buyers] = market[offer];
      const revenue = price * buyers;
      const profit = revenue - cost;
      const best = Math.max(...market.map(([otherPrice, otherBuyers]) => otherPrice * otherBuyers - cost));
      receipt.innerHTML = `<span>Сатылғаны <strong>${buyers} дана</strong></span>
        <span>Түсім <strong>${app.money(revenue)}</strong></span>
        <span>Шығын <strong>${app.money(cost)}</strong></span>
        <span>Пайда <strong>${app.money(profit)}</strong></span>`;
      receipt.hidden = false;
      feedback.hidden = false;
      feedback.dataset.tone = profit === best ? "success" : "info";
      if (profit === best) {
        record.win(index);
        feedback.textContent = `Ең тиімді бағаны таптың! Таза пайдаң — ${app.money(profit)}.`;
      } else {
        feedback.textContent = `Пайдаң — ${app.money(profit)}. Баға мен сатып алушы саны бірге өзгеретінін ескеріп, басқа бағаны байқап көр.`;
      }
      open.disabled = true;
      if (document.activeElement === open) options[offer].focus();
      updateRecord();
    });
    updateRecord();
  }

  function workshop(container, app) {
    let index = 0;
    const markets = gameRounds(app, "market-stalls", stalls.length);
    function render(focus = false) {
      const stall = stalls[index];
      const { name, icon, intro, quantity, price, cost } = stall;
      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          <p class="eyebrow">${index + 1} / ${stalls.length} жәрмеңке есебі</p>
          <h2 class="card-title" tabindex="-1"><span aria-hidden="true">${icon}</span> ${name}</h2>
          <p class="muted">${intro}</p>
          <div class="stat-group">
            <div><span>Сатылғаны</span><strong>${quantity} дана</strong></div>
            <div><span>Бір дананың бағасы</span><strong>${app.money(price)}</strong></div>
            <div><span>Жалпы шығын</span><strong>${app.money(cost)}</strong></div>
          </div>
          <form class="exercise-form">
            <label class="field">Жалпы түсім (₸)<input name="revenue" type="number" min="0" step="1" required inputmode="numeric"></label>
            <label class="field">Таза пайда (₸)<input name="profit" type="number" min="0" step="1" required inputmode="numeric"></label>
            <div class="inline-actions">
              <button class="btn primary" type="submit">Жауапты тексеру</button>
              <button class="btn secondary" data-next type="button" hidden>${index + 1 === stalls.length ? "Нәтижені көру" : "Келесі есеп"}</button>
            </div>
            <p class="feedback" role="status" hidden></p>
          </form>
        </section>
        <aside class="activity-card activity-aside">
          <h2 class="card-title">Есептеу жолы</h2>
          <ol><li>Түсім = сатылған зат саны × бір заттың бағасы.</li><li>Пайда = түсім − шығын.</li></ol>
          <section class="workshop-challenge market-stall"></section>
          <div class="price-lab" data-price-lab hidden>
            <h3>Бағаны өзгертіп көр</h3>
            <p>Бір заттың бағасын жылжыт. Таза пайда қалай өзгерді?</p>
            <label class="field">Жаңа баға <output data-price></output>
              <input data-price-slider type="range" min="${price - 80}" max="${price + 80}" value="${price}" step="10">
            </label>
            <p class="price-result"><strong data-profit-label>Таза пайда</strong> <output data-try-profit></output></p>
          </div>
        </aside>
      </div>`;
      marketStall(container.querySelector(".market-stall"), stall, index, markets, app);
      if (focus) container.querySelector("h2").focus();
      const form = container.querySelector("form");
      const next = form.querySelector("[data-next]");
      const feedback = form.querySelector(".feedback");
      const priceLab = container.querySelector("[data-price-lab]");
      const slider = priceLab.querySelector("[data-price-slider]");
      function updatePriceLab() {
        const newPrice = slider.valueAsNumber;
        const newProfit = quantity * newPrice - cost;
        priceLab.querySelector("[data-price]").value = app.money(newPrice);
        priceLab.querySelector("[data-profit-label]").textContent = newProfit < 0 ? "Шығын" : "Таза пайда";
        priceLab.querySelector("[data-try-profit]").value = app.money(Math.abs(newProfit));
        slider.setAttribute("aria-valuetext", app.money(newPrice));
      }
      slider.addEventListener("input", updatePriceLab);
      updatePriceLab();
      form.addEventListener("submit", event => {
        event.preventDefault();
        const revenue = quantity * price;
        const profit = revenue - cost;
        const enteredRevenue = form.elements.revenue.valueAsNumber;
        const enteredProfit = form.elements.profit.valueAsNumber;
        const correct = enteredRevenue === revenue && enteredProfit === profit;
        feedback.hidden = false;
        feedback.dataset.tone = correct ? "success" : "error";
        if (correct) {
          feedback.textContent = `Дұрыс! Түсім — ${app.money(revenue)}, таза пайда — ${app.money(profit)}.`;
          form.elements.revenue.readOnly = true;
          form.elements.profit.readOnly = true;
          form.querySelector('[type="submit"]').disabled = true;
          priceLab.hidden = false;
          next.hidden = false;
          next.focus();
        } else {
          feedback.textContent = enteredRevenue !== revenue
            ? "Сатылған зат санын бір дананың бағасына көбейтіп, түсімді қайта есепте."
            : "Таза пайданы табу үшін түсімнен жалпы шығынды шегер.";
        }
      });
      next.addEventListener("click", () => {
        index++;
        if (index < stalls.length) render(true);
        else finish(container, app, "Үш жәрмеңке есебіндегі түсім мен пайданы дұрыс таптың.", () => {
          index = 0;
          render(true);
        });
      });
    }
    render();
  }

  function finish(container, app, message, replay) {
    app.complete();
    container.innerHTML = `<section class="activity-card">
      <h2 class="card-title" tabindex="-1">Тапсырма орындалды!</h2><p>${message}</p>
      <div class="inline-actions">
        <a class="btn primary" href="#map">Ауыл картасы</a>
        <button class="btn secondary" type="button">Қайта орындау</button>
      </div>
    </section>`;
    container.querySelector("button").addEventListener("click", replay);
    container.querySelector("h2").focus();
  }

  Object.assign(window.VillageModules ||= {}, { exchange, workshop });
})();
