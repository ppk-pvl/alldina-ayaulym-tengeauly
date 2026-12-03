(() => {
  const categories = ['Қажеттілік', 'Қалау', 'Жинақ'];
  const scenarioIcons = ['📒', '🖊️', '🚲', '🥾', '🧸', '🥣', '📚', '🥛', '🚌'];
  const coinValues = [10, 20, 50, 100, 200, 500];
  const decisions = [
    ['Мектеп дәптерің бітіп қалды. Ертеңгі сабаққа жаңа дәптер керек.', 0, 'Жаңа дәптер болмаса, ертеңгі сабақта тапсырмаңды қайда жазасың?', 'Дәптер сабаққа қажет, сондықтан бұл — қажеттілік.'],
    ['Үйде жазатын қаламың бар. Дүкендегі жылтырақ қалам да ұнап қалды.', 1, 'Жылтырақ қаламмен істейтін жұмысты үйдегі қаламмен де істей аласың ба?', 'Қолыңдағы қаламмен жаза аласың. Жылтырақ қалам — қалау.'],
    ['Жазда велосипед алғың келеді. Бүгін 200 теңгені арнайы қорапқа салдың.', 2, '200 теңге бүгін жұмсалды ма, әлде жазға дейін сақтала ма?', 'Ақшаны кейінгі мақсатқа бөлу — жинақ.'],
    ['Қысқы аяқ киімің тар болып қалды. Аяз басталмай тұрып өлшемі сай аяқ киім керек.', 0, 'Аязда аяғың тоңбауы үшін қандай аяқ киім киесің?', 'Жылы әрі шақ аяқ киім қыста қажет.'],
    ['Ойыншығың әлі бүтін. Дүкендегі жаңа ойыншық саған ұнады.', 1, 'Жаңасын алуды кейінге қалдырсаң, қазір немен ойнай аласың?', 'Ойыншықты қазір алмасаң да болады. Бұл — қалау.'],
    ['Түскі асқа үйден тамақ ала алмадың. Мектеп асханасынан бір табақ тамақ алдың.', 0, 'Түскі ас саған оқу мен ойнауға қалай көмектеседі?', 'Күнделікті тамақ — қажеттілік.'],
    ['Алғың келген кітапқа тағы 300 теңге жетпейді. Бүгін сыйлыққа алған ақшаңның бір бөлігін соған бөлдің.', 2, 'Сыйлық ақшасының бұл бөлігін қашан және не үшін жұмсайсың?', 'Кейін кітап сатып алуға бөлген ақшаң — жинақ.'],
    ['Үйдегі стақаның бүтін. Дүкендегі сүйікті кейіпкерің бейнеленген стақанды көрдің.', 1, 'Кәдімгі стақанды күнделікті қолдана беруге бола ма?', 'Сусын ішуге стақаның бар. Суретті стақан — қалау.'],
    ['Келесі айда экскурсияға бару үшін әр апта сайын ақша бөліп жүрсің.', 2, 'Ақшаны апта сайын бөлгенде ол қандай мақсатқа жиналады?', 'Алдағы сапарға алдын ала жиналған ақша — жинақ.'],
  ].map(([prompt, answer, hint, explanation], index) => ({ prompt, answer, hint, explanation, choices: categories, icon: scenarioIcons[index] }));

  const diagnosticTopics = ['Ақшаны есептеу', 'Қажеттілік пен жинақ', 'Баға мен бюджет'];

  const diagnostic = [
    {
      prompt: 'Сенде 200 теңгелік екі тиын және 100 теңгелік бір тиын бар. Барлығы қанша?',
      choices: ['300 ₸', '400 ₸', '500 ₸'], answer: 2, topic: diagnosticTopics[0], coins: true,
      explanation: '200 + 200 + 100 = 500 теңге.',
    },
    {
      prompt: '240 теңгелік қарындашты алу үшін 500 теңге бердің. Қайтарым қанша?',
      choices: ['260 ₸', '240 ₸', '340 ₸'], answer: 0, topic: diagnosticTopics[0], coins: true,
      explanation: 'Қайтарым 500 − 240 = 260 теңге болады.',
    },
    {
      prompt: 'Су құятын бөтелкең жоғалды, ал күнде жаттығуға су алып барасың. Алдымен қайсын алған жөн?',
      choices: ['Жапсырма', 'Су құятын бөтелке', 'Кәмпит'], answer: 1, topic: diagnosticTopics[1],
      explanation: 'Бөтелке күнделікті жаттығуға су алып бару үшін қажет.',
    },
    {
      prompt: 'Бояу жинағына 1 000 теңге керек. Сен 700 теңге жинадың. Тағы қанша жинау керек?',
      choices: ['200 ₸', '700 ₸', '300 ₸'], answer: 2, topic: diagnosticTopics[1], coins: true,
      explanation: '1 000 − 700 = 300 теңге жетпейді.',
    },
    {
      prompt: 'Бірдей өшіргіш бір дүкенде 180, ал екіншісінде 150 теңге. Арзанын алсаң, қанша үнемдейсің?',
      choices: ['30 ₸', '50 ₸', '150 ₸'], answer: 0, topic: diagnosticTopics[2], coins: true,
      explanation: 'Бағалардың айырмасы 180 − 150 = 30 теңге.',
    },
    {
      prompt: 'Саған 900 теңге берді. Жолға 400, ал асқа 350 теңге керек. Ойыншыққа қанша қалады?',
      choices: ['250 ₸', '150 ₸', '550 ₸'], answer: 1, topic: diagnosticTopics[2], coins: true,
      explanation: 'Жол мен асқа 750 теңге жұмсалады. 900 − 750 = 150 теңге қалады.',
    },
  ];

  const tournamentRounds = [
    [
      ['200 теңгелік үш тиынның жалпы құны қанша?', ['600 ₸', '500 ₸', '300 ₸'], 0, '200 + 200 + 200 = 600 теңге.'],
      ['130 теңгелік тоқаш пен 170 теңгелік айран алдың. Барлығы қанша?', ['200 ₸', '280 ₸', '300 ₸'], 2, '130 + 170 = 300 теңге.'],
      ['1 000 теңгеден 800 теңгелік кітапқа төлесең, қайтарым қанша?', ['100 ₸', '200 ₸', '300 ₸'], 1, '1 000 − 800 = 200 теңге.'],
      ['Бір өшіргіш 90 теңге. Екі өшіргіш қанша тұрады?', ['180 ₸', '190 ₸', '200 ₸'], 0, '90 + 90 = 180 теңге.'],
    ],
    [
      ['Бірдей екі дәптердің бағасы 230 және 280 теңге. Арзанырақ дәптерді алсаң, қанша үнемдейсің?', ['40 ₸', '50 ₸', '60 ₸'], 1, '280 − 230 = 50 теңге.'],
      ['Құрастырғышқа 2 000 теңге керек. Үш аптада апта сайын 500 теңгеден жинадың. Тағы қанша қажет?', ['1 000 ₸', '250 ₸', '500 ₸'], 2, 'Үш аптада 1 500 теңге жиналды. 2 000 − 1 500 = 500 теңге.'],
      ['Сенде 1 200 теңге бар. Азық-түлікке 850 теңге жұмсадың. Қанша қалды?', ['350 ₸', '250 ₸', '450 ₸'], 0, '1 200 − 850 = 350 теңге.'],
      ['Досыңның қаражаты 700 теңге. Жолақысы 300, ал тамағы 250 теңге. Қаншасын жинаққа сала алады?', ['100 ₸', '150 ₸', '200 ₸'], 1, '700 − 300 − 250 = 150 теңге.'],
    ],
    [
      ['Кітап 1 500 теңге тұрады. Оған 300 теңге жеңілдік берілді. Жеңілдіктен кейінгі баға қанша?', ['1 200 ₸', '1 300 ₸', '1 800 ₸'], 0, '1 500 − 300 = 1 200 теңге.'],
      ['2 000 теңгеден 900 теңгені тамаққа, 450 теңгені жолға және 400 теңгені жинаққа бөлдің. Қанша ақша бөлінбей қалды?', ['150 ₸', '200 ₸', '250 ₸'], 2, '900 + 450 + 400 = 1 750. Қалғаны 250 теңге.'],
      ['1 800 теңгелік допқа 600 теңге жинадың. Апта сайын 300 теңге қоссаң, жетпеген соманы неше аптада жинайсың?', ['3 аптада', '4 аптада', '6 аптада'], 1, '1 200 теңге жетпейді. 300 теңгеден төрт рет жинасаң, 1 200 теңге болады.'],
      ['900 теңгеге екі түрлі ас алуға болады. Біріншісі 240 теңге, екіншісі одан 160 теңгеге қымбат. Екі астан кейін қанша қалады?', ['260 ₸', '340 ₸', '500 ₸'], 0, 'Екінші ас 400 теңге, екі ас 640 теңге. 900 − 640 = 260 теңге.'],
    ],
  ].map(round => round.map(([prompt, choices, answer, explanation]) => ({ prompt, choices, answer, explanation })));

  const receiptSets = [
    {
      pairs: [[['🍞', 'Нан', 180], ['🥛', 'Сүт', 250]], [['📒', 'Дәптер', 240], ['✏️', 'Қарындаш', 120]], [['🍎', 'Алма', 140], ['🍪', 'Печенье', 210]]],
      notes: [150, 100, 70, 140],
    },
    {
      pairs: [[['🍞', 'Нан', 160], ['🍏', 'Алма', 130]], [['🥛', 'Сүт', 250], ['🍌', 'Банан', 180]], [['📒', 'Дәптер', 320], ['✏️', 'Қарындаш', 100]]],
      notes: [80, 120, 210, 70],
    },
    {
      pairs: [[['🍇', 'Жүзім', 180], ['🍎', 'Алма', 160]], [['🥛', 'Сүт', 280], ['🍞', 'Нан', 150]], [['📒', 'Дәптер', 260], ['✏️', 'Қарындаш', 150]]],
      notes: [140, 90, 70, 160],
    },
    {
      pairs: [[['🧃', 'Шырын', 260], ['🍪', 'Печенье', 190]], [['🍎', 'Алма', 150], ['🍐', 'Алмұрт', 230]], [['📒', 'Дәптер', 250], ['✏️', 'Қарындаш', 100]]],
      notes: [120, 150, 80, 50],
    },
  ];

  function progress(value, total, label) {
    return `<div class="progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${value}">
      <span style="width: ${value / total * 100}%"></span>
    </div>`;
  }

  function choicesFor(question, selection, removedChoice = null) {
    const answered = selection !== null;
    return `<div class="option-grid" role="group" aria-label="Жауап нұсқалары">
      ${question.choices.map((choice, index) => index === removedChoice ? '' : `<button class="option${question.icon ? ' classroom-bin' : ''}" type="button" data-choice="${index}"${answered ? ` aria-pressed="${index === selection}" disabled` : ''}>${choice}</button>`).join('')}
    </div>`;
  }

  function feedbackFor(question, selection, reward = '') {
    if (selection === null) return '';
    const correct = selection === question.answer;
    const result = correct ? `Дұрыс!${reward ? ` ${reward}` : ''}` : `Дұрыс жауап — ${question.choices[question.answer]}.`;
    return `<p class="feedback" data-tone="${correct ? 'success' : 'error'}" tabindex="-1" data-feedback>
      <strong>${result}</strong> ${question.explanation}
    </p>`;
  }

  function focusAfterRender(container, selector) {
    container.querySelector(selector)?.focus({ preventScroll: true });
  }

  function enableScenarioDrag(container, submit) {
    const card = container.querySelector('[data-scenario-card][draggable="true"]');
    if (!card) return;

    const bins = [...container.querySelectorAll('.classroom-bin')];
    let dragging = false;
    function endDrag() {
      dragging = false;
      card.classList.remove('is-dragging');
      bins.forEach(bin => bin.classList.remove('is-drop-target'));
    }

    card.addEventListener('dragstart', event => {
      dragging = true;
      event.dataTransfer.setData('text/plain', card.querySelector('h2').textContent);
      event.dataTransfer.effectAllowed = 'move';
      card.classList.add('is-dragging');
    });
    card.addEventListener('dragend', endDrag);

    bins.forEach(bin => {
      bin.addEventListener('dragover', event => {
        if (!dragging) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        bin.classList.add('is-drop-target');
      });
      bin.addEventListener('dragleave', () => bin.classList.remove('is-drop-target'));
      bin.addEventListener('drop', event => {
        if (!dragging) return;
        event.preventDefault();
        endDrag();
        submit(Number(bin.dataset.choice));
      });
    });
  }

  function mountCoinTray(tray, app) {
    const counts = Array(coinValues.length).fill(0);
    const total = tray.querySelector('[data-coin-total]');
    const clear = tray.querySelector('[data-coin-clear]');
    const amounts = [...tray.querySelectorAll('[data-coin-count]')];
    const removeButtons = [...tray.querySelectorAll('[data-coin-remove]')];

    function update() {
      let sum = 0;
      counts.forEach((count, index) => {
        sum += count * coinValues[index];
        amounts[index].textContent = `× ${count}`;
        removeButtons[index].disabled = count === 0;
      });
      total.textContent = app.money(sum);
      clear.disabled = sum === 0;
    }

    tray.addEventListener('click', event => {
      const action = event.target.closest('button');
      if (!action || action.disabled) return;
      if (action === clear) {
        counts.fill(0);
        focusAfterRender(tray, '[data-coin-add="0"]');
      } else if (action.hasAttribute('data-coin-add')) {
        counts[Number(action.dataset.coinAdd)]++;
      } else if (action.hasAttribute('data-coin-remove')) {
        const index = Number(action.dataset.coinRemove);
        counts[index]--;
        if (!counts[index]) focusAfterRender(tray, `[data-coin-add="${index}"]`);
      }
      update();
    });
    update();
  }

  function coinTrayMarkup(app) {
    return `<details class="classroom-workboard" data-coin-tray>
      <summary>Тиын үстелі</summary>
      <p class="muted">Тиынды басып үстелге қос. Алу үшін «−» батырмасын бас.</p>
      <div class="classroom-coin-grid">
        ${coinValues.map((value, index) => `<div class="classroom-coin-stack">
          <button class="classroom-coin" type="button" aria-label="${value} теңге қосу" data-coin-add="${index}">${value}</button>
          <span class="classroom-coin-count" data-coin-count></span>
          <button class="classroom-coin-remove" type="button" aria-label="${value} теңгені үстелден алу" data-coin-remove="${index}">−</button>
        </div>`).join('')}
      </div>
      <div class="classroom-coin-total"><span>Үстелде <strong role="status" data-coin-total>${app.money(0)}</strong></span>
        <button type="button" class="btn secondary small" data-coin-clear>Үстелді босату</button>
      </div>
    </details>`;
  }

  function answerReview(questions, answers) {
    return `<details class="feedback" data-tone="info" data-review>
      <summary>Жауаптарды талдау</summary>
      <ol>
        ${questions.map((question, index) => {
          const selection = answers[index];
          const correct = question.answer === selection;
          const outcome = correct ? 'Дұрыс' : 'Қайталап көр';
          return `<li>
            <p><strong>${outcome}.</strong> ${question.prompt}</p>
            <p>Таңдаған жауабың — ${question.choices[selection]}.</p>
            ${correct ? '' : `<p>Дұрыс жауап — ${question.choices[question.answer]}.</p>`}
            <p>${question.explanation}</p>
          </li>`;
        }).join('')}
      </ol>
    </details>`;
  }

  function topicsSummary(questions, answers) {
    const results = new Map();
    questions.forEach((question, index) => {
      const result = results.get(question.topic) || { correct: 0, total: 0 };
      result.total++;
      if (answers[index] === question.answer) result.correct++;
      results.set(question.topic, result);
    });

    return `<h2 class="card-title">Тақырыптар бойынша нәтиже</h2>
      <p class="muted">Әр тақырыптағы дұрыс жауап саны.</p>
      <ul class="classroom-scores" data-topic-scores>
        ${Array.from(results, ([topic, result]) => `<li><span>${topic}</span><strong>${result.correct} / ${result.total}</strong></li>`).join('')}
      </ul>`;
  }

  function mountQuiz(container, app, questions, { item, aside, practiceMisses = false, review = false }) {
    let run = questions;
    let position = 0;
    let answers = [];

    function render() {
      const finished = position === run.length;
      const question = run[position];
      const selection = answers[position] ?? null;
      const missed = finished ? run.filter((entry, index) => entry.answer !== answers[index]) : [];
      const nextLabel = position === run.length - 1 ? 'Нәтижені көру' : 'Келесі тапсырма';

      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          ${finished ? `
            <h2 class="card-title" tabindex="-1" data-stage>${run === questions ? 'Тапсырманы аяқтадың!' : 'Қайталауды аяқтадың!'}</h2>
            <p class="feedback" data-tone="success">Дұрыс жауап саны — ${run.length - missed.length} / ${run.length}.</p>
            ${review ? answerReview(run, answers) : ''}
            <div class="inline-actions">
              ${practiceMisses && missed.length ? `<button type="button" class="btn primary" data-practice>Қате жауаптарды қайталау (${missed.length})</button>` : ''}
              <button type="button" class="btn secondary" data-restart>${run === questions ? 'Қайта өту' : 'Барлық тапсырманы қайталау'}</button>
            </div>
          ` : `
            <p class="eyebrow">${run === questions ? item : 'Қайталау'} ${position + 1} / ${run.length}</p>
            ${question.icon ? `
              <div class="classroom-scenario-card" data-scenario-card ${selection === null ? 'draggable="true"' : ''}>
                <span class="classroom-scenario-icon" aria-hidden="true">${question.icon}</span>
                <h2 class="card-title" tabindex="-1" data-stage>${question.prompt}</h2>
              </div>
              ${selection === null ? '<p class="muted classroom-drag-help">Картаны тиісті санатқа сүйре немесе санат батырмасын бас.</p>' : ''}
            ` : `<h2 class="card-title" tabindex="-1" data-stage>${question.prompt}</h2>`}
            ${question.hint && selection === null ? `<details class="feedback" data-tone="info" data-clue><summary>Ойлануға көмек</summary><p>${question.hint}</p></details>` : ''}
            ${question.coins && selection === null ? coinTrayMarkup(app) : ''}
            ${choicesFor(question, selection)}
            ${feedbackFor(question, selection)}
            ${selection === null ? '' : `<div class="inline-actions"><button type="button" class="btn primary" data-next>${nextLabel}</button></div>`}
          `}
        </section>
        <aside class="activity-aside">
          ${finished && review ? topicsSummary(run, answers) : `
            <h2 class="card-title">Орындалуы</h2>
            <p class="muted">${answers.length} / ${run.length} тапсырма</p>
            ${progress(answers.length, run.length, 'Тапсырмалардың орындалуы')}
            ${aside}
          `}
        </aside>
      </div>`;

      function submit(choice) {
        answers[position] = choice;
        render();
        focusAfterRender(container, '[data-feedback]');
      }

      container.querySelectorAll('[data-choice]:not(:disabled)').forEach(button => {
        button.onclick = () => submit(Number(button.dataset.choice));
      });
      enableScenarioDrag(container, submit);

      const tray = container.querySelector('[data-coin-tray]');
      if (tray) mountCoinTray(tray, app);

      const next = container.querySelector('[data-next]');
      if (next) next.onclick = () => {
        position++;
        render();
        if (run === questions && position === questions.length) app.complete();
        focusAfterRender(container, '[data-stage]');
      };

      const practice = container.querySelector('[data-practice]');
      if (practice) practice.onclick = () => restartQuiz(missed);
      const restart = container.querySelector('[data-restart]');
      if (restart) restart.onclick = () => restartQuiz(questions);
    }

    function restartQuiz(nextQuestions) {
      run = nextQuestions;
      position = 0;
      answers = [];
      render();
      focusAfterRender(container, '[data-stage]');
    }

    render();
  }

  function mountReceiptBonus(container, app, teams, returnToTournament) {
    const paid = 500;
    const scores = [];
    let teamIndex = 0;
    let active = -1;
    let matched = [];
    let lastChecked = -1;

    function correctChange(items) {
      return paid - items.reduce((sum, [, , price]) => sum + price, 0);
    }

    function turn() {
      const { pairs, notes } = receiptSets[teamIndex];
      const finished = pairs.every((_, index) => Boolean(matched[index]));
      const last = matched[lastChecked];

      container.innerHTML = `<section class="activity-card classroom-receipts">
        <p class="eyebrow">Қосымша ойын · ${teamIndex + 1}-команда / ${teams.length}</p>
        <h2 class="card-title" tabindex="-1" data-stage>Түбіртек эстафетасы</h2>
        <p><strong>${app.escape(teams[teamIndex].name)}</strong> командасы, түбіртекті таңдап, оған сәйкес қайтарым қағазын бас.</p>
        <p class="muted">Әр сатып алушы ${app.money(paid)} төледі. Бір қағаз артық.</p>
        <div class="classroom-receipt-grid" role="group" aria-label="Түбіртектер">
          ${pairs.map((items, index) => {
            const match = matched[index];
            return `<button type="button" class="option classroom-receipt" data-receipt="${index}" aria-pressed="${index === active}"${match ? ' disabled' : ''}>
              <strong>Түбіртек ${index + 1}</strong>
              ${items.map(([icon, name, price]) => `<span><span aria-hidden="true">${icon}</span> ${name} · ${app.money(price)}</span>`).join('')}
              ${match ? `<span class="classroom-pair-result" data-tone="${match.correct ? 'success' : 'error'}">${match.correct ? '✓ Дұрыс' : 'Қайта есептеп көр'} · ${app.money(match.value)}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        <h3>Қайтарым қағаздары</h3>
        <div class="option-grid classroom-note-grid" role="group" aria-label="Қайтарым нұсқалары">
          ${notes.map(note => {
            const paired = matched.some(match => match?.value === note && match.correct);
            return `<button type="button" class="option classroom-change-note" data-receipt-note="${note}"${paired || active < 0 ? ' disabled' : ''}>${app.money(note)}</button>`;
          }).join('')}
        </div>
        ${last ? `<p class="feedback" data-tone="${last.correct ? 'success' : 'error'}" tabindex="-1" data-receipt-feedback>
          <strong>${last.correct ? 'Жұбы дұрыс!' : 'Бұл қағаз сәйкес келмейді.'}</strong>
          ${lastChecked + 1}-түбіртектің қайтарымы — ${app.money(correctChange(pairs[lastChecked]))}.
        </p>` : ''}
        ${finished ? `<div class="inline-actions"><button type="button" class="btn primary" data-receipt-next>${teamIndex === teams.length - 1 ? 'Эстафета нәтижесі' : 'Келесі команда'}</button></div>` : ''}
        <div class="inline-actions"><button type="button" class="btn secondary small" data-receipt-back>Турнир нәтижесіне оралу</button></div>
      </section>`;

      container.querySelectorAll('[data-receipt]:not(:disabled)').forEach(button => {
        button.onclick = () => {
          active = Number(button.dataset.receipt);
          turn();
          container.querySelector('[data-receipt-note]:not(:disabled)')?.focus();
        };
      });
      container.querySelectorAll('[data-receipt-note]:not(:disabled)').forEach(button => {
        button.onclick = () => {
          const value = Number(button.dataset.receiptNote);
          matched[active] = { value, correct: value === correctChange(pairs[active]) };
          lastChecked = active;
          active = -1;
          turn();
          container.querySelector('[data-receipt-feedback]')?.focus();
        };
      });
      const next = container.querySelector('[data-receipt-next]');
      if (next) next.onclick = () => {
        scores.push(matched.filter(match => match.correct).length);
        teamIndex++;
        matched = [];
        lastChecked = -1;
        if (teamIndex === teams.length) result();
        else turn();
        focusAfterRender(container, '[data-stage]');
      };
      container.querySelector('[data-receipt-back]').onclick = returnToTournament;
    }

    function result() {
      const best = Math.max(...scores);
      const leaders = teams.filter((_, index) => scores[index] === best).map(team => app.escape(team.name));
      const outcome = leaders.length === 1 ? `${leaders[0]} эстафетада алда!` : `${leaders.join(', ')} тең нәтиже көрсетті.`;
      container.innerHTML = `<section class="activity-card classroom-receipts">
        <h2 class="card-title" tabindex="-1" data-stage>Эстафета нәтижесі</h2>
        <p class="feedback" data-tone="success">${outcome}</p>
        <ul class="classroom-scores" data-receipt-scores>
          ${teams.map((team, index) => `<li><span>${app.escape(team.name)}</span> <strong>${scores[index]} / 3 жұп</strong></li>`).join('')}
        </ul>
        <div class="inline-actions"><button type="button" class="btn secondary" data-receipt-back>Турнир нәтижесіне оралу</button></div>
      </section>`;
      container.querySelector('[data-receipt-back]').onclick = returnToTournament;
    }

    turn();
    focusAfterRender(container, '[data-stage]');
  }

  function mountTournament(container, app) {
    const defaults = ['Тапқырлар', 'Зеректер', 'Алғырлар', 'Білгірлер'];
    let names = [...defaults];
    let teamCount = 2;
    let teams = [];
    let turn = 0;
    let selection = null;
    let removedChoice = null;

    function renderSetup() {
      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          <h2 class="card-title" tabindex="-1" data-stage>Командаларды тіркеу</h2>
          <form data-setup>
            <label class="field">Команда саны
              <select name="count" data-team-count>
                ${[2, 3, 4].map(count => `<option value="${count}"${count === teamCount ? ' selected' : ''}>${count} команда</option>`).join('')}
              </select>
            </label>
            ${names.slice(0, teamCount).map((name, i) => `<label class="field">${i + 1}-команданың атауы
              <input type="text" name="team-${i}" value="${app.escape(name)}" maxlength="24" required>
            </label>`).join('')}
            <p class="feedback" data-tone="error" role="status" data-setup-error hidden></p>
            <div class="inline-actions"><button class="btn primary" type="submit">Турнирді бастау</button></div>
          </form>
        </section>
        <aside class="activity-aside">
          <h2 class="card-title">Ойын тәртібі</h2>
          <p>Турнир осы құрылғыда өтеді. Әр айналымда әр команда өз кезегінде бір сұраққа жауап береді.</p>
          <ol>
            <li>Дұрыс жауапқа 100 ұпай беріледі.</li>
            <li>Дұрыс жауапқа 200 ұпай беріледі.</li>
            <li>Дұрыс жауапқа 300 ұпай беріледі.</li>
          </ol>
          <p>Әр команда ойын бойы бір рет көмек қолданып, бір қате жауап нұсқасын алып тастай алады.</p>
          <p class="muted">Үш айналымнан кейін ұпайы ең көп команда жеңеді.</p>
        </aside>
      </div>`;

      const form = container.querySelector('[data-setup]');
      function captureNames() {
        const formData = new FormData(form);
        for (let i = 0; i < teamCount; i++) names[i] = formData.get(`team-${i}`).trim();
      }

      const countField = container.querySelector('[data-team-count]');
      countField.onchange = () => {
        captureNames();
        teamCount = Number(countField.value);
        renderSetup();
        focusAfterRender(container, '[data-team-count]');
      };

      form.onsubmit = event => {
        event.preventDefault();
        captureNames();
        const activeNames = names.slice(0, teamCount);
        const error = container.querySelector('[data-setup-error]');
        if (activeNames.some(name => name.length === 0)) {
          error.textContent = 'Әр командаға атау енгіз.';
          error.hidden = false;
          return;
        }
        if (new Set(activeNames.map(name => name.toLocaleLowerCase('kk-KZ'))).size !== teamCount) {
          error.textContent = 'Командаларға әртүрлі атау бер.';
          error.hidden = false;
          return;
        }
        teams = activeNames.map(name => ({ name, score: 0, usedHelp: false }));
        turn = 0;
        selection = null;
        removedChoice = null;
        renderRound();
        focusAfterRender(container, '[data-stage]');
      };
    }

    function scoreboard(activeTeam = -1) {
      return `<aside class="activity-aside">
        <h2 class="card-title">Команда ұпайлары</h2>
        <ul class="classroom-scores">
          ${teams.map((team, i) => `<li${i === activeTeam ? ' aria-current="true"' : ''}>
            <span>${app.escape(team.name)}${i === activeTeam ? ' · Кезекте' : ''}</span> <strong>${team.score} ұпай</strong>
          </li>`).join('')}
        </ul>
      </aside>`;
    }

    function renderRound() {
      const total = teamCount * tournamentRounds.length;
      const roundIndex = Math.floor(turn / teamCount);
      const teamIndex = turn % teamCount;
      const team = teams[teamIndex];
      const question = tournamentRounds[roundIndex][teamIndex];
      const points = (roundIndex + 1) * 100;

      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          <p class="eyebrow">${roundIndex + 1}-айналым / ${tournamentRounds.length} · ${points} ұпай</p>
          <p><strong>${app.escape(team.name)}</strong> командасының кезегі</p>
          <h2 class="card-title" tabindex="-1" data-stage>${question.prompt}</h2>
          ${removedChoice !== null && selection === null ? '<p class="feedback" data-tone="info" tabindex="-1" data-help-status>Бір қате нұсқа алынып тасталды. Қалған екі жауаптың бірін таңда.</p>' : ''}
          ${choicesFor(question, selection, removedChoice)}
          ${feedbackFor(question, selection, `+${points} ұпай.`)}
          ${selection === null ? `
            ${team.usedHelp ? '' : '<div class="inline-actions"><button type="button" class="btn secondary small" data-team-help>Бір қате нұсқаны алып тастау</button></div>'}
          ` : `<div class="inline-actions"><button class="btn primary" type="button" data-next>${turn === total - 1 ? 'Нәтижені көру' : 'Келесі кезек'}</button></div>`}
        </section>
        ${scoreboard(teamIndex)}
      </div>`;

      container.querySelectorAll('[data-choice]').forEach(button => {
        button.onclick = () => {
          selection = Number(button.dataset.choice);
          if (selection === question.answer) team.score += points;
          renderRound();
          focusAfterRender(container, '[data-feedback]');
        };
      });

      const help = container.querySelector('[data-team-help]');
      if (help) help.onclick = () => {
        const wrongChoices = question.choices.map((_, index) => index).filter(index => index !== question.answer);
        removedChoice = wrongChoices[Math.floor(Math.random() * wrongChoices.length)];
        team.usedHelp = true;
        renderRound();
        focusAfterRender(container, '[data-help-status]');
      };

      const next = container.querySelector('[data-next]');
      if (next) next.onclick = () => {
        turn++;
        selection = null;
        removedChoice = null;
        if (turn === total) {
          renderResults();
          app.complete();
        } else {
          renderRound();
        }
        focusAfterRender(container, '[data-stage]');
      };
    }

    function renderResults() {
      const highScore = Math.max(...teams.map(team => team.score));
      const leaders = teams.filter(team => team.score === highScore);
      const leaderNames = leaders.map(team => app.escape(team.name)).join(', ');
      const result = leaders.length === 1 ? `${leaderNames} командасы жеңді!` : `${leaderNames} тең нәтиже көрсетті.`;

      container.innerHTML = `<div class="activity-grid">
        <section class="activity-card">
          <h2 class="card-title" tabindex="-1" data-stage>Турнир аяқталды</h2>
          <p class="feedback" data-tone="success"><strong>${result}</strong> Ең жоғары нәтиже — ${highScore} ұпай.</p>
          <div class="inline-actions">
            <button class="btn primary" type="button" data-receipt-bonus>Түбіртек эстафетасын ойнау</button>
            <button class="btn secondary" type="button" data-restart>Жаңа турнир</button>
          </div>
        </section>
        ${scoreboard()}
      </div>`;

      container.querySelector('[data-receipt-bonus]').onclick = () => mountReceiptBonus(container, app, teams, () => {
        renderResults();
        focusAfterRender(container, '[data-receipt-bonus]');
      });
      container.querySelector('[data-restart]').onclick = () => {
        renderSetup();
        focusAfterRender(container, '[data-stage]');
      };
    }

    renderSetup();
  }

  Object.assign(window.VillageModules ||= {}, {
    decisions(container, app) {
      mountQuiz(container, app, decisions, {
        item: 'Жағдай',
        practiceMisses: true,
        aside: `<dl>
          <dt><strong>Қажеттілік</strong></dt><dd>Күнделікті өмірге қажет нәрсе.</dd>
          <dt><strong>Қалау</strong></dt><dd>Ұнайтын, бірақ кейінге қалдыруға болатын нәрсе.</dd>
          <dt><strong>Жинақ</strong></dt><dd>Кейінгі мақсатқа бөлінген ақша.</dd>
        </dl>`,
      });
    },
    tournament: mountTournament,
    diagnostic(container, app) {
      mountQuiz(container, app, diagnostic, {
        item: 'Сұрақ',
        review: true,
        aside: '<p class="muted">Әр жауаптан кейін есептің қалай шығарылғанын көресің.</p>',
      });
    },
  });
})();
