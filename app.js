(function () {
  var body = document.body;
  var themeBtn = document.getElementById('themeBtn');
  var langBtn = document.getElementById('langBtn');
  var headerBox = document.getElementById('headerBox');
  var logoBox = document.getElementById('logoBox');
  var foundationLogo = document.getElementById('foundationLogo');
  var whereBtn = document.getElementById('whereBtn');
  var dutyBtn = document.getElementById('dutyBtn');
  var dutyStamp = document.getElementById('dutyStamp');
  var mapModal = document.getElementById('mapModal');
  var closeMapX = document.getElementById('closeMapX');
  var mapIframe = document.getElementById('mapIframe');
  var resetMapBtn = document.getElementById('resetMapBtn');
  var hitCounterEl = document.getElementById('hitCounter');
  var updatedDateEl = document.getElementById('updatedDate');
  var wheelBtn = document.getElementById('wheelBtn');
  var wheelStamp = document.getElementById('wheelStamp');
  var secretBtn = document.getElementById('secretBtn');
  var secretNote = document.getElementById('secretNote');

  // Опциональные блоки (есть только на соответствующих страницах)
  var gbForm = document.getElementById('guestbookForm');
  var gbNameInput = document.getElementById('gbName');
  var gbMessageInput = document.getElementById('gbMessage');
  var gbClearBtn = document.getElementById('gbClearBtn');
  var gbStatusEl = document.getElementById('gbStatus');
  var gbEntriesEl = document.getElementById('gbEntries');

  var tabButtons = document.querySelectorAll('.tab-bar [data-tab]');
  var submissionPanels = document.querySelectorAll('.submission-panel');
  var fbForm = document.getElementById('feedbackForm');
  var fbNameInput = document.getElementById('fbName');
  var fbRatingSelect = document.getElementById('fbRating');
  var fbTextInput = document.getElementById('fbText');
  var fbClearBtn = document.getElementById('fbClearBtn');
  var fbStamp = document.getElementById('fbStamp');
  var fbEntriesEl = document.getElementById('fbEntries');
  var cpForm = document.getElementById('complaintForm');
  var cpTargetInput = document.getElementById('cpTarget');
  var cpTextInput = document.getElementById('cpText');
  var cpStamp = document.getElementById('cpStamp');
  var idForm = document.getElementById('ideaForm');
  var idTitleInput = document.getElementById('idTitle');
  var idTextInput = document.getElementById('idText');
  var idClearBtn = document.getElementById('idClearBtn');
  var idStamp = document.getElementById('idStamp');
  var idEntriesEl = document.getElementById('idEntries');

  var defaultMapSrc = mapIframe ? mapIframe.getAttribute('src') : '';
  var themeStorageKey = 'retro_purple_theme';
  var langStorageKey = 'retro_purple_lang';
  var FOUNDATION_LOGO_URL = 'https://i.ibb.co/Swf6v735/Illuminati-Logo-svg.png';
  var GUESTBOOK_API_URL = 'https://guestbookeov.haruhimichika.workers.dev';
  var feedbackStorageKey = 'retro_purple_feedback';
  var ideasStorageKey = 'retro_purple_ideas';
  var cachedGuestbook = [];
  var guestbookLoaded = false;
  var currentLang = 'ru';
  var currentIsGreen = body ? body.classList.contains('green-mode') : true;
  var lastWheelIndex = -1;
  var lastDutyIndex = -1;

  var dutyReplies = {
    ru: [
      'Дежурный вышел за чаем. Вернётся в 2040 году.',
      'Вы № 4928 в очереди на экзистенциальное прояснение.',
      'Система занята: рассматривается жалоба на понедельники.',
      'Дежурный советует просто закрыть вкладку и выпить воды.',
      'Запрос перенаправлен в отдел несуществующих проблем.',
      'Дежурный на обеде с 2019 года. Просьба не шуметь.',
      'Линия перегружена: кто-то снова пытается отменить гравитацию.',
      'Дежурный проверил папку «Важно» — там только крошки от печенья.',
      'Ответ сформирован, но потерялся между диваном и стеной.',
      'Совет фонда рекомендует перенести тревогу на следующий квартал.'
    ],
    en: [
      'The duty officer stepped out for tea. ETA: 2040.',
      'You are #4928 in queue for existential clarification.',
      'System busy: reviewing a complaint against Mondays.',
      'The duty officer recommends closing this tab and drinking water.',
      'Request forwarded to the Department of Non-Existent Issues.',
      'Duty officer has been on lunch since 2019. Please keep it down.',
      'Line congested: someone is trying to cancel gravity again.',
      'Checked the "Important" folder — only biscuit crumbs inside.',
      'Reply drafted, then fell between the sofa and the wall.',
      'Council advises postponing your anxiety to next quarter.'
    ]
  };

  var wheelVerdicts = {
    ru: [
      'ОТЛОЖЕНО ДО УТРА',
      'ТРЕБУЕТ ЧАЯ',
      'СРОЧНО, НО НЕ СЕГОДНЯ',
      'ОДОБРЕНО УСЛОВНО',
      'ПЕРЕНЕСЕНО НА 2031 ГОД',
      'ПРИНЯТО К РАЗМЫШЛЕНИЮ',
      'НЕ КРИТИЧНО, НО ЛЮБОПЫТНО',
      'ЗАСЕКРЕЧЕНО ДО ПЯТНИЦЫ',
      'ПОДЛЕЖИТ ПРОВЕРКЕ СНОМ',
      'ВЫДАТЬ СПРАВКУ О СПРАВКЕ',
      'НИЧЬЯ С РЕАЛЬНОСТЬЮ',
      'ПРИЗНАНО ПОДОЗРИТЕЛЬНО ВАЖНЫМ'
    ],
    en: [
      'POSTPONED UNTIL MORNING',
      'REQUIRES TEA',
      'URGENT, JUST NOT TODAY',
      'CONDITIONALLY APPROVED',
      'MOVED TO 2031',
      'NOTED FOR CONTEMPLATION',
      'NOT CRITICAL, YET CURIOUS',
      'CLASSIFIED UNTIL FRIDAY',
      'SUBJECT TO DREAM AUDIT',
      'ISSUE A RECEIPT FOR RECEIPT',
      'DRAW WITH REALITY',
      'DEEMED SUSPICIOUSLY IMPORTANT'
    ]
  };

  var translations = {
    ru: {
      pageTitle: 'The "This is Very Important" Foundation — Фонд "Это Очень Важно"',
      marqueeText: '*** ВНИМАНИЕ: По четвергам гравитация работает в тестовом режиме *** Напоминание: все жалобы, поданные до 2026 года, перенесены на понедельник *** Экзистенциальный статус: В ШТАТНОМ РЕЖИМЕ ***',
      themePurple: 'Вид: Фиолетовая',
      themeGreen: 'Вид: Зелёная',
      navTitle: 'Навигация',
      navHome: 'Главная',
      navArchive: 'Проекты и документы',
      navAppeals: 'Приёмная',
      navGuestbook: 'Гостевая книга',
      whereBtn: 'Где работает фонд?',
      dutyBtn: 'Вызвать дежурного',
      statusTitle: 'Статус',
      updatedLabel: 'Обновлено:',
      stateLabel: 'Состояние:',
      stateText: 'Работает в штатном режиме.',
      counterTitle: 'Счётчик',
      counterCaption: 'проверено на экзистенциальную важность',
      badgeApproved: '100% Важно —<br>Одобрено',
      wheelTitle: 'Колесо важности',
      wheelBtn: 'Узнать вердикт',
      wheelDefault: 'НАЖМИТЕ ДЛЯ ВЕРДИКТА',
      aboutHeading: 'О фонде',
      aboutText: 'Фонд основан в 2013 году. Его главной целью является помощь населению мира по решениям экзистенциальных вопросов, вопросов, связанных с бытовыми вещами, политическая помощь и иные вопросы.',
      projectsHeading: 'Статьи и проекты',
      projectsEmpty: 'Материалы будут добавлены позже.',
      archiveSubheading: 'Архив резолюций / Указы совета:',
      colNo: '№',
      colDoc: 'Документ',
      colStatus: 'Статус',
      doc1Title: 'Резолюция о базовой важности бытия',
      doc1Status: 'принято к сведению',
      doc2Title: 'Указ о бытовых вопросах и порядке вещей',
      doc2Status: 'отложено до бытового прояснения',
      doc3Title: 'Постановление о глобальном содействии',
      doc3Status: 'на рассмотрении',
      linksHeading: 'Ссылки',
      linksEmpty: 'Ссылки будут добавлены позже.',
      submissionsHeading: 'Обращения в фонд',
      tabFeedback: 'Отзыв о работе',
      tabComplaint: 'Подать жалобу',
      tabIdea: 'Предложить идею',
      fbNameLabel: 'Имя:',
      fbNamePlaceholder: 'Аноним',
      fbRatingLabel: 'Оценка:',
      fbTextLabel: 'Отзыв:',
      fbTextPlaceholder: 'Поделитесь впечатлением...',
      fbSubmitBtn: 'Отправить отзыв',
      fbEmpty: 'Отзывов пока нет.',
      fbStampPrefix: 'ОТЗЫВ ПРИНЯТ • № ',
      cpTargetLabel: 'На кого/что:',
      cpTargetPlaceholder: 'Объект жалобы',
      cpCategoryLabel: 'Категория:',
      catEveryday: 'Быт',
      catTime: 'Время',
      catGravity: 'Гравитация',
      catPolitics: 'Политика',
      catOther: 'Другое',
      cpTextLabel: 'Описание:',
      cpTextPlaceholder: 'Опишите суть претензии...',
      cpSubmitBtn: 'Подать жалобу',
      cpStampTpl: 'ЗАЯВКА № {num} ПРИНЯТА. Ожидаемое время рассмотрения: {year} год.',
      idTitleLabel: 'Название:',
      idTitlePlaceholder: 'Короткое название идеи',
      idTextLabel: 'Описание:',
      idTextPlaceholder: 'В чём заключается идея...',
      idSubmitBtn: 'Предложить',
      idEmpty: 'Предложений пока нет.',
      idStampText: 'ПРИНЯТО НА ПРЕДВАРИТЕЛЬНОЕ ОСМЫСЛЕНИЕ',
      faqHeading: 'FAQ',
      faqQ1: 'Чем занимается фонд?',
      faqA1: 'Тем, что важно. Конкретный перечень задач утверждается ежеквартально и временно засекречен до 2031 года.',
      faqQ2: 'Почему фонд основан в 2013 году?',
      faqA2: 'В 2012 году конец света не состоялся, и потребовалась организация, которая разберётся со всем, что осталось.',
      faqQ3: 'Можно ли отменить экзистенциальный вопрос?',
      faqA3: 'Полностью — нет. Но его можно перенести на понедельник или временно перекрыть чашкой чая.',
      faqQ4: 'Когда рассмотрят мою жалобу?',
      faqA4: 'В порядке живой очереди. Текущее расчётное окно ожидания указано на штампе после подачи заявки.',
      faqQ5: 'Где хранятся мои записи?',
      faqA5: 'Записи гостевой книги хранятся в репозитории фонда (guestbook.json), а черновики обращений — локально в браузере (localStorage).',
      guestbookHeading: 'Гостевая книга',
      gbNameLabel: 'Имя:',
      gbNamePlaceholder: 'Аноним',
      gbMessageLabel: 'Сообщение:',
      gbMessagePlaceholder: 'Оставьте запись...',
      gbSubmitBtn: 'Отправить',
      gbClearBtn: 'Очистить',
      gbLoading: 'Загрузка записей...',
      gbLoadError: 'Не удалось загрузить общую гостевую книгу.',
      gbSending: 'Отправка в архив...',
      gbSent: 'Запись добавлена в общую гостевую книгу.',
      gbSendError: 'Ошибка при отправке записи.',
      gbEmpty: 'Записей пока нет.',
      gbAnon: 'Аноним',
      modalTitle: 'Где работает фонд',
      mapStatusCoords: 'Регион: Мир (20.0° N, 0.0° E, масштаб: 2)',
      mapResetBtn: 'Сбросить масштаб',
      closeBtn: 'Закрыть',
      secretNoteText: '[ЗАСЕКРЕЧЕННАЯ ЗАПИСКА ФОНДА № 000/1999]: Если вы нашли этот блок, значит вы проявляете повышенный интерес к важному. Помните: не все важные дела срочные, и не все срочные дела заслуживают серьёзного лица.'
    },
    en: {
      pageTitle: 'The "This is Very Important" Foundation',
      marqueeText: '*** NOTICE: Gravity is operating in beta mode on Thursdays *** Reminder: all claims filed before 2026 are rescheduled to Monday *** Existential status: NORMAL ***',
      themePurple: 'Theme: Purple',
      themeGreen: 'Theme: Green',
      navTitle: 'Navigation',
      navHome: 'Home',
      navArchive: 'Projects & Docs',
      navAppeals: 'Appeals',
      navGuestbook: 'Guestbook',
      whereBtn: 'Where does the foundation operate?',
      dutyBtn: 'Call duty officer',
      statusTitle: 'Status',
      updatedLabel: 'Updated:',
      stateLabel: 'State:',
      stateText: 'Operating normally.',
      counterTitle: 'Hit Counter',
      counterCaption: 'verified for existential importance',
      badgeApproved: '100% Important<br>Approved',
      wheelTitle: 'Wheel of Importance',
      wheelBtn: 'Spin verdict',
      wheelDefault: 'CLICK FOR VERDICT',
      aboutHeading: 'About the Foundation',
      aboutText: 'The foundation was founded in 2013. Its main goal is to assist the world\'s population in solving existential questions, everyday matters, political assistance, and other issues.',
      projectsHeading: 'Articles and Projects',
      projectsEmpty: 'Materials will be added later.',
      archiveSubheading: 'Archive of Resolutions / Council Decrees:',
      colNo: 'No.',
      colDoc: 'Document',
      colStatus: 'Status',
      doc1Title: 'Resolution on the Fundamental Importance of Being',
      doc1Status: 'noted',
      doc2Title: 'Decree on Everyday Matters and Order of Things',
      doc2Status: 'postponed pending domestic clarification',
      doc3Title: 'Directive on Global Assistance',
      doc3Status: 'under review',
      linksHeading: 'Links',
      linksEmpty: 'Links will be added later.',
      submissionsHeading: 'Appeals',
      tabFeedback: 'Leave feedback',
      tabComplaint: 'File a complaint',
      tabIdea: 'Suggest an idea',
      fbNameLabel: 'Name:',
      fbNamePlaceholder: 'Anonymous',
      fbRatingLabel: 'Rating:',
      fbTextLabel: 'Feedback:',
      fbTextPlaceholder: 'Share your impression...',
      fbSubmitBtn: 'Submit feedback',
      fbEmpty: 'No feedback yet.',
      fbStampPrefix: 'FEEDBACK RECEIVED • No. ',
      cpTargetLabel: 'Against:',
      cpTargetPlaceholder: 'Subject of complaint',
      cpCategoryLabel: 'Category:',
      catEveryday: 'Everyday life',
      catTime: 'Time',
      catGravity: 'Gravity',
      catPolitics: 'Politics',
      catOther: 'Other',
      cpTextLabel: 'Description:',
      cpTextPlaceholder: 'Describe your complaint...',
      cpSubmitBtn: 'File complaint',
      cpStampTpl: 'CLAIM No. {num} ACCEPTED. Estimated review date: {year}.',
      idTitleLabel: 'Title:',
      idTitlePlaceholder: 'Short idea title',
      idTextLabel: 'Description:',
      idTextPlaceholder: 'Explain the idea...',
      idSubmitBtn: 'Submit idea',
      idEmpty: 'No ideas submitted yet.',
      idStampText: 'ACCEPTED FOR PRELIMINARY CONTEMPLATION',
      faqHeading: 'FAQ',
      faqQ1: 'What does the foundation actually do?',
      faqA1: 'Important things. The exact list of duties is approved quarterly and temporarily classified until 2031.',
      faqQ2: 'Why was it founded in 2013?',
      faqA2: 'The world did not end in 2012, so an organization was needed to deal with everything that remained.',
      faqQ3: 'Can an existential question be canceled?',
      faqA3: 'Not permanently. However, it can be rescheduled to Monday or briefly paused with a cup of tea.',
      faqQ4: 'When will my complaint be reviewed?',
      faqA4: 'In order of arrival. The current estimated review window is printed on your stamp after submission.',
      faqQ5: 'Where are my entries stored?',
      faqA5: 'Guestbook entries are stored in the foundation repository (guestbook.json), while appeal drafts stay in localStorage.',
      guestbookHeading: 'Guestbook',
      gbNameLabel: 'Name:',
      gbNamePlaceholder: 'Anonymous',
      gbMessageLabel: 'Message:',
      gbMessagePlaceholder: 'Leave a note...',
      gbSubmitBtn: 'Submit',
      gbClearBtn: 'Clear',
      gbLoading: 'Loading entries...',
      gbLoadError: 'Could not load the shared guestbook.',
      gbSending: 'Submitting...',
      gbSent: 'Entry added to the shared guestbook.',
      gbSendError: 'Failed to submit entry.',
      gbEmpty: 'No entries yet.',
      gbAnon: 'Anonymous',
      modalTitle: 'Where the foundation operates',
      mapStatusCoords: 'Region: World (20.0° N, 0.0° E, zoom: 2)',
      mapResetBtn: 'Reset view',
      closeBtn: 'Close',
      secretNoteText: '[CLASSIFIED FOUNDATION MEMO No. 000/1999]: If you found this block, you have a heightened interest in important matters. Remember: not all important things are urgent, and not all urgent things deserve a serious face.'
    }
  };

  // Экспортируем небольшой API для отдельного JS гостевой книги (если подключишь его позже)
  window.EOVApp = {
    getLang: function () { return currentLang; },
    getDict: function () { return translations[currentLang]; },
    getGuestbookApiUrl: function () { return GUESTBOOK_API_URL; }
  };

  function loadJsonArray(key) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveJsonArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function setGuestbookStatus(text, isVisible) {
    if (!gbStatusEl) return;
    gbStatusEl.textContent = text || '';
    if (isVisible) {
      gbStatusEl.classList.add('is-visible');
    } else {
      gbStatusEl.classList.remove('is-visible');
    }
  }

  function renderFeedback() {
    if (!fbEntriesEl) return;
    var entries = loadJsonArray(feedbackStorageKey);
    var dict = translations[currentLang];
    fbEntriesEl.innerHTML = '';

    if (entries.length === 0) {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'empty-note';
      emptyLi.textContent = dict.fbEmpty;
      fbEntriesEl.appendChild(emptyLi);
      return;
    }

    for (var i = entries.length - 1; i >= 0; i--) {
      var item = entries[i];
      var li = document.createElement('li');
      li.className = 'gb-entry';

      var meta = document.createElement('div');
      meta.className = 'gb-entry-meta';
      var nameSpan = document.createElement('strong');
      nameSpan.textContent = item.name ? item.name : dict.gbAnon;
      meta.appendChild(nameSpan);
      meta.appendChild(document.createTextNode(' [' + item.rating + '/5] — ' + (item.date || '')));

      var textP = document.createElement('p');
      textP.className = 'gb-entry-text';
      textP.textContent = item.text || '';

      li.appendChild(meta);
      li.appendChild(textP);
      fbEntriesEl.appendChild(li);
    }
  }

  function renderIdeas() {
    if (!idEntriesEl) return;
    var entries = loadJsonArray(ideasStorageKey);
    var dict = translations[currentLang];
    idEntriesEl.innerHTML = '';

    if (entries.length === 0) {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'empty-note';
      emptyLi.textContent = dict.idEmpty;
      idEntriesEl.appendChild(emptyLi);
      return;
    }

    for (var i = entries.length - 1; i >= 0; i--) {
      var item = entries[i];
      var li = document.createElement('li');
      li.className = 'gb-entry';

      var meta = document.createElement('div');
      meta.className = 'gb-entry-meta';
      var titleSpan = document.createElement('strong');
      titleSpan.textContent = item.title || '';
      meta.appendChild(titleSpan);
      if (item.date) {
        meta.appendChild(document.createTextNode(' — ' + item.date));
      }

      var textP = document.createElement('p');
      textP.className = 'gb-entry-text';
      textP.textContent = item.text || '';

      li.appendChild(meta);
      li.appendChild(textP);
      idEntriesEl.appendChild(li);
    }
  }

  function formatCounter(num) {
    var s = String(num);
    while (s.length < 6) {
      s = '0' + s;
    }
    return s;
  }

  function initCounter() {
    if (!hitCounterEl) return;
    var count = Math.floor(Math.random() * 100000) + 1;
    hitCounterEl.textContent = formatCounter(count);
  }

  function formatLocalDate() {
    var now = new Date();
    var d = String(now.getDate());
    var m = String(now.getMonth() + 1);
    var y = now.getFullYear();
    if (d.length < 2) { d = '0' + d; }
    if (m.length < 2) { m = '0' + m; }
    return currentLang === 'en' ? (m + '/' + d + '/' + y) : (d + '.' + m + '.' + y);
  }

  function updateDateDisplay() {
    if (updatedDateEl) {
      updatedDateEl.textContent = formatLocalDate();
    }
  }

  function renderGuestbook(emptyMessageOverride) {
    if (!gbEntriesEl) return;
    var dict = translations[currentLang];
    gbEntriesEl.innerHTML = '';

    if (!guestbookLoaded && !emptyMessageOverride) {
      var loadingLi = document.createElement('li');
      loadingLi.className = 'empty-note';
      loadingLi.textContent = dict.gbLoading;
      gbEntriesEl.appendChild(loadingLi);
      return;
    }

    if (!Array.isArray(cachedGuestbook) || cachedGuestbook.length === 0) {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'empty-note';
      emptyLi.textContent = emptyMessageOverride || dict.gbEmpty;
      gbEntriesEl.appendChild(emptyLi);
      return;
    }

    for (var i = cachedGuestbook.length - 1; i >= 0; i--) {
      var item = cachedGuestbook[i];
      var li = document.createElement('li');
      li.className = 'gb-entry';

      var meta = document.createElement('div');
      meta.className = 'gb-entry-meta';
      var nameSpan = document.createElement('strong');
      nameSpan.textContent = item.name ? item.name : dict.gbAnon;
      meta.appendChild(nameSpan);
      if (item.date) {
        meta.appendChild(document.createTextNode(' — ' + item.date));
      }

      var textP = document.createElement('p');
      textP.className = 'gb-entry-text';
      textP.textContent = item.message || '';

      li.appendChild(meta);
      li.appendChild(textP);
      gbEntriesEl.appendChild(li);
    }
  }

  function loadRemoteGuestbook() {
    if (!gbEntriesEl) return;
    fetch(GUESTBOOK_API_URL, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        cachedGuestbook = Array.isArray(data) ? data : [];
        guestbookLoaded = true;
        renderGuestbook();
      })
      .catch(function () {
        guestbookLoaded = true;
        renderGuestbook(translations[currentLang].gbLoadError);
      });
  }

  function updateThemeButtonText() {
    if (!themeBtn) return;
    var dict = translations[currentLang];
    themeBtn.textContent = currentIsGreen ? dict.themePurple : dict.themeGreen;
  }

  function applyTheme(isGreen) {
    currentIsGreen = isGreen;
    if (!body) return;
    if (isGreen) {
      body.classList.add('green-mode');
    } else {
      body.classList.remove('green-mode');
    }
    updateThemeButtonText();
  }

  function isSafeLogoUrl(url) {
    if (!url) return false;
    var trimmed = String(url).trim();
    return /^https?:\/\//i.test(trimmed) || /^(\.\/|\/)/.test(trimmed);
  }

  function setFoundationLogo(url) {
    if (!foundationLogo || !logoBox) return;
    var cleanUrl = (url || '').trim();
    if (!isSafeLogoUrl(cleanUrl)) {
      foundationLogo.removeAttribute('src');
      logoBox.classList.add('is-hidden');
      return;
    }
    logoBox.classList.remove('is-hidden');
    foundationLogo.setAttribute('src', cleanUrl);
  }

  if (foundationLogo && logoBox) {
    foundationLogo.addEventListener('error', function () {
      foundationLogo.removeAttribute('src');
      logoBox.classList.add('is-hidden');
    });
  }

  function initLogo() {
    var attrUrl = headerBox ? (headerBox.getAttribute('data-logo-url') || '') : '';
    setFoundationLogo(attrUrl || FOUNDATION_LOGO_URL);
  }

  function applyLang(lang) {
    currentLang = (lang === 'en') ? 'en' : 'ru';
    document.documentElement.setAttribute('lang', currentLang);
    var dict = translations[currentLang];

    var pageKey = body ? body.getAttribute('data-page-title-key') : '';
    if (pageKey && dict[pageKey]) {
      document.title = dict[pageKey];
    } else {
      document.title = dict.pageTitle;
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlKey = htmlNodes[j].getAttribute('data-i18n-html');
      if (dict[htmlKey] !== undefined) {
        htmlNodes[j].innerHTML = dict[htmlKey];
      }
    }

    if (gbNameInput) gbNameInput.setAttribute('placeholder', dict.gbNamePlaceholder);
    if (gbMessageInput) gbMessageInput.setAttribute('placeholder', dict.gbMessagePlaceholder);
    if (fbNameInput) fbNameInput.setAttribute('placeholder', dict.fbNamePlaceholder);
    if (fbTextInput) fbTextInput.setAttribute('placeholder', dict.fbTextPlaceholder);
    if (cpTargetInput) cpTargetInput.setAttribute('placeholder', dict.cpTargetPlaceholder);
    if (cpTextInput) cpTextInput.setAttribute('placeholder', dict.cpTextPlaceholder);
    if (idTitleInput) idTitleInput.setAttribute('placeholder', dict.idTitlePlaceholder);
    if (idTextInput) idTextInput.setAttribute('placeholder', dict.idTextPlaceholder);
    if (closeMapX) closeMapX.setAttribute('aria-label', dict.closeBtn);

    if (lastWheelIndex >= 0 && wheelStamp) {
      wheelStamp.textContent = wheelVerdicts[currentLang][lastWheelIndex];
    }
    if (lastDutyIndex >= 0 && dutyStamp) {
      dutyStamp.textContent = dutyReplies[currentLang][lastDutyIndex];
    }

    updateThemeButtonText();
    updateDateDisplay();
    renderGuestbook();
    renderFeedback();
    renderIdeas();

    document.dispatchEvent(new CustomEvent('eov:langchange', { detail: { lang: currentLang } }));
  }

  function openMapModal() {
    if (mapModal) mapModal.classList.add('is-open');
  }

  function closeMapModal() {
    if (mapModal) mapModal.classList.remove('is-open');
  }

  initCounter();

  try {
    applyLang(localStorage.getItem(langStorageKey) === 'en' ? 'en' : 'ru');
  } catch (e) {
    applyLang('ru');
  }

  try {
    var savedTheme = localStorage.getItem(themeStorageKey);
    applyTheme(savedTheme === 'purple' ? false : true);
  } catch (e) {
    applyTheme(true);
  }

  initLogo();
  updateDateDisplay();
  loadRemoteGuestbook();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var nextIsGreen = body ? !body.classList.contains('green-mode') : true;
      applyTheme(nextIsGreen);
      try {
        localStorage.setItem(themeStorageKey, nextIsGreen ? 'green' : 'purple');
      } catch (e) {
        // Ignore storage errors
      }
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var nextLang = (currentLang === 'ru') ? 'en' : 'ru';
      applyLang(nextLang);
      try {
        localStorage.setItem(langStorageKey, nextLang);
      } catch (e) {
        // Ignore storage errors
      }
    });
  }

  if (whereBtn) whereBtn.addEventListener('click', openMapModal);
  if (closeMapX) closeMapX.addEventListener('click', closeMapModal);

  if (dutyBtn && dutyStamp) {
    dutyBtn.addEventListener('click', function () {
      var list = dutyReplies[currentLang];
      var nextIndex = Math.floor(Math.random() * list.length);
      if (list.length > 1 && nextIndex === lastDutyIndex) {
        nextIndex = (nextIndex + 1) % list.length;
      }
      lastDutyIndex = nextIndex;
      dutyStamp.style.display = 'block';
      dutyStamp.textContent = list[nextIndex];
    });
  }

  if (resetMapBtn && mapIframe) {
    resetMapBtn.addEventListener('click', function () {
      mapIframe.setAttribute('src', defaultMapSrc);
    });
  }

  if (gbForm && gbMessageInput) {
    gbForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var msg = gbMessageInput.value.trim();
      if (!msg) return;
      var dict = translations[currentLang];
      var name = gbNameInput ? gbNameInput.value.trim() : '';
      var now = new Date();
      var dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString().slice(0, 5);
      var submitBtn = gbForm.querySelector('button[type="submit"]');

      if (submitBtn) submitBtn.disabled = true;
      setGuestbookStatus(dict.gbSending, true);

      fetch(GUESTBOOK_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, message: msg, date: dateStr })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (updated) {
          cachedGuestbook = Array.isArray(updated) ? updated : cachedGuestbook;
          guestbookLoaded = true;
          gbMessageInput.value = '';
          renderGuestbook();
          setGuestbookStatus(dict.gbSent, true);
        })
        .catch(function () {
          setGuestbookStatus(dict.gbSendError, true);
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  if (gbClearBtn) {
    gbClearBtn.style.display = 'none';
  }

  if (wheelBtn && wheelStamp) {
    wheelBtn.addEventListener('click', function () {
      var list = wheelVerdicts[currentLang];
      var nextIndex = Math.floor(Math.random() * list.length);
      if (list.length > 1 && nextIndex === lastWheelIndex) {
        nextIndex = (nextIndex + 1) % list.length;
      }
      lastWheelIndex = nextIndex;
      wheelStamp.textContent = list[nextIndex];
    });
  }

  for (var t = 0; t < tabButtons.length; t++) {
    tabButtons[t].addEventListener('click', function () {
      var targetTab = this.getAttribute('data-tab');
      for (var b = 0; b < tabButtons.length; b++) {
        tabButtons[b].classList.remove('is-active');
      }
      this.classList.add('is-active');
      for (var p = 0; p < submissionPanels.length; p++) {
        submissionPanels[p].classList.remove('is-active');
      }
      var activePanel = document.getElementById('panel-' + targetTab);
      if (activePanel) {
        activePanel.classList.add('is-active');
      }
    });
  }

  if (fbForm && fbTextInput && fbRatingSelect && fbStamp) {
    fbForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var text = fbTextInput.value.trim();
      if (!text) return;
      var now = new Date();
      var dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString().slice(0, 5);
      var entries = loadJsonArray(feedbackStorageKey);
      var num = 1000 + entries.length + 1;
      entries.push({
        name: fbNameInput ? fbNameInput.value.trim() : '',
        rating: fbRatingSelect.value,
        text: text,
        date: dateStr
      });
      saveJsonArray(feedbackStorageKey, entries);
      fbTextInput.value = '';
      fbStamp.textContent = translations[currentLang].fbStampPrefix + num;
      fbStamp.classList.add('is-visible');
      renderFeedback();
    });
  }

  if (fbClearBtn && fbStamp) {
    fbClearBtn.addEventListener('click', function () {
      saveJsonArray(feedbackStorageKey, []);
      fbStamp.classList.remove('is-visible');
      renderFeedback();
    });
  }

  if (cpForm && cpTargetInput && cpTextInput && cpStamp) {
    cpForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!cpTargetInput.value.trim() || !cpTextInput.value.trim()) return;
      var claimNum = 4000 + Math.floor(Math.random() * 999);
      var reviewYear = 2046 + Math.floor(Math.random() * 12);
      var tpl = translations[currentLang].cpStampTpl;
      cpStamp.textContent = tpl.replace('{num}', String(claimNum)).replace('{year}', String(reviewYear));
      cpStamp.classList.add('is-visible');
      cpTargetInput.value = '';
      cpTextInput.value = '';
    });
  }

  if (idForm && idTitleInput && idTextInput && idStamp) {
    idForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var title = idTitleInput.value.trim();
      var text = idTextInput.value.trim();
      if (!title || !text) return;
      var now = new Date();
      var dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString().slice(0, 5);
      var entries = loadJsonArray(ideasStorageKey);
      entries.push({ title: title, text: text, date: dateStr });
      saveJsonArray(ideasStorageKey, entries);
      idTitleInput.value = '';
      idTextInput.value = '';
      idStamp.textContent = translations[currentLang].idStampText;
      idStamp.classList.add('is-visible');
      renderIdeas();
    });
  }

  if (idClearBtn && idStamp) {
    idClearBtn.addEventListener('click', function () {
      saveJsonArray(ideasStorageKey, []);
      idStamp.classList.remove('is-visible');
      renderIdeas();
    });
  }

  if (secretBtn && secretNote) {
    secretBtn.addEventListener('click', function () {
      var isOpen = secretNote.classList.toggle('is-open');
      secretBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (mapModal) {
    mapModal.addEventListener('click', function (event) {
      if (event.target === mapModal) {
        closeMapModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mapModal && mapModal.classList.contains('is-open')) {
      closeMapModal();
    }
  });
})();
