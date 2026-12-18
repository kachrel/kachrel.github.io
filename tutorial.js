(function () {
  "use strict";

  const I18N = {
    zh: {
      themeToDark: "深色",
      themeToLight: "浅色",
      nav: [
        { label: "学术研究", href: "index.html?lang=zh#research" },
        { label: "量化实践", href: "index.html?lang=zh#quant" },
        { label: "项目与荣誉", href: "index.html?lang=zh#projects" },
        { label: "研究教程", href: "tutorials.html?lang=zh", active: true },
        { label: "交互演示", href: "https://app.yxliu.group/BCP-GraphRPA/" },
        { label: "简历 CV ↗", href: "cv.html?lang=zh" }
      ],
      tutorialsHome: "研究教程",
      tocTitle: "本篇目录",
      sourcesTitle: "参考教材与出处",
      prevLabel: "← 上一篇",
      nextLabel: "下一篇 →",
      notFound: "未找到该篇教程，请返回教程目录查看。",
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · Fudan University"
    },
    en: {
      themeToDark: "Dark",
      themeToLight: "Light",
      nav: [
        { label: "Research", href: "index.html?lang=en#research" },
        { label: "Quantitative ML", href: "index.html?lang=en#quant" },
        { label: "Projects & Honors", href: "index.html?lang=en#projects" },
        { label: "Tutorials", href: "tutorials.html?lang=en", active: true },
        { label: "Demos", href: "https://app.yxliu.group/BCP-GraphRPA/" },
        { label: "Full CV ↗", href: "cv.html?lang=en" }
      ],
      tutorialsHome: "Tutorials",
      tocTitle: "On This Page",
      sourcesTitle: "Textbook & Source References",
      prevLabel: "← Previous",
      nextLabel: "Next →",
      notFound: "Tutorial not found. Please return to the tutorial directory.",
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Fudan University"
    }
  };

  const state = {
    lang: "zh",
    theme: "light",
    slug: "",
    manifest: { categories: [], tutorials: [] },
    markdownRaw: ""
  };

  function initPrefs() {
    const params = new URLSearchParams(window.location.search);
    state.slug = params.get("slug") || "";
    const qLang = params.get("lang");
    const savedLang = localStorage.getItem("hp_lang");
    if (qLang === "en" || qLang === "zh") state.lang = qLang;
    else if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;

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

  function stripFrontmatter(md) {
    return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "");
  }

  function topicName(topicId) {
    const cat = state.manifest.categories.find(function (c) { return c.id === topicId; });
    if (!cat) return topicId;
    return state.lang === "en" ? (cat.title_en || cat.title) : cat.title;
  }

  function renderArticle() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    applyTheme();

    document.getElementById("nav-links").innerHTML = t.nav.map(function (n) {
      return '<a href="' + n.href + '"' + (n.active ? ' style="color:#fff;font-weight:700;"' : "") + ">" + n.label + "</a>";
    }).join("");
    document.getElementById("toc-title").textContent = t.tocTitle;
    document.getElementById("site-footer").innerHTML =
      "<div>" + t.footerLeft + "</div>" +
      '<div><a href="tutorials.html?lang=' + state.lang + '">' + t.tutorialsHome + '</a> · <a href="index.html?lang=' + state.lang + '">Homepage</a></div>';

    const item = state.manifest.tutorials.find(function (x) { return x.slug === state.slug; });
    if (!item) {
      document.getElementById("article-title").textContent = t.notFound;
      document.getElementById("article-body").innerHTML =
        '<p><a href="tutorials.html?lang=' + state.lang + '">← ' + t.tutorialsHome + "</a></p>";
      return;
    }

    const code = state.lang === "en" ? (item.code_en || item.code) : item.code;
    const sources = state.lang === "en" ? (item.sources_en || item.sources) : item.sources;
    const title = state.lang === "en" ? (item.title_en || item.title) : item.title;
    const summary = state.lang === "en" ? (item.summary_en || item.summary) : item.summary;
    document.title = title + " — Xiyue Zhang";

    document.getElementById("article-breadcrumb").innerHTML =
      '<a href="tutorials.html?lang=' + state.lang + '">' + t.tutorialsHome + "</a>" +
      "<span>/</span>" +
      '<a href="tutorials.html?topic=' + encodeURIComponent(item.topic) + "&lang=" + state.lang + '">' + esc(topicName(item.topic)) + "</a>" +
      (code ? "<span>/</span><span>" + esc(code) + "</span>" : "");

    document.getElementById("article-title").textContent = title;
    document.getElementById("article-summary").textContent = summary;
    document.getElementById("article-meta").innerHTML =
      '<span class="topic-pill" data-topic="' + esc(item.topic) + '">' + esc(topicName(item.topic)) + "</span>" +
      (code ? '<span class="tut-code-badge">' + esc(code) + "</span>" : "") +
      "<span>" + esc(item.updated_at || item.date || "") + "</span>" +
      (item.version ? '<span class="mono">v' + esc(item.version) + "</span>" : "");

    // Render Markdown + KaTeX
    const bodyEl = document.getElementById("article-body");
    const cleanMd = stripFrontmatter(state.markdownRaw);
    if (window.marked) {
      // Protect LaTeX blocks before marked parses underscores/backslashes
      const mathHolders = [];
      const protectedMd = cleanMd
        .replace(/\$\$[\s\S]+?\$\$/g, function (m) {
          mathHolders.push(m);
          return "%%MATH_BLOCK_" + (mathHolders.length - 1) + "%%";
        })
        .replace(/(^|[^\\])\$([^\$\n]+?)\$/g, function (full, pre, inner) {
          mathHolders.push("$" + inner + "$");
          return pre + "%%MATH_BLOCK_" + (mathHolders.length - 1) + "%%";
        });
      let html = window.marked.parse(protectedMd, { gfm: true, breaks: false });
      html = html.replace(/%%MATH_BLOCK_(\d+)%%/g, function (_, idx) {
        return mathHolders[Number(idx)];
      });
      bodyEl.innerHTML = html;
    } else {
      bodyEl.textContent = cleanMd;
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(bodyEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }

    // Build TOC from h2/h3
    const headings = Array.from(bodyEl.querySelectorAll("h2, h3"));
    const tocList = document.getElementById("toc-list");
    tocList.innerHTML = headings.map(function (h, i) {
      const id = "sec-" + i;
      h.id = id;
      const cls = h.tagName.toLowerCase() === "h3" ? "toc-h3" : "toc-h2";
      return '<li class="' + cls + '"><a href="#' + id + '">' + esc(h.textContent) + "</a></li>";
    }).join("");
    document.getElementById("article-toc").style.display = headings.length ? "" : "none";

    // Sources box
    const srcBox = document.getElementById("article-sources");
    if (sources && sources.length) {
      srcBox.hidden = false;
      srcBox.innerHTML =
        "<h4>" + t.sourcesTitle + "</h4>" +
        '<div class="tutorial-card-foot">' +
        sources.map(function (s) {
          return '<span class="tut-source-chip">' + esc(s) + "</span>";
        }).join("") +
        "</div>";
    } else {
      srcBox.hidden = true;
    }

    // Prev / Next within same topic
    const sameTopic = state.manifest.tutorials.filter(function (x) { return x.topic === item.topic; });
    const idx = sameTopic.findIndex(function (x) { return x.slug === item.slug; });
    const prev = idx > 0 ? sameTopic[idx - 1] : null;
    const next = idx >= 0 && idx < sameTopic.length - 1 ? sameTopic[idx + 1] : null;
    const pager = document.getElementById("article-pager");
    let pagerHtml = "";
    if (prev) {
      const pt = state.lang === "en" ? (prev.title_en || prev.title) : prev.title;
      pagerHtml +=
        '<a class="pager-link" href="tutorial.html?slug=' + encodeURIComponent(prev.slug) + "&lang=" + state.lang + '">' +
          '<span class="pager-dir">' + t.prevLabel + "</span>" +
          '<span class="pager-title">' + esc(pt) + "</span>" +
        "</a>";
    } else {
      pagerHtml += "<div></div>";
    }
    if (next) {
      const nt = state.lang === "en" ? (next.title_en || next.title) : next.title;
      pagerHtml +=
        '<a class="pager-link" style="text-align:right;" href="tutorial.html?slug=' + encodeURIComponent(next.slug) + "&lang=" + state.lang + '">' +
          '<span class="pager-dir">' + t.nextLabel + "</span>" +
          '<span class="pager-title">' + esc(nt) + "</span>" +
        "</a>";
    }
    pager.innerHTML = pagerHtml;
  }

  function bindEvents() {
    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
    });
    for (const lang of ["zh", "en"]) {
      document.getElementById("lang-" + lang).addEventListener("click", function () {
        state.lang = lang;
        const url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(history.state, "", url);
        localStorage.setItem("hp_lang", lang);
        loadArticle();
      });
    }
  }

  const bodies = new Map();
  let revision = 0;
  async function loadArticle() {
    const ticket = ++revision;
    const item = state.manifest.tutorials.find(x => x.slug === state.slug);
    if (!item) { renderArticle(); return; }
    const suffix = state.lang === "en" && item.has_english_body ? ".en.md" : ".md";
    const path = "tutorials/posts/" + encodeURIComponent(item.slug) + suffix;
    if (!bodies.has(path)) {
      bodies.set(path, fetch(path, {cache: "no-cache"}).then(response => {
        if (!response.ok) throw Error("Could not load " + path);
        return response.text();
      }).catch(error => { bodies.delete(path); throw error; }));
    }
    const markdown = await bodies.get(path);
    if (ticket !== revision) return;
    const headings = [...document.querySelectorAll("#article-body h2, #article-body h3")];
    const section = headings.findLast(h => h.getBoundingClientRect().top <= 90);
    const top = section && section.getBoundingClientRect().top;
    state.markdownRaw = markdown;
    renderArticle();
    if (section) {
      const target = document.getElementById(section.id);
      if (target) window.scrollBy({top: target.getBoundingClientRect().top - top, behavior: "instant"});
    } else if (!headings.length && /^#sec-\d+$/.test(location.hash)) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }

  initPrefs();
  bindEvents();

  fetch("tutorials/manifest.json?v=" + Date.now())
    .then(function (r) { return r.json(); })
    .then(function (data) {
      state.manifest = data;
      return loadArticle();
    })
    .catch(function (err) {
      console.error("Failed to load tutorial:", err);
      renderArticle();
    });
})();
