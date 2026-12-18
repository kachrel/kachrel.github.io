(function () {
  "use strict";

  const I18N = {
    zh: {
      pageTitle: "研究教程 — 张曦月 Xiyue Zhang",
      themeToDark: "深色",
      themeToLight: "浅色",
      nav: [
        { label: "学术研究", href: "index.html?lang=zh#research" },
        { label: "量化实践", href: "index.html?lang=zh#quant" },
        { label: "项目与荣誉", href: "index.html?lang=zh#projects" },
        { label: "研究教程", href: "tutorials.html?lang=zh", active: true },
        { label: "交互演示", href: "demos.html?lang=zh" },
        { label: "简历 CV ↗", href: "cv.html?lang=zh" }
      ],
      kicker: "RESEARCH TUTORIALS & NOTES",
      h1: "研究教程",
      subtitle: "按专题持续沉淀数学基础、机器学习、物理建模、量化金融与高性能计算的推导、直觉与多教材对照笔记。",
      backHome: "← 返回主页",
      featuredTitle: "精选教程",
      allTopic: "全部主题",
      searchPlaceholder: "搜索教程标题、关键词或教材来源…",
      emptyMsg: "没有匹配的教程。",
      countUnit: "篇",
      sourcesLabel: "参考来源：",
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · Fudan University"
    },
    en: {
      pageTitle: "Research Tutorials — Xiyue Zhang",
      themeToDark: "Dark",
      themeToLight: "Light",
      nav: [
        { label: "Research", href: "index.html?lang=en#research" },
        { label: "Quantitative ML", href: "index.html?lang=en#quant" },
        { label: "Projects & Honors", href: "index.html?lang=en#projects" },
        { label: "Tutorials", href: "tutorials.html?lang=en", active: true },
        { label: "Demos", href: "demos.html?lang=en" },
        { label: "Full CV ↗", href: "cv.html?lang=en" }
      ],
      kicker: "RESEARCH TUTORIALS & NOTES",
      h1: "Research Tutorials",
      subtitle: "Structured derivations, geometric intuition, and multi-textbook notes across mathematics, machine learning, polymer physics, quantitative finance, and computing.",
      backHome: "← Homepage",
      featuredTitle: "Featured Tutorials",
      allTopic: "All Topics",
      searchPlaceholder: "Search titles, concepts, or textbook sources…",
      emptyMsg: "No matching tutorials found.",
      countUnit: "tutorials",
      sourcesLabel: "Sources: ",
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Fudan University"
    }
  };

  const isDemos = document.body.dataset.directory === "demos";
  if (isDemos) {
    Object.assign(I18N.zh, {
      pageTitle: "交互演示 — 张曦月 Xiyue Zhang", kicker: "INTERACTIVE RESEARCH",
      h1: "交互演示", subtitle: "调整模型输入，观察研究结果如何变化。",
      searchPlaceholder: "搜索演示名称、模型或关键词…", emptyMsg: "没有匹配的演示。", countUnit: "个演示"
    });
    Object.assign(I18N.en, {
      pageTitle: "Demos — Xiyue Zhang", kicker: "INTERACTIVE RESEARCH",
      h1: "Demos", subtitle: "Change model inputs and explore how the predictions respond.",
      searchPlaceholder: "Search demos, models, or keywords…", emptyMsg: "No matching demos found.", countUnit: "demos"
    });
    for (const t of Object.values(I18N)) {
      for (const n of t.nav) n.active = n.href.startsWith("demos.html");
    }
  }

  const TOPIC_ICONS = {
    all: '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    mathematics: '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L12 5l8 14H4z"/><path d="M8.5 13h7"/></svg>',
    "machine-learning": '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h10M6.5 7.5L10.5 10.5M17.5 7.5L13.5 10.5M10.5 13.5L6.5 16.5M13.5 13.5L17.5 16.5"/></svg>',
    "physics-materials": '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c3-6 6-6 9 0s6 6 9 0"/><path d="M3 12c3 6 6 6 9 0s6-6 9 0" opacity="0.55"/></svg>',
    "quant-finance": '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/></svg>',
    "computing-systems": '<svg class="topic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 6 2 12 8 18"/><polyline points="16 6 22 12 16 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>'
  };

  const state = {
    lang: "zh",
    theme: "light",
    topic: "all",
    query: "",
    manifest: { categories: [], tutorials: [] }
  };

  function initPrefs() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    const qTopic = params.get("topic");
    const savedLang = localStorage.getItem("hp_lang");
    if (qLang === "en" || qLang === "zh") state.lang = qLang;
    else if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;

    if (qTopic) state.topic = qTopic;

    const savedTheme = localStorage.getItem("hp_theme");
    if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const t = I18N[state.lang];
    const el = document.getElementById("theme-toggle");
    if (el) el.textContent = state.theme === "dark" ? t.themeToLight : t.themeToDark;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function topicName(topicId) {
    if (topicId === "all") return I18N[state.lang].allTopic;
    const cat = state.manifest.categories.find(function (c) { return c.id === topicId; });
    if (!cat) return topicId;
    return state.lang === "en" ? (cat.title_en || cat.title) : cat.title;
  }

  function getFilteredTutorials() {
    const q = state.query.trim().toLowerCase();
    return state.manifest.tutorials.filter(function (item) {
      if (state.topic !== "all" && item.topic !== state.topic) return false;
      if (!q) return true;
      const hay = [
        item.title,
        item.title_en,
        item.summary,
        item.summary_en,
        item.code,
        (item.tags || []).join(" "),
        (item.sources || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function render() {
    const t = I18N[state.lang];
    document.title = t.pageTitle;
    document.querySelector(".nav-brand").href = "index.html?lang=" + state.lang;
    document.getElementById("directory-search").setAttribute("aria-label", t.searchPlaceholder);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    applyTheme();

    // Nav
    document.getElementById("nav-links").innerHTML = t.nav.map(function (n) {
      return '<a href="' + n.href + '"' + (n.active ? ' style="color:#fff;font-weight:700;"' : "") + ">" + n.label + "</a>";
    }).join("");

    // Header
    document.getElementById("tut-kicker").textContent = t.kicker;
    document.getElementById("tut-h1").textContent = t.h1;
    document.getElementById("tut-subtitle").textContent = t.subtitle;
    const backBtn = document.getElementById("back-home-btn");
    backBtn.textContent = t.backHome;
    backBtn.href = "index.html?lang=" + state.lang;

    // Featured Tutorials
    const featured = isDemos ? [] : state.manifest.tutorials.filter(function (x) { return x.featured; }).slice(0, 3);
    const featSec = document.getElementById("featured-sec");
    if (featured.length > 0) {
      featSec.hidden = false;
      document.getElementById("featured-title").textContent = t.featuredTitle;
      document.getElementById("featured-grid").innerHTML = featured.map(function (item) {
        const title = state.lang === "en" ? (item.title_en || item.title) : item.title;
        const summary = state.lang === "en" ? (item.summary_en || item.summary) : item.summary;
        const href = "tutorial.html?slug=" + encodeURIComponent(item.slug) + "&lang=" + state.lang;
        return (
          '<a class="featured-card" data-topic="' + esc(item.topic) + '" href="' + href + '">' +
            '<div class="featured-card-meta">' +
              "<span>" + esc(topicName(item.topic)) + "</span>" +
              "<span>" + esc(item.code || "") + "</span>" +
            "</div>" +
            "<h3>" + esc(title) + "</h3>" +
            "<p>" + esc(summary) + "</p>" +
          "</a>"
        );
      }).join("");
    } else {
      featSec.hidden = true;
    }

    // Sidebar Topic Filters
    const counts = { all: state.manifest.tutorials.length };
    state.manifest.categories.forEach(function (c) {
      counts[c.id] = state.manifest.tutorials.filter(function (x) { return x.topic === c.id; }).length;
    });

    const allCats = [{ id: "all", title: t.allTopic, title_en: t.allTopic }].concat(state.manifest.categories);
    document.getElementById("topic-filters").innerHTML = allCats.map(function (c) {
      const label = state.lang === "en" ? (c.title_en || c.title) : c.title;
      const pressed = state.topic === c.id ? "true" : "false";
      const icon = TOPIC_ICONS[c.id] || TOPIC_ICONS.all;
      return (
        '<button type="button" class="topic-btn" data-topic-filter="' + esc(c.id) + '" aria-pressed="' + pressed + '">' +
          icon +
          "<span>" + esc(label) + "</span>" +
          "<small>" + (counts[c.id] || 0) + "</small>" +
        "</button>"
      );
    }).join("");

    document.querySelectorAll("[data-topic-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.topic = btn.getAttribute("data-topic-filter");
        renderDirectoryList();
        document.querySelectorAll("[data-topic-filter]").forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-topic-filter") === state.topic ? "true" : "false");
        });
        document.getElementById("topic-select").value = state.topic;
      });
    });

    const selectEl = document.getElementById("topic-select");
    selectEl.innerHTML = allCats.map(function (c) {
      const label = state.lang === "en" ? (c.title_en || c.title) : c.title;
      return '<option value="' + esc(c.id) + '"' + (state.topic === c.id ? " selected" : "") + ">" + esc(label) + " · " + (counts[c.id] || 0) + "</option>";
    }).join("");

    document.getElementById("directory-search").placeholder = t.searchPlaceholder;
    document.getElementById("directory-empty").textContent = t.emptyMsg;
    document.getElementById("site-footer").innerHTML =
      "<div>" + t.footerLeft + "</div>" +
      '<div><a href="index.html?lang=' + state.lang + '">Homepage</a> · <a href="cv.html?lang=' + state.lang + '">CV</a> · <a href="https://github.com/kachrel" target="_blank" rel="noopener noreferrer">GitHub</a></div>';

    renderDirectoryList();
  }

  function renderDirectoryList() {
    const t = I18N[state.lang];
    const filtered = getFilteredTutorials();
    document.getElementById("results-title").textContent = topicName(state.topic);
    document.getElementById("results-count").textContent = filtered.length + " " + (isDemos && state.lang === "en" && filtered.length === 1 ? "demo" : t.countUnit);

    const emptyEl = document.getElementById("directory-empty");
    const listEl = document.getElementById("explore-list");
    if (filtered.length === 0) {
      emptyEl.hidden = false;
      listEl.innerHTML = "";
      return;
    }
    emptyEl.hidden = true;
    listEl.innerHTML = filtered.map(function (item) {
      const title = state.lang === "en" ? (item.title_en || item.title) : item.title;
      const summary = state.lang === "en" ? (item.summary_en || item.summary) : item.summary;
      const href = "tutorial.html?slug=" + encodeURIComponent(item.slug) + "&lang=" + state.lang;
      const cardLink = isDemos
        ? 'href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer"'
        : 'href="' + href + '"';
      const sourcesHtml = (item.sources || []).map(function (s) {
        return '<span class="tut-source-chip">' + esc(s) + "</span>";
      }).join("");
      return (
        '<article class="tutorial-card" data-topic="' + esc(item.topic) + '">' +
          '<a class="tutorial-card-main" ' + cardLink + '>' +
            '<div class="tutorial-card-top">' +
              '<span class="topic-pill" data-topic="' + esc(item.topic) + '">' + esc(topicName(item.topic)) + "</span>" +
              (item.code ? '<span class="tut-code-badge">' + esc(item.code) + "</span>" : "") +
              (isDemos ? '<span class="tut-date">' + (state.lang === "en" ? "Open demo ↗" : "打开演示 ↗") + "</span>"
                       : '<span class="tut-date">' + esc(item.updated_at || item.date || "") + "</span>") +
            "</div>" +
            "<h3>" + esc(title) + "</h3>" +
            '<p class="tutorial-card-desc">' + esc(summary) + "</p>" +
            (sourcesHtml ? '<div class="tutorial-card-foot">' + sourcesHtml + "</div>" : "") +
          "</a>" +
        "</article>"
      );
    }).join("");
  }

  function bindEvents() {
    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
    });
    document.getElementById("lang-zh").addEventListener("click", function () {
      state.lang = "zh";
      const url = new URL(location.href);
      url.searchParams.set("lang", state.lang);
      history.replaceState(history.state, "", url);
      localStorage.setItem("hp_lang", "zh");
      render();
    });
    document.getElementById("lang-en").addEventListener("click", function () {
      state.lang = "en";
      const url = new URL(location.href);
      url.searchParams.set("lang", state.lang);
      history.replaceState(history.state, "", url);
      localStorage.setItem("hp_lang", "en");
      render();
    });
    document.getElementById("directory-search").addEventListener("input", function (e) {
      state.query = e.target.value || "";
      renderDirectoryList();
    });
    document.getElementById("topic-select").addEventListener("change", function (e) {
      state.topic = e.target.value;
      render();
    });
  }

  initPrefs();
  bindEvents();

  fetch(isDemos ? "demos.json" : "tutorials/manifest.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      state.manifest = isDemos ? {
        categories: data.categories,
        tutorials: data.demos.filter(item => /^https:\/\//.test(item.url))
      } : data;
      render();
    })
    .catch(function (err) {
      console.error("Failed to load directory:", err);
      render();
    });
})();
