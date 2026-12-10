/* Worldloppet redesign — shared UI */
(function () {
  "use strict";

  const page = document.body.dataset.page || "";
  const root = "";
  const isStatic = new URLSearchParams(location.search).has("static");
  const isRU = (document.documentElement.lang || "").toLowerCase().startsWith("ru") || location.pathname.includes("/ru/");
  const locale = isRU ? "ru-RU" : "en-US";
  const assetBase = location.pathname.includes("/ru/") ? "../" : "";

  const ruChrome = {
    "Skip to content": "К содержанию",
    "Open menu": "Открыть меню",
    "Worldloppet — home": "Worldloppet — главная",
    "Primary": "Основная навигация",
    "Races": "Гонки",
    "Passports": "Паспорт",
    "Calendar": "Календарь",
    "Results": "Результаты",
    "News": "Новости",
    "About": "О нас",
    "MyLoppet login": "Вход в MyLoppet",
    "Shop": "Магазин",
    "Search": "Поиск",
    "Worldloppet / Menu": "Worldloppet / Меню",
    "Close": "Закрыть",
    "What is Worldloppet": "Что такое Worldloppet",
    "Member races": "Гонки-участники",
    "Partners": "Партнёры",
    "Contact": "Контакты",
    "Passports & Masters": "Паспорт и Мастера",
    "The Passport": "Паспорт",
    "Passport benefits": "Преимущества паспорта",
    "Worldloppet Masters": "Мастера Worldloppet",
    "Global Skiers": "Глобальные лыжники",
    "Statistics": "Статистика",
    "Races & Results": "Гонки и результаты",
    "All races": "Все гонки",
    "Global calendar": "Глобальный календарь",
    "Global ranking": "Мировой рейтинг",
    "Race results": "Результаты гонок",
    "Gallery": "Галерея",
    "Media": "Медиа",
    "Photo gallery": "Фотогалерея",
    "Video stories": "Видеоистории",
    "Newsletter": "Рассылка",
    "Press & media": "Пресса и медиа",
    "Next start": "Следующий старт",
    "19 December 2026 · Bad Gastein, Austria": "19 декабря 2026 · Бад-Гаштайн, Австрия",
    "Open the calendar": "Открыть календарь",
    "Laulupeo pst 25 · 51007 Tartu · Estonia": "Laulupeo pst 25 · 51007 Тарту · Эстония",
    "Search races, passports, news…": "Поиск по гонкам, паспортам, новостям…",
    "Search the site": "Поиск по сайту",
    "The biggest community of cross-country skiers. 20 legendary ski marathons across Europe, America, Asia and Oceania.": "Крупнейшее сообщество лыжников-марафонцев. 20 легендарных гонок в Европе, Америке, Азии и Океании.",
    "Calendar 2027": "Календарь 2027",
    "Participants": "Участникам",
    "Passport": "Паспорт",
    "Masters": "Мастера",
    "Series": "Серия",
    "Laulupeo pst. 25, 51007 Tartu, Estonia": "Laulupeo pst. 25, 51007 Тарту, Эстония",
    "Phone: +372 7421 644": "Телефон: +372 7421 644",
    "© 2026 Worldloppet Ski Federation. All rights reserved.": "© 2026 Worldloppet Ski Federation. Все права защищены.",
    "Privacy policy": "Политика конфиденциальности",
    "Cookies policy": "Политика cookie",
    "Cookies preferences": "Настройки cookie",
    "Concept redesign · content from worldloppet.com": "Концепт-редизайн · контент с worldloppet.com",
    "This site uses cookies. By continuing to use the site, you agree to our": "Сайт использует cookie. Продолжая пользоваться сайтом, вы соглашаетесь с",
    "cookie policy": "политикой cookie",
    "Accept": "Принять",
    "Cookie notice": "Уведомление о cookie"
  };

  function localizeChrome(scope) {
    if (!scope || !isRU) return;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const key = node.nodeValue.trim();
      if (key && ruChrome[key]) node.nodeValue = node.nodeValue.replace(key, ruChrome[key]);
    });
    scope.querySelectorAll("[aria-label], [placeholder], [title], [alt]").forEach((el) => {
      ["aria-label", "placeholder", "title", "alt"].forEach((attr) => {
        const value = el.getAttribute(attr);
        if (value && ruChrome[value]) el.setAttribute(attr, ruChrome[value]);
      });
    });
  }

  function languageSwitch() {
    const file = location.pathname.split("/").pop() || "index.html";
    const href = isRU ? `../${file}` : `ru/${file}`;
    const label = isRU ? "EN" : "RU";
    const title = isRU ? "Switch to English" : "Переключить на русский";
    return `<a class="lang-switch" href="${href}${location.hash}" hreflang="${isRU ? "en" : "ru"}" lang="${isRU ? "en" : "ru"}" aria-label="${title}" title="${title}">${label}</a>`;
  }

  function pluralRaces(n) {
    if (!isRU) return `${n} race${n === 1 ? "" : "s"}`;
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} гонка`;
    if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return `${n} гонки`;
    return `${n} гонок`;
  }

  const headerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="siteHeader">
    <div class="header-inner">
      <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="menuPanel">
        <span></span><span></span><span></span>
      </button>
      <a class="brand" href="index.html" aria-label="Worldloppet — home">
        <span class="brand-word">WORLD<br>LOPPET</span>
        <span class="brand-slash">//</span>
        <span class="brand-reg">®</span>
      </a>
      <nav class="header-nav" aria-label="Primary">
        <a href="races.html" data-nav="races">Races</a>
        <a href="passports.html" data-nav="passports">Passports</a>
        <a href="calendar.html" data-nav="calendar">Calendar</a>
        <a href="results.html" data-nav="results">Results</a>
        <a href="news.html" data-nav="news">News</a>
        <a href="about.html" data-nav="about">About</a>
      </nav>
      <div class="header-actions">
        <a class="header-link" href="https://www.worldloppet.com/myloppet" target="_blank" rel="noopener" aria-label="MyLoppet login">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c.7-3.8 3.4-5.8 7.2-5.8s6.5 2 7.2 5.8"/></svg>
          MyLoppet
        </a>
        <a class="header-link" href="https://www.worldloppet.com/shop/" target="_blank" rel="noopener">Shop</a>
        <button class="search-btn" id="searchOpen" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.4 15.4 21 21"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="menu-panel" id="menuPanel" aria-hidden="true">
    <div class="menu-inner">
      <div class="menu-top">
        <span>Worldloppet / Menu</span>
        <button class="menu-close" id="menuClose">Close <span>×</span></button>
      </div>
      <div class="menu-grid">
        <div class="menu-col">
          <h3>Worldloppet</h3>
          <a href="about.html">What is Worldloppet</a>
          <a href="calendar.html">Calendar</a>
          <a href="races.html">Member races</a>
          <a href="about.html#partners">Partners</a>
          <a href="about.html#contact">Contact</a>
        </div>
        <div class="menu-col">
          <h3>Passports &amp; Masters</h3>
          <a href="passports.html">The Passport</a>
          <a href="passports.html#benefits">Passport benefits</a>
          <a href="results.html#masters">Worldloppet Masters</a>
          <a href="passports.html#global">Global Skiers</a>
          <a href="results.html">Statistics</a>
        </div>
        <div class="menu-col">
          <h3>Races &amp; Results</h3>
          <a href="races.html">All races</a>
          <a href="calendar.html">Global calendar</a>
          <a href="results.html">Global ranking</a>
          <a href="results.html#last-results">Race results</a>
          <a href="gallery.html">Gallery</a>
        </div>
        <div class="menu-col">
          <h3>Media</h3>
          <a href="news.html">News</a>
          <a href="gallery.html">Photo gallery</a>
          <a href="news.html">Video stories</a>
          <a href="index.html#newsletter">Newsletter</a>
          <a href="about.html#contact">Press &amp; media</a>
        </div>
        <a class="menu-feature" href="calendar.html">
          <img src="assets/img/news-vasaloppet.jpg" alt="" loading="lazy">
          <span class="eyebrow">Next start</span>
          <h3>Bad Gastein Classics</h3>
          <p>19 December 2026 · Bad Gastein, Austria</p>
          <span class="text-link">Open the calendar <span class="arrow">→</span></span>
        </a>
      </div>
      <div class="menu-bottom">
        <div class="socials">
          <a href="https://www.instagram.com/the_worldloppet_skier/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.facebook.com/worldloppet/" target="_blank" rel="noopener">Facebook</a>
          <a href="https://www.youtube.com/@worldloppet" target="_blank" rel="noopener">YouTube</a>
        </div>
        <span>Laulupeo pst 25 · 51007 Tartu · Estonia</span>
        <a href="mailto:office@worldloppet.com">office@worldloppet.com</a>
      </div>
    </div>
  </div>

  <div class="search-panel" id="searchPanel" aria-hidden="true">
    <button class="search-close" id="searchClose">Close <span>×</span></button>
    <div class="search-inner">
      <div class="search-field">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.4 15.4 21 21"/></svg>
        <input type="search" id="searchInput" placeholder="Search races, passports, news…" autocomplete="off" aria-label="Search the site">
      </div>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>
  `;

  const footerHTML = `
  <footer class="site-footer" id="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="index.html" aria-label="Worldloppet — home">
            <span class="brand-word">WORLD<br>LOPPET</span>
            <span class="brand-slash">//</span>
            <span class="brand-reg">®</span>
          </a>
          <p class="footer-about">The biggest community of cross-country skiers. 20 legendary ski marathons across Europe, America, Asia and Oceania.</p>
          <div class="footer-socials">
            <a href="https://www.instagram.com/the_worldloppet_skier/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.2-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"/></svg></a>
            <a href="https://www.facebook.com/worldloppet/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5h1.65V4.6c-.3 0-1.3-.1-2.45-.1-2.4 0-4.05 1.45-4.05 4.15v2.25H7.5V14h2.7v8h3.3Z"/></svg></a>
            <a href="https://www.youtube.com/@worldloppet" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.77C18.25 5 12 5 12 5s-6.25 0-7.85.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.62.13 3.24.4 4.8a2.5 2.5 0 0 0 1.75 1.77C5.75 19 12 19 12 19s6.25 0 7.85-.43a2.5 2.5 0 0 0 1.75-1.77c.27-1.56.4-3.18.4-4.8s-.13-3.24-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z"/></svg></a>
          </div>
        </div>
        <div class="footer-col">
          <h3>Races</h3>
          <a href="calendar.html">Calendar 2027</a>
          <a href="races.html">All races</a>
          <a href="calendar.html">Global calendar</a>
          <a href="results.html">Global ranking</a>
          <a href="results.html#last-results">Results</a>
        </div>
        <div class="footer-col">
          <h3>Participants</h3>
          <a href="passports.html">Passport</a>
          <a href="passports.html#benefits">Passport benefits</a>
          <a href="results.html#masters">Masters</a>
          <a href="passports.html#global">Global Skiers</a>
          <a href="results.html">Statistics</a>
        </div>
        <div class="footer-col">
          <h3>Series</h3>
          <a href="about.html">What is Worldloppet</a>
          <a href="about.html#partners">Partners</a>
          <a href="news.html">News</a>
          <a href="about.html#contact">Contact</a>
          <a href="index.html#newsletter">Newsletter</a>
          <div class="footer-contact">
            Laulupeo pst. 25, 51007 Tartu, Estonia<br>
            Phone: +372 7421 644<br>
            <a href="mailto:office@worldloppet.com">office@worldloppet.com</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Worldloppet Ski Federation. All rights reserved.</span>
        <div class="footer-legal">
          <a href="#">Privacy policy</a>
          <a href="#">Cookies policy</a>
          <a href="#">Cookies preferences</a>
        </div>
        <span>Concept redesign · content from worldloppet.com</span>
      </div>
    </div>
  </footer>

  <div class="cookie-bar" id="cookieBar" role="region" aria-label="Cookie notice">
    <p>This site uses cookies. By continuing to use the site, you agree to our <a href="#">cookie policy</a>.</p>
    <button id="cookieAccept">Accept</button>
  </div>
  `;

  function injectChrome() {
    const headerMount = document.getElementById("site-header");
    const footerMount = document.getElementById("site-footer");
    if (headerMount) {
      headerMount.innerHTML = headerHTML;
      localizeChrome(headerMount);
      const actions = headerMount.querySelector(".header-actions");
      if (actions) actions.insertAdjacentHTML("afterbegin", languageSwitch());
      const featureImg = headerMount.querySelector(".menu-feature img");
      if (featureImg) featureImg.src = `${assetBase}assets/img/news-vasaloppet.jpg`;
    }
    if (footerMount) {
      footerMount.innerHTML = footerHTML;
      localizeChrome(footerMount);
    }

    const active = document.querySelector(`[data-nav="${page}"]`);
    if (active) active.classList.add("active");
  }

  function setupMenu() {
    const toggle = document.getElementById("menuToggle");
    const close = document.getElementById("menuClose");
    const panel = document.getElementById("menuPanel");
    if (!toggle || !panel) return;

    const set = (open) => {
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      panel.setAttribute("aria-hidden", String(!open));
      if (open) document.body.classList.remove("search-open");
    };

    toggle.addEventListener("click", () => set(!document.body.classList.contains("menu-open")));
    if (close) close.addEventListener("click", () => set(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        set(false);
        document.body.classList.remove("search-open");
      }
    });
  }

  function setupSearch() {
    const open = document.getElementById("searchOpen");
    const close = document.getElementById("searchClose");
    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");
    if (!open || !input) return;

    const index = isRU ? [
      { label: "Все гонки", note: "Гонки", href: "races.html" },
      { label: "Паспорт и Мастера", note: "Паспорт", href: "passports.html" },
      { label: "Преимущества паспорта", note: "Паспорт", href: "passports.html#benefits" },
      { label: "Глобальные лыжники", note: "Паспорт", href: "passports.html#global" },
      { label: "Календарь 2026/2027", note: "Календарь", href: "calendar.html" },
      { label: "Мировой рейтинг", note: "Результаты", href: "results.html" },
      { label: "Мастера Worldloppet", note: "Результаты", href: "results.html#masters" },
      { label: "Последние результаты", note: "Результаты", href: "results.html#last-results" },
      { label: "Что такое Worldloppet", note: "О нас", href: "about.html" },
      { label: "Новости", note: "Медиа", href: "news.html" },
      { label: "Фотогалерея", note: "Медиа", href: "gallery.html" },
      { label: "Рассылка", note: "Медиа", href: "index.html#newsletter" },
      { label: "Vasaloppet", note: "Швеция · 90 км, классика", href: "races.html" },
      { label: "Marcialonga", note: "Италия · 70 км, классика", href: "races.html" },
      { label: "American Birkebeiner", note: "США · 53 км, классика", href: "races.html" },
      { label: "Engadin Skimarathon", note: "Швейцария · 42 км, свободный стиль", href: "races.html" },
      { label: "Birkebeinerrennet", note: "Норвегия · 54 км, классика", href: "races.html" },
      { label: "Tartu Maraton", note: "Эстония · 63 км, классика", href: "races.html" },
      { label: "Jizerská 50", note: "Чехия · 50 км, классика", href: "races.html" },
      { label: "Kangaroo Hoppet", note: "Австралия · 42 км, свободный стиль", href: "races.html" }
    ] : [
      { label: "All races", note: "Races", href: "races.html" },
      { label: "Passports & Masters", note: "Passports", href: "passports.html" },
      { label: "Passport benefits", note: "Passports", href: "passports.html#benefits" },
      { label: "Global Skiers", note: "Passports", href: "passports.html#global" },
      { label: "Calendar 2026/2027", note: "Calendar", href: "calendar.html" },
      { label: "Global ranking", note: "Results", href: "results.html" },
      { label: "Worldloppet Masters", note: "Results", href: "results.html#masters" },
      { label: "Last race results", note: "Results", href: "results.html#last-results" },
      { label: "What is Worldloppet", note: "About", href: "about.html" },
      { label: "News", note: "Media", href: "news.html" },
      { label: "Photo gallery", note: "Media", href: "gallery.html" },
      { label: "Newsletter", note: "Media", href: "index.html#newsletter" },
      { label: "Vasaloppet", note: "Sweden · 90 km CT", href: "races.html" },
      { label: "Marcialonga", note: "Italy · 70 km CT", href: "races.html" },
      { label: "American Birkebeiner", note: "USA · 53 km CT", href: "races.html" },
      { label: "Engadin Skimarathon", note: "Switzerland · 42 km FT", href: "races.html" },
      { label: "Birkebeinerrennet", note: "Norway · 54 km CT", href: "races.html" },
      { label: "Tartu Maraton", note: "Estonia · 63 km CT", href: "races.html" },
      { label: "Jizerská 50", note: "Czechia · 50 km CT", href: "races.html" },
      { label: "Kangaroo Hoppet", note: "Australia · 42 km FT", href: "races.html" }
    ];

    const render = (q) => {
      const term = q.trim().toLowerCase();
      const items = index.filter((i) => !term || (i.label + " " + i.note).toLowerCase().includes(term)).slice(0, 9);
      results.innerHTML = items.map((i) => `<a href="${i.href}"><span>${i.label}</span><span>${i.note}</span></a>`).join("");
    };

    const set = (isOpen) => {
      document.body.classList.toggle("search-open", isOpen);
      if (isOpen) {
        document.body.classList.remove("menu-open");
        setTimeout(() => input.focus(), 60);
      }
    };

    open.addEventListener("click", () => { render(""); set(true); });
    if (close) close.addEventListener("click", () => set(false));
    input.addEventListener("input", () => render(input.value));
    render("");
  }

  function setupHeaderScroll() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    let last = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 20);
      if (document.body.classList.contains("menu-open") || document.body.classList.contains("search-open")) {
        header.classList.remove("is-hidden");
        last = y;
        return;
      }
      if (y > 260 && y > last + 6) header.classList.add("is-hidden");
      else if (y < last - 6 || y < 120) header.classList.remove("is-hidden");
      last = y;
    }, { passive: true });
  }

  function setupReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (isStatic || !nodes.length || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    nodes.forEach((n) => io.observe(n));
  }

  function setupCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    if (isStatic) {
      counters.forEach((c) => (c.textContent = Number(c.dataset.count).toLocaleString(locale)));
      return;
    }
    const animate = (el) => {
      const target = Number(el.dataset.count);
      const dur = 1200;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString(locale);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { counters.forEach((c) => (c.textContent = Number(c.dataset.count).toLocaleString(locale))); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => io.observe(c));
  }

  function setupCountdown() {
    const el = document.getElementById("countdown");
    if (!el) return;
    const target = new Date(el.dataset.target || "2026-12-19T09:00:00+01:00").getTime();
    const fields = {
      days: el.querySelector("[data-days]"),
      hours: el.querySelector("[data-hours]"),
      mins: el.querySelector("[data-mins]"),
      secs: el.querySelector("[data-secs]")
    };
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (fields.days) fields.days.textContent = pad(d);
      if (fields.hours) fields.hours.textContent = pad(h);
      if (fields.mins) fields.mins.textContent = pad(m);
      if (fields.secs) fields.secs.textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  function setupTabs() {
    document.querySelectorAll("[data-tabs]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-tab]");
      const scope = group.closest("[data-tab-scope]") || group.parentElement;
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.tab;
          buttons.forEach((b) => b.classList.toggle("active", b === btn));
          scope.querySelectorAll("[data-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.panel !== name;
          });
        });
      });
    });
  }

  function setupRaceFilters() {
    const bar = document.querySelector("[data-race-filters]");
    if (!bar) return;
    const buttons = bar.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-race-region]");
    const count = document.getElementById("raceCount");
    const apply = (value) => {
      let shown = 0;
      cards.forEach((card) => {
        const match = value === "all" || card.dataset.raceRegion === value;
        card.hidden = !match;
        if (match) shown++;
      });
      if (count) count.textContent = pluralRaces(shown);
    };
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        apply(btn.dataset.filter);
      });
    });
    apply("all");
  }

  function setupNewsFilters() {
    const bar = document.querySelector("[data-news-filters]");
    if (!bar) return;
    const buttons = bar.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-news-tag]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        const val = btn.dataset.filter;
        cards.forEach((card) => {
          card.hidden = val !== "all" && card.dataset.newsTag !== val;
        });
      });
    });
  }

  function setupCookie() {
    const bar = document.getElementById("cookieBar");
    const accept = document.getElementById("cookieAccept");
    if (!bar || isStatic) return;
    let stored = null;
    try { stored = localStorage.getItem("wl-cookie-ok"); } catch (e) {}
    if (!stored) setTimeout(() => bar.classList.add("is-visible"), 800);
    if (accept) {
      accept.addEventListener("click", () => {
        try { localStorage.setItem("wl-cookie-ok", "1"); } catch (e) {}
        bar.classList.remove("is-visible");
      });
    }
  }

  function setupNewsletter() {
    const forms = document.querySelectorAll("[data-newsletter]");
    forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const status = form.parentElement.querySelector(".form-status") || form.querySelector(".form-status");
        const input = form.querySelector("input[type=email]");
        if (input && !input.value.includes("@")) {
          if (status) status.textContent = isRU ? "Введите корректный адрес электронной почты." : "Please enter a valid email address.";
          return;
        }
        if (status) status.textContent = isRU ? "Спасибо — вы в списке. Увидимся на старте." : "Thanks — you are on the list. See you at the start line.";
        form.reset();
      });
    });
  }

  function setupLightbox() {
    const figures = document.querySelectorAll("[data-lightbox]");
    if (!figures.length) return;
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<button class="lightbox-close">${isRU ? "Закрыть ×" : "Close ×"}</button><img alt="">`;
    document.body.appendChild(box);
    const img = box.querySelector("img");
    const close = () => { box.classList.remove("is-open"); document.body.style.overflow = ""; };
    figures.forEach((fig) => {
      fig.addEventListener("click", () => {
        const source = fig.querySelector("img");
        if (!source) return;
        img.src = source.src;
        img.alt = source.alt || "";
        box.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });
    box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("lightbox-close")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function setupAnchorOffset() {
    document.querySelectorAll("section[id], article[id]").forEach((el) => {
      el.style.scrollMarginTop = "82px";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectChrome();
    setupMenu();
    setupSearch();
    setupHeaderScroll();
    setupReveal();
    setupCounters();
    setupCountdown();
    setupTabs();
    setupRaceFilters();
    setupNewsFilters();
    setupCookie();
    setupNewsletter();
    setupLightbox();
    setupAnchorOffset();
  });
})();
