(() => {
  'use strict';

  const moneyPuzzles = [
    [[100, 3], [50, 2], [20, 1]],
    [[200, 2], [100, 1], [10, 4]],
    [[500, 1], [50, 3], [5, 4]],
    [[200, 3], [100, 2], [20, 4], [10, 1]],
  ];

  const walletRounds = [
    { item: 'Жапсырма', price: 180, wallets: [[[50, 3], [20, 2]], [[100, 1], [20, 4]], [[50, 2], [20, 3]]] },
    { item: 'Түрлі түсті қарындаш', price: 260, wallets: [[[200, 1], [20, 3]], [[100, 2], [50, 1]], [[100, 2], [50, 2]]] },
    { item: 'Шағын сурет дәптері', price: 370, wallets: [[[200, 1], [50, 3]], [[100, 2], [50, 4]], [[100, 3], [50, 1], [20, 1]]] },
    { item: 'Қағаздан құрастыру жинағы', price: 430, wallets: [[[200, 2], [20, 2]], [[200, 2], [10, 3]], [[100, 3], [50, 2]]] },
  ];

  const walletColors = [
    { title: 'Көк әмиян', symbol: '🔵' },
    { title: 'Жасыл әмиян', symbol: '🟢' },
    { title: 'Қызғылт сары әмиян', symbol: '🟠' },
  ];

  const safetyPuzzles = [
    {
      question: 'Саған «Сыйлық ұттың!» деген хабарлама келді. Жіберуші SMS кодын сұрады. Не істейсің?',
      choices: ['Кодты жіберемін.', 'Хабарламаны сенетін ересекке көрсетемін.', 'Достарымнан да код жіберуін сұраймын.'],
      answer: 1,
      clue: 'Хабарлама күтпеген жерден келді және біреудің жеке кодын сұрап тұр.',
      reason: 'SMS коды аккаунтқа кіруге немесе төлемді растауға қолданылуы мүмкін. Оны құпия сақта.',
    },
    {
      question: 'Мектептің ауласынан банк картасын тауып алдың. Оны кімге бересің?',
      choices: ['Картаны мұғалімге тапсырамын.', 'Картаны өзімде қалдырамын.', 'Суретін сынып чатына жіберемін.'],
      answer: 0,
      clue: 'Картаның бетінде оның иесіне тиесілі деректер бар.',
      reason: 'Мұғалім картаны қауіпсіз тапсыруға көмектеседі. Картадағы деректер жеке ақпаратқа жатады.',
    },
    {
      question: 'Ойындағы бейтаныс адам тегін зат уәде етіп, аккаунт құпиясөзін сұрады. Не істейсің?',
      choices: ['Құпиясөзді бір рет жазып беремін.', 'Құпиясөзімді жазбаймын, шағымдану батырмасын қолданамын.', 'Оған досымның аккаунтын беремін.'],
      answer: 1,
      clue: 'Ойындағы затты сыйлау үшін аккаунттың құпиясөзі қажет болмайды.',
      reason: 'Құпиясөз аккаунтыңды қорғайды. Бейтаныс адамның сұрауын тоқтатып, сенетін ересекке айт.',
    },
    {
      question: 'Сайтта саған ұнаған кітап сатылып жатыр. Сатып алмас бұрын не істеген дұрыс?',
      choices: ['Төлемді бірден жасаймын.', 'Карта дерегін сатушыға чатпен жіберемін.', 'Сайтты және тауардың бағасын ересекпен бірге тексеремін.'],
      answer: 2,
      clue: 'Тауардың бағасына жеткізу ақысы қосылуы мүмкін. Сатушы туралы мәліметті де қара.',
      reason: 'Сенетін ересекпен бірге дүкенді, жеткізу ақысын және жалпы құнын тексер.',
    },
  ];

  const newSafetyPuzzles = [
    {
      question: 'Мессенджерде сыныптасыңның атынан «Қазір 500 теңге аудар» деген хабар келді. Алдымен не істейсің?',
      choices: ['Бірден аударып жіберемін.', 'Сыныптасыма бұрыннан білетін нөмірі арқылы хабарласамын.', 'Ақшаны қайда аударатынын чаттан сұраймын.'],
      answer: 1,
      clue: 'Хабарламаның аты таныс, ал сұрауы күтпеген әрі асығыс.',
      reason: 'Таныс адам болып көрінген хабарламаны оның өзі жібергенін бөлек арна арқылы тексер.',
    },
    {
      question: 'Жарнама «Тегін ойын жүктеу үшін банк картаңды енгіз» дейді. Қай әрекет қауіпсіз?',
      choices: ['Карта нөмірін сынап көремін.', 'Үйдегі біреудің картасын аламын.', 'Жарнаманы жабамын және ойынды ересекпен бірге ресми дүкеннен іздеймін.'],
      answer: 2,
      clue: 'Жарнама тегін нәрсе үшін төлем дерегін сұрап тұр.',
      reason: 'Қолданбаны ресми дүкеннен ересекпен бірге тексеріп, төлем шартын оқы.',
    },
    {
      question: 'Дүкенде біреу «Картаңның PIN кодын дауыстап айт, көмектесемін» деді. Не істейсің?',
      choices: ['Кодты құпия сақтап, сенетін ересекке жүгінемін.', 'Кодты ақырын айтып беремін.', 'Кодты қағазға жазып беремін.'],
      answer: 0,
      clue: 'PIN код картамен жасалатын төлемді қорғайды.',
      reason: 'PIN кодты ешкіммен бөліспе. Төлем кезінде көмек керек болса, сенетін ересекпен ақылдас.',
    },
    {
      question: 'Сатып алған затыңның чегінде сен алмаған бір тауар тұр. Не істеген дұрыс?',
      choices: ['Чекті бірден тастаймын.', 'Чекті сақтап, ересекпен бірге дүкенге түсіндіремін.', 'Келесі сатып алуда ақшамды өзім қайтарып аламын.'],
      answer: 1,
      clue: 'Чек төлемді және сатып алынған тауарларды көрсетеді.',
      reason: 'Чекті сақтасаң, дүкен төлемді тексеріп, қате болса түзете алады.',
    },
  ];

  const safetyStory = {
    message: {
      step: 1,
      title: 'Күтпеген жүлде',
      description: 'Аянға бейтаныс нөмірден хабарлама түсті. Алғашқы қадамды таңда.',
      message: 'Жәрмеңкеден жүлде ұттың! 300 ₸ аударып, SMS-кодты жібер.',
      actions: [
        { label: 'Кодты құпия сақтаймын', next: 'code' },
        { label: 'Жүлдені алдымен тексеремін', next: 'verify' },
        { label: '300 теңгені жіберемін', error: 'Бейтаныс адам сұраған ақшаны аударуға асықпа. Қауіпсіз қадамды таңда.' },
      ],
    },
    code: {
      step: 2,
      title: 'Код қауіпсіз',
      description: 'Аян кодты құпия сақтады. Бейтаныс адам «Кодты тек бір рет сұраймын» деп тағы жазды. Енді не істейсің?',
      actions: [
        { label: 'Кодтың тек жартысын айтамын', error: 'Кодтың ешбір бөлігін бөліспе. Көмектесе алатын адамға жүгін.' },
        { label: 'Хабарламаны сенетін ересекке көрсетемін', next: 'report' },
        { label: 'Кодтың суретін жіберемін', error: 'Суреттен де кодты оқуға болады. Кодты құпия қалдыр.' },
      ],
    },
    verify: {
      step: 2,
      title: 'Жүлдені тексеру',
      description: 'Аян жәрмеңке туралы рас ақпаратты білгісі келеді. Қай жерден тексерген дұрыс?',
      actions: [
        { label: 'Мектептегі мұғалімнен сұраймын', next: 'report' },
        { label: 'Хабарламадағы бейтаныс сілтемені ашамын', error: 'Мәліметті өзің бұрыннан білетін арнадан тексер.' },
        { label: 'Бейтаныс адамға қайта жазамын', error: 'Хабарламаға күмән болса, оны жіберген адамнан бөлек тексер.' },
      ],
    },
    report: {
      step: 3,
      title: 'Хабарламаны тоқтат',
      description: 'Мұғалім мектепте мұндай жүлде болмағанын айтты. Аян енді хабарламамен не істей алады?',
      actions: [
        { label: 'Хабарламаны достарыма таратамын', error: 'Хабарламаны тарату басқаларды да шатастыруы мүмкін. Қауіпсіз әрекетті таңда.' },
        { label: 'Сұраған ақшаны сонда да жіберемін', error: 'Жүлденің жалған екені анықталды. Ақшаны қорғап, хабарламаны тоқтат.' },
        { label: 'Ересектің көмегімен шағымданып, нөмірді бұғаттаймын', next: 'finished' },
      ],
    },
  };

  const transportOptions = [
    { label: 'Автобус', symbol: '🚌', cost: 700 },
    { label: 'Пойыз', symbol: '🚆', cost: 1100 },
    { label: 'Такси', symbol: '🚕', cost: 1600 },
  ];

  const supplyOptions = [
    { label: 'Су мен алма', symbol: '🍎', cost: 400 },
    { label: 'Су мен сэндвич', symbol: '🥪', cost: 650 },
    { label: 'Толық түскі ас', symbol: '🍱', cost: 1000 },
  ];

  const travelDestinations = [
    { id: 'park', title: 'Табиғат саябағы', symbol: '🌳', budget: 1700, ticket: 0 },
    { id: 'museum', title: 'Өлкетану мұражайы', symbol: '🏛️', budget: 2100, ticket: 600 },
    { id: 'fair', title: 'Ғылым көрмесі', symbol: '🔭', budget: 2650, ticket: 850 },
  ];

  const travelEvents = {
    park: {
      title: 'Саябақта жаңбыр жауды',
      description: 'Серуенді жалғастыру үшін бюджетіңе сай жаңбырдан қорғанатын жолды таңда.',
      options: [
        { label: 'Жетекшіден жаңбырлық аламын', cost: 0 },
        { label: 'Қолшатыр жалдаймын', cost: 200 },
        { label: 'Жаңбырлық сатып аламын', cost: 350 },
      ],
    },
    museum: {
      title: 'Келесі экскурсияға уақыт бар',
      description: 'Күткенде бір әрекет таңда. Оның ақысын сапардың қалған ақшасынан есепте.',
      options: [
        { label: 'Тегін шағын көрмені қараймын', cost: 0 },
        { label: 'Дыбысгид жалдаймын', cost: 250 },
        { label: 'Мұражайдың естелік бетбелгісін аламын', cost: 350 },
      ],
    },
    fair: {
      title: 'Көрмеде тәжірибе жасалып жатыр',
      description: 'Тәжірибені тамашалайсың ба, әлде өзің жасап көресің бе? Бюджетіңді тексеріп таңда.',
      options: [
        { label: 'Тегін көрсетілімді тамашалаймын', cost: 0 },
        { label: 'Қағазбен тәжірибе жасаймын', cost: 250 },
        { label: 'Тәжірибе жинағын аламын', cost: 500 },
      ],
    },
  };

  function showFeedback(element, tone, message) {
    element.dataset.tone = tone;
    element.textContent = message;
    element.hidden = false;
  }

  function findStep(app, key, total) {
    const saved = app.get(key, 0);
    return Number.isInteger(saved) && saved >= 0 && saved <= total ? saved : 0;
  }

  function renderPractice(container, app, key, puzzles, labels, drawExercise) {
    const step = findStep(app, key, puzzles.length);
    if (step === puzzles.length) {
      container.innerHTML = `
        <article class="activity-card">
          <div class="eyebrow">${puzzles.length} / ${puzzles.length}</div>
          <h2 class="card-title" tabindex="-1">${labels.done}</h2>
          <p class="muted">${labels.summary}</p>
          <button class="btn secondary" type="button" data-restart>Қайталау</button>
        </article>`;
      container.querySelector('[data-restart]').addEventListener('click', () => {
        app.set(key, 0);
        renderPractice(container, app, key, puzzles, labels, drawExercise);
        container.querySelector('.card-title').focus();
      });
      return;
    }

    container.innerHTML = `
      <div class="activity-grid">
        <article class="activity-card">
          <div class="eyebrow">${labels.step} ${step + 1} / ${puzzles.length}</div>
          <h2 class="card-title" tabindex="-1">${labels.title}</h2>
          <div data-exercise></div>
          <p class="feedback" role="status" hidden></p>
          <button class="btn secondary" type="button" data-next hidden>
            ${step + 1 === puzzles.length ? 'Нәтижені көру' : 'Келесі тапсырма'}
          </button>
        </article>
        <aside class="activity-card activity-aside">
          <h3 class="card-title">${labels.aside}</h3>
          <p class="muted">${labels.hint}</p>
          <p class="muted" data-progress>${step} / ${puzzles.length} орындалды</p>
          <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${puzzles.length}" aria-valuenow="${step}" aria-label="Орындалған тапсырмалар">
            <span style="width:${step / puzzles.length * 100}%"></span>
          </div>
        </aside>
      </div>`;

    const feedback = container.querySelector('.feedback');
    const next = container.querySelector('[data-next]');
    next.addEventListener('click', () => {
      renderPractice(container, app, key, puzzles, labels, drawExercise);
      container.querySelector('.card-title').focus();
    });

    drawExercise(container.querySelector('[data-exercise]'), puzzles[step], (message) => {
      const completed = step + 1;
      app.set(key, completed);
      if (completed === puzzles.length) app.complete();
      showFeedback(feedback, 'success', message);
      const progressBar = container.querySelector('[role="progressbar"]');
      progressBar.setAttribute('aria-valuenow', completed);
      progressBar.firstElementChild.style.width = `${completed / puzzles.length * 100}%`;
      container.querySelector('[data-progress]').textContent = `${completed} / ${puzzles.length} орындалды`;
      next.hidden = false;
      next.focus();
    }, (message) => showFeedback(feedback, 'error', message));
  }

  function money(container, app) {
    const mode = app.get('moneyMode', 'count');
    container.innerHTML = `
      <div class="option-grid" role="group" aria-label="Ақша санау ойындары">
        <button class="option" type="button" data-money-mode="count" aria-pressed="${mode !== 'hunt'}">🪙 Теңге санау</button>
        <button class="option" type="button" data-money-mode="hunt" aria-pressed="${mode === 'hunt'}">🧩 Әмиянды тап</button>
      </div>
      <div data-money-game></div>`;
    container.querySelectorAll('[data-money-mode]').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        app.set('moneyMode', button.dataset.moneyMode);
        money(container, app);
        container.querySelector('[data-money-mode][aria-pressed="true"]').focus();
      });
    });
    const game = container.querySelector('[data-money-game]');
    if (mode === 'hunt') walletHunt(game, app);
    else moneyPractice(game, app);
  }

  function moneyPractice(container, app) {
    renderPractice(container, app, 'moneyProgress', moneyPuzzles, {
      step: 'Есеп',
      title: 'Әмиянда қанша ақша бар?',
      aside: 'Қалай санауға болады?',
      hint: 'Әр топты түртіп, ондағы ақшаны сана. Бір тиынның құнын тиын санына көбейт те, топтарды қос.',
      done: 'Барлық ақшаны санадың!',
      summary: 'Енді әртүрлі құндағы тиындар мен банкноттардың жалпы сомасын таба аласың.',
    }, (exercise, groups, onCorrect, onIncorrect) => {
      const answer = groups.reduce((total, [value, count]) => total + value * count, 0);
      exercise.innerHTML = `
        <div class="option-grid" role="group" aria-label="Санайтын ақша топтары">
          ${groups.map(([value, count], index) => `
            <button class="option" type="button" data-group="${index}" aria-pressed="false">
              <span aria-hidden="true">${value < 500 ? '🪙' : '💵'}</span> ${app.money(value)} × ${count} дана
            </button>
          `).join('')}
        </div>
        <p class="muted" data-counted role="status">Саналғаны 0 / ${groups.length} топ</p>
        <form class="exercise-form">
          <label class="field">Жалпы сома (₸)
            <input type="number" inputmode="numeric" min="0" step="1" required placeholder="Мысалы, 250">
          </label>
          <div class="inline-actions"><button class="btn primary" type="submit">Тексеру</button></div>
        </form>`;

      const form = exercise.querySelector('form');
      const input = form.querySelector('input');
      const groupButtons = exercise.querySelectorAll('[data-group]');
      const counted = new Set();
      groupButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const index = Number(button.dataset.group);
          if (counted.has(index)) counted.delete(index);
          else counted.add(index);
          button.setAttribute('aria-pressed', counted.has(index));
          const parts = [...counted].sort((a, b) => a - b).map((key) => {
            const [value, count] = groups[key];
            return value * count;
          });
          const formula = parts.length ? ` · ${parts.join(' + ')} ₸` : '';
          exercise.querySelector('[data-counted]').textContent = `Саналғаны ${counted.size} / ${groups.length} топ${formula}`;
        });
      });

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (input.valueAsNumber !== answer) {
          onIncorrect('Әр құнды оның санына көбейтіп, шыққан сомаларды тағы бір рет қосып көр.');
          input.focus();
          return;
        }
        input.disabled = true;
        form.querySelector('button').disabled = true;
        groupButtons.forEach((button) => { button.disabled = true; });
        const parts = groups.map(([value, count]) => `${value} × ${count}`).join(' + ');
        onCorrect(`Дұрыс! ${parts} = ${app.money(answer)}.`);
      });
    });
  }

  function walletHunt(container, app) {
    const state = app.get('walletHunt', { index: 0, stars: 0, tried: [] });
    const round = walletRounds[state.index];
    if (!round) {
      container.innerHTML = `
        <article class="activity-card">
          <h2 class="card-title" tabindex="-1">Әмияндарды таптың!</h2>
          <p>Бірінші таңдаудан тапқаның — <strong>${state.stars} / ${walletRounds.length}</strong>.</p>
          <button class="btn secondary" type="button" data-wallet-restart>Тағы ойнау</button>
        </article>`;
      container.querySelector('[data-wallet-restart]').addEventListener('click', () => {
        app.set('walletHunt', { index: 0, stars: 0, tried: [] });
        walletHunt(container, app);
        container.querySelector('.card-title').focus();
      });
      return;
    }

    const totals = round.wallets.map((groups) => groups.reduce((sum, [value, count]) => sum + value * count, 0));
    container.innerHTML = `
      <div class="activity-grid">
        <article class="activity-card">
          <p class="eyebrow">Айналым ${state.index + 1} / ${walletRounds.length}</p>
          <h2 class="card-title" tabindex="-1">${round.item} · ${app.money(round.price)}</h2>
          <p>Тауардың бағасына дәл келетін әмиянды таңда.</p>
          <div class="option-grid" role="group" aria-label="Әмияндар">
            ${round.wallets.map((groups, index) => `
              <button type="button" class="option" data-wallet="${index}" ${state.tried.includes(index) ? 'disabled' : ''}>
                <span aria-hidden="true">${walletColors[index].symbol}</span> ${walletColors[index].title}<br>
                ${groups.map(([value, count]) => `${count} × ${app.money(value)}`).join(' · ')}
                <strong data-wallet-total>${state.tried.includes(index) ? `<br>${app.money(totals[index])}` : ''}</strong>
              </button>`).join('')}
          </div>
          <p class="feedback" role="status" hidden></p>
          <button class="btn secondary" type="button" data-wallet-next hidden>${state.index + 1 === walletRounds.length ? 'Нәтижені көру' : 'Келесі айналым'}</button>
        </article>
        <aside class="activity-card activity-aside">
          <h3 class="card-title">Жұлдыздарың</h3>
          <p><strong data-wallet-stars>${state.stars} / ${walletRounds.length}</strong></p>
          <p class="muted">Әмиянды бірінші таңдаудан тапсаң, бір жұлдыз аласың. Қателессең, өзге әмиянды тексере аласың.</p>
        </aside>
      </div>`;

    const feedback = container.querySelector('.feedback');
    const next = container.querySelector('[data-wallet-next]');
    const buttons = container.querySelectorAll('[data-wallet]');
    next.addEventListener('click', () => {
      walletHunt(container, app);
      container.querySelector('.card-title').focus();
    });
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const index = Number(button.dataset.wallet);
        const total = totals[index];
        const difference = total - round.price;
        button.querySelector('[data-wallet-total]').innerHTML = `<br>${app.money(total)}`;
        if (difference !== 0) {
          state.tried.push(index);
          app.set('walletHunt', state);
          button.disabled = true;
          const detail = difference < 0 ? 'жетіспейді' : 'артық';
          showFeedback(feedback, 'error', `Бұл әмиянда ${app.money(total)} бар. ${app.money(Math.abs(difference))} ${detail}.`);
          container.querySelector('[data-wallet]:not(:disabled)').focus();
          return;
        }
        const stars = state.stars + Number(state.tried.length === 0);
        const completed = state.index + 1;
        app.set('walletHunt', { index: completed, stars, tried: [] });
        if (completed === walletRounds.length) app.complete();
        button.setAttribute('aria-pressed', 'true');
        buttons.forEach((wallet) => { wallet.disabled = true; });
        container.querySelector('[data-wallet-stars]').textContent = `${stars} / ${walletRounds.length}`;
        showFeedback(feedback, 'success', state.tried.length === 0 ? 'Дәл таптың! Бір жұлдыз алдың.' : 'Дәл таптың! Енді келесі әмиянға өт.');
        next.hidden = false;
        next.focus();
      });
    });
  }

  function safety(container, app) {
    const set = app.get('safetySet', 'classic');
    const puzzles = set === 'new' ? newSafetyPuzzles : safetyPuzzles;
    container.innerHTML = `
      <div class="option-grid" role="group" aria-label="Қауіпсіздік оқиғалары">
        <button class="option" type="button" data-safety-set="classic" aria-pressed="${set !== 'new' && set !== 'mission'}">💬 Күнделікті жағдайлар</button>
        <button class="option" type="button" data-safety-set="new" aria-pressed="${set === 'new'}">🔎 Жаңа оқиғалар</button>
        <button class="option" type="button" data-safety-set="mission" aria-pressed="${set === 'mission'}">🛡️ Аянға көмектес</button>
      </div>
      <div data-safety-practice></div>`;

    container.querySelectorAll('[data-safety-set]').forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.safetySet;
        if (selected === set) return;
        app.set('safetySet', selected);
        safety(container, app);
        container.querySelector('[data-safety-set][aria-pressed="true"]').focus();
      });
    });

    const practice = container.querySelector('[data-safety-practice]');
    if (set === 'mission') {
      safetyMission(practice, app);
      return;
    }
    const progressKey = set === 'new' ? 'newSafetyProgress' : 'safetyProgress';
    renderPractice(practice, app, progressKey, puzzles, {
      step: 'Жағдай',
      title: 'Қауіпсіз шешімді таңда',
      aside: 'Жеке деректерді қорға',
      hint: 'Карта деректерін, SMS кодын және құпиясөзді құпия сақта. Күмәндансаң, сенетін ересекпен ақылдас.',
      done: 'Қауіпсіздік тапсырмалары аяқталды!',
      summary: 'Сен банк картасын, құпиясөзді және жеке деректерді қорғаудың жолдарын қарастырдың.',
    }, (exercise, puzzle, onCorrect, onIncorrect) => {
      exercise.innerHTML = `
        <p>${puzzle.question}</p>
        <button type="button" class="btn secondary small" aria-expanded="false" aria-controls="safety-clue" data-clue>Белгіні қарау</button>
        <p class="feedback" data-tone="info" id="safety-clue" hidden>${puzzle.clue}</p>
        <div class="option-grid">
          ${puzzle.choices.map((choice, index) => `
            <button class="option" type="button" value="${index}">${choice}</button>
          `).join('')}
        </div>`;

      const clueButton = exercise.querySelector('[data-clue]');
      const clue = exercise.querySelector('#safety-clue');
      clueButton.addEventListener('click', () => {
        clue.hidden = !clue.hidden;
        clueButton.setAttribute('aria-expanded', !clue.hidden);
        clueButton.textContent = clue.hidden ? 'Белгіні қарау' : 'Белгіні жасыру';
      });

      const choices = exercise.querySelectorAll('button[value]');
      choices.forEach((choice) => {
        choice.addEventListener('click', () => {
          if (Number(choice.value) !== puzzle.answer) {
            onIncorrect('Бұл әрекет жеке деректеріңе немесе ақшаңа қауіп төндіруі мүмкін. Қауіпсіз нұсқаны іздеп көр.');
            return;
          }
          choices.forEach((button) => { button.disabled = true; });
          onCorrect(`Дұрыс! ${puzzle.reason}`);
        });
      });
    });
  }

  function safetyMission(container, app) {
    const saved = app.get('safetyMission', { stage: 'message', approach: '' });
    const approach = saved.approach === 'code' ? 'Кодты құпия сақтадың.' : 'Жүлдені мұғалімнен тексердің.';
    if (saved.stage === 'finished') {
      container.innerHTML = `
        <article class="activity-card">
          <h2 class="card-title" tabindex="-1">Аянның ақшасы мен деректерін қорғадың!</h2>
          <p>${approach} Бейтаныс хабарламаны тоқтатуға көмектестің.</p>
          <button class="btn secondary" type="button" data-story-restart>Басқа жолмен ойнау</button>
        </article>`;
      container.querySelector('[data-story-restart]').addEventListener('click', () => {
        app.set('safetyMission', { stage: 'message', approach: '' });
        safetyMission(container, app);
        container.querySelector('.card-title').focus();
      });
      return;
    }

    const story = Object.hasOwn(safetyStory, saved.stage) ? safetyStory[saved.stage] : safetyStory.message;
    container.innerHTML = `
      <div class="activity-grid">
        <article class="activity-card">
          <p class="eyebrow">Қадам ${story.step} / 3</p>
          <h2 class="card-title" tabindex="-1">${story.title}</h2>
          <p>${story.description}</p>
          ${story.message ? `<blockquote class="feedback" data-tone="info">${story.message}</blockquote>` : ''}
          <div class="option-grid" role="group" aria-label="Оқиғадағы әрекеттер">
            ${story.actions.map((action, index) => `<button type="button" class="option" data-story-action="${index}">${action.label}</button>`).join('')}
          </div>
          <p class="feedback" role="status" hidden></p>
        </article>
        <aside class="activity-card activity-aside">
          <h3 class="card-title">Сенің миссияң</h3>
          <p class="muted">Аянға ақша аудармай тұрып шешім қабылдауға көмектес.</p>
          ${saved.approach ? `<p><strong>✓ ${approach}</strong></p>` : ''}
        </aside>
      </div>`;

    const feedback = container.querySelector('.feedback[role="status"]');
    container.querySelectorAll('[data-story-action]').forEach((button) => {
      button.addEventListener('click', () => {
        const action = story.actions[Number(button.dataset.storyAction)];
        if (action.error) {
          showFeedback(feedback, 'error', action.error);
          return;
        }
        app.set('safetyMission', { stage: action.next, approach: saved.approach || action.next });
        if (action.next === 'finished') app.complete();
        safetyMission(container, app);
        container.querySelector('.card-title').focus();
      });
    });
  }

  function travel(container, app) {
    const destinationId = app.get('travelDestination', 'park');
    const destination = travelDestinations.find((place) => place.id === destinationId) || travelDestinations[0];
    const { id, budget, ticket } = destination;
    const plans = app.get('travelPlans', {});
    const saved = plans[id] || (id === 'park' ? app.get('travelPlan', {}) : {});
    const finished = app.get('travelFinished', []);
    const event = travelEvents[id];
    const eventChoices = app.get('travelEventChoices', {});
    let eventChoice = Number.isInteger(eventChoices[id]) ? eventChoices[id] : -1;

    function renderOptions(name, options, selected) {
      return options.map((option, index) => `
        <label class="option">
          <input type="radio" name="${name}" value="${index}" required ${index === selected ? 'checked' : ''}>
          <span aria-hidden="true">${option.symbol}</span>
          <span>${option.label}</span>
          <strong>${app.money(option.cost)}</strong>
        </label>`).join('');
    }

    container.innerHTML = `
      <div class="option-grid" role="group" aria-label="Саяхат бағыттары">
        ${travelDestinations.map((place) => `
          <button class="option" type="button" data-destination="${place.id}" aria-pressed="${place.id === id}">
            <span aria-hidden="true">${place.symbol}</span> ${place.title}
            <span data-finished ${finished.includes(place.id) ? '' : 'hidden'}> · ✓ Жоспарланды</span>
          </button>`).join('')}
      </div>
      <div class="activity-grid">
        <article class="activity-card">
          <h2 class="card-title">${destination.title}</h2>
          <p class="muted">Көлік пен жолға алатын асыңды таңда. Барлық шығын бюджетке сыйсын.</p>
          <form class="exercise-form">
            <fieldset>
              <legend>Көлік</legend>
              <div class="option-grid">${renderOptions('transport', transportOptions, saved.transport)}</div>
            </fieldset>
            <fieldset>
              <legend>Жолға алатын ас</legend>
              <div class="option-grid">${renderOptions('supplies', supplyOptions, saved.supplies)}</div>
            </fieldset>
            <div class="inline-actions"><button class="btn primary" type="submit">Жоспарды тексеру</button></div>
          </form>
          <p class="feedback" role="status" hidden></p>
          <section class="exercise-form" data-travel-event hidden aria-labelledby="travel-event-heading">
            <h3 id="travel-event-heading" class="card-title">${event.title}</h3>
            <p>${event.description}</p>
            <div class="option-grid" role="group" aria-label="Сапардағы әрекеттер">
              ${event.options.map((option, index) => `
                <button type="button" class="option" data-event-choice="${index}" aria-pressed="false">
                  ${option.label}<br><strong>${option.cost ? app.money(option.cost) : 'Тегін'}</strong>
                </button>`).join('')}
            </div>
            <p class="feedback" data-event-feedback role="status" hidden></p>
          </section>
        </article>
        <aside class="activity-card activity-aside">
          <h3 class="card-title">Сапар бюджеті</h3>
          <dl class="stat-group">
            <div><dt>Бюджет</dt><dd><strong>${app.money(budget)}</strong></dd></div>
            ${ticket ? `<div><dt>Кіру билеті</dt><dd><strong>${app.money(ticket)}</strong></dd></div>` : ''}
            <div data-event-cost hidden><dt>Оқиға шығыны</dt><dd><strong></strong></dd></div>
            <div><dt>Жалпы шығын</dt><dd><strong data-total>${app.money(0)}</strong></dd></div>
            <div><dt data-balance-label>Қалған ақша</dt><dd><strong data-balance>${app.money(budget)}</strong></dd></div>
          </dl>
        </aside>
      </div>`;

    const form = container.querySelector('form');
    const feedback = container.querySelector('.feedback');
    const eventPanel = container.querySelector('[data-travel-event]');
    const eventFeedback = eventPanel.querySelector('[data-event-feedback]');
    const eventCost = container.querySelector('[data-event-cost]');
    const eventButtons = eventPanel.querySelectorAll('[data-event-choice]');
    container.querySelectorAll('[data-destination]').forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.destination;
        if (selected === id) return;
        app.set('travelDestination', selected);
        travel(container, app);
        container.querySelector('[data-destination][aria-pressed="true"]').focus();
      });
    });

    function currentSelection() {
      const transport = form.querySelector('[name="transport"]:checked');
      const supplies = form.querySelector('[name="supplies"]:checked');
      return { transport: transport ? Number(transport.value) : -1, supplies: supplies ? Number(supplies.value) : -1 };
    }

    function updateTotals() {
      const selection = currentSelection();
      const transport = transportOptions[selection.transport];
      const supply = supplyOptions[selection.supplies];
      const base = ticket + (transport?.cost ?? 0) + (supply?.cost ?? 0);
      const available = budget - base;
      const showEvent = Boolean(transport && supply && available >= 0 && finished.includes(id));
      eventPanel.hidden = !showEvent;

      if (showEvent && (event.options[eventChoice]?.cost ?? 0) > available) {
        eventChoice = -1;
        delete eventChoices[id];
        app.set('travelEventChoices', eventChoices);
        showFeedback(eventFeedback, 'info', 'Жаңа жоспарда бұрынғы әрекетке ақша жетпейді. Басқа әрекет таңда.');
      }

      const choice = showEvent ? event.options[eventChoice] : undefined;
      const total = base + (choice?.cost ?? 0);
      const balance = budget - total;
      eventButtons.forEach((button) => button.setAttribute('aria-pressed', choice === event.options[Number(button.dataset.eventChoice)]));
      eventCost.hidden = !choice;
      eventCost.querySelector('strong').textContent = app.money(choice?.cost ?? 0);
      container.querySelector('[data-total]').textContent = app.money(total);
      container.querySelector('[data-balance-label]').textContent = balance < 0 ? 'Жетіспейді' : 'Қалған ақша';
      container.querySelector('[data-balance]').textContent = app.money(Math.abs(balance));
      return { available, balance };
    }

    form.addEventListener('change', () => {
      app.set('travelPlans', { ...plans, [id]: currentSelection() });
      eventFeedback.hidden = true;
      updateTotals();
      feedback.hidden = true;
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { available } = updateTotals();
      if (available < 0) {
        showFeedback(feedback, 'error', `Бюджеттен ${app.money(Math.abs(available))} асып кеттің. Бағасы төмен нұсқаны таңда.`);
        return;
      }
      app.complete();
      if (!finished.includes(id)) {
        finished.push(id);
        app.set('travelFinished', finished);
        container.querySelector('[data-destination][aria-pressed="true"] [data-finished]').hidden = false;
      }
      const { balance } = updateTotals();
      showFeedback(feedback, 'success', balance ? `Жоспар бюджетке сай. ${app.money(balance)} қалады.` : 'Жоспар бюджетке дәл келді.');
    });

    eventButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const index = Number(button.dataset.eventChoice);
        const option = event.options[index];
        const { available } = updateTotals();
        if (option.cost > available) {
          showFeedback(eventFeedback, 'error', `Бұл әрекетке ${app.money(option.cost - available)} жетпейді. Бағасы төмен әрекетті байқап көр.`);
          return;
        }
        eventChoice = index;
        eventChoices[id] = index;
        app.set('travelEventChoices', eventChoices);
        const { balance } = updateTotals();
        feedback.hidden = true;
        showFeedback(eventFeedback, 'success', `Әрекет жоспарыңа қосылды. ${app.money(balance)} қалады.`);
      });
    });

    updateTotals();
  }

  Object.assign(window.VillageModules ||= {}, { money, travel, safety });
})();
