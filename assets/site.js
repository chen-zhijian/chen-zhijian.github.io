(() => {
  "use strict";

  const html = document.documentElement;
  const key = "zhijian-chen.language";
  const chinese = "zh-Hans";

  // Only a choice made with the language buttons overrides the English HTML.
  function preference() {
    for (const store of ["localStorage", "sessionStorage"]) {
      try {
        const value = window[store].getItem(key);
        if (value === chinese || value === "en") return value;
      } catch { /* Storage may be disabled. */ }
    }
    return null;
  }

  function save(lang) {
    for (const store of ["localStorage", "sessionStorage"]) {
      try {
        window[store].setItem(key, lang);
        return;
      } catch { /* Still allow in-page switching without storage. */ }
    }
  }

  html.lang = preference() || "en";

  document.addEventListener("DOMContentLoaded", () => {
    const all = (selector) => Array.from(document.querySelectorAll(selector));
    const head = document.querySelector(".masthead");
    const buttons = all("[data-language]");
    const title = document.querySelector("title");
    const description = document.querySelector('meta[name="description"]');
    const english = { title: document.title, description: description.content };
    const fields = ["aria-label", "alt", "placeholder"].flatMap(attr =>
      all("[data-zh-" + attr + "]").map(node => ({ node, attr }))
    );

    // Use stable, shared elements as landmarks. Comparing document percentages
    // would move the reader to a different paper when the paragraphs reflow.
    const landmarks = all("main h1, main h2, main h3, main p, main li, .actions, .formula, .references, .downloads, .footer");
    function readingPoint() {
      if (window.scrollY < 2) return () => window.scrollTo(0, 0);
      const ceiling = Math.max(0, head.getBoundingClientRect().bottom);
      const aim = ceiling + 30;
      let nearest, distance = Infinity;
      for (const el of landmarks) {
        const box = el.getBoundingClientRect();
        if (!box.height || box.bottom < ceiling || box.top > window.innerHeight) continue;
        if (getComputedStyle(el).position === "sticky") continue;
        const gap = Math.max(box.top - aim, aim - box.bottom, 0);
        // A guide's overview can share the reading line with several
        // successive chapters. Anchor to the individual entry in that case.
        if (gap === 0 && el.matches(".toc li")) {
          nearest = { el, box };
          break;
        }
        if (gap < distance || (gap === distance && Math.abs(box.top - ceiling) < Math.abs(nearest.box.top - ceiling))) {
          nearest = { el, box };
          distance = gap;
        }
      }
      if (!nearest) return () => {};
      const { el, box } = nearest;
      const part = box.top < ceiling ? Math.min(1, (aim - box.top) / box.height) : 0;
      const offset = box.top + part * box.height - ceiling;
      return () => {
        const rect = el.getBoundingClientRect();
        const target = Math.max(0, head.getBoundingClientRect().bottom) + offset;
        window.scrollBy(0, rect.top + part * rect.height - target);
      };
    }

    const sections = all('.masthead nav a[href^="#"]').map(link =>
      ({ link, el: document.getElementById(link.hash.slice(1)) })
    );
    function markSection() {
      const limit = Math.max(0, head.getBoundingClientRect().bottom) + 55;
      const atEnd = window.scrollY + window.innerHeight >= html.scrollHeight - 2;
      let current;
      for (const item of sections) {
        if (atEnd || item.el.getBoundingClientRect().top <= limit) current = item;
      }
      for (const item of sections) {
        if (item === current) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      }
    }

    let report = () => {};
    let revision = 0;
    function translate(lang, preserve = true) {
      const restore = preserve && readingPoint();
      const token = ++revision;
      html.lang = lang;
      const cn = lang === chinese;
      const prefix = cn ? "data-zh-" : "data-en-";
      document.title = cn ? title.dataset.zh : english.title;
      description.content = cn ? description.dataset.zh : english.description;
      for (const { node, attr } of fields) node.setAttribute(attr, node.getAttribute(prefix + attr));
      for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.language === lang));
      report();
      if (restore) {
        restore();
        // A previously unused typeface may arrive after the first layout.
        const after = window.scrollY;
        document.fonts?.ready.then(() => {
          if (revision === token && Math.abs(window.scrollY - after) < 2) restore();
        });
      }
      markSection();
    }
    for (const button of buttons) {
      button.addEventListener("click", () => {
        const lang = button.dataset.language;
        save(lang);
        if (html.lang !== lang) translate(lang);
      });
    }
    function syncLanguage() {
      const value = preference();
      if (value && value !== html.lang) translate(value);
    }
    window.addEventListener("pageshow", syncLanguage);
    window.addEventListener("storage", e => {
      if (e.key === key) syncLanguage();
    });

    for (const toggle of all(".toggle")) {
      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        toggle.closest(".work, .volume").classList.toggle("expanded", !open);
      });
    }

    const search = document.querySelector(".search input");
    let revealAll = () => {};
    if (search) {
      const clear = document.querySelector(".search button");
      const filters = all("[data-filter]");
      const empty = document.querySelector(".empty");
      const count = document.querySelector(".count");
      const status = document.getElementById("results-status");
      const normalize = text => text.normalize("NFKD").replace(/\p{Mark}/gu, "")
        .toLowerCase().replace(/[\s.,，。:：–—-]+/g, " ").trim();
      const works = all(".work").map(node => {
        // Both languages stay searchable, including the text of closed summaries.
        const corpus = Array.from(node.querySelectorAll("h3, .meta, .prompt, .abstract, .actions a"))
          .map(el => el.textContent).join(" ");
        return { node, text: normalize(corpus + " " + node.id) };
      });
      let selected = "all";
      let visible = works.length;
      report = () => {
        status.textContent = html.lang === chinese ? "共 " + visible + " 项研究成果" :
          visible + (visible === 1 ? " work" : " works");
      };

      function filter() {
        const terms = normalize(search.value).split(" ");
        visible = 0;
        for (const { node, text } of works) {
          const show = (selected === "all" || node.dataset.type === selected)
            && terms.every(term => text.includes(term));
          node.hidden = !show;
          if (show) visible++;
        }
        for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.filter === selected));
        empty.hidden = visible !== 0;
        clear.hidden = !search.value;
        count.textContent = visible;
        report();
        markSection();
      }
      function reset() {
        selected = "all";
        search.value = "";
        filter();
      }
      for (const button of filters) button.addEventListener("click", () => {
        selected = button.dataset.filter;
        filter();
      });
      search.addEventListener("input", filter);
      clear.addEventListener("click", () => {
        search.value = "";
        filter();
        search.focus();
      });
      empty.querySelector("button").addEventListener("click", () => {
        reset();
        search.focus();
      });
      revealAll = reset;
      window.addEventListener("pageshow", filter);
      filter();
    }

    // Follow direct links to sections even when a filter or disclosure hides them.
    function showTarget() {
      const target = document.getElementById(location.hash.slice(1));
      const item = target?.closest(".work, .volume");
      if (!item) return;
      let reposition = item.hidden;
      if (item.hidden) revealAll();
      if (target.matches(".abstract, .volume .toc") && !item.classList.contains("expanded")) {
        item.querySelector(".toggle").click();
        reposition = true;
      }
      if (reposition) target.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", showTarget);

    const dialog = document.getElementById("torus-detail");
    if (dialog?.showModal) {
      document.querySelector(".zoom").addEventListener("click", () => dialog.showModal());
      dialog.addEventListener("click", e => {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      });
    } else {
      document.querySelector(".zoom")?.remove();
    }
    html.classList.add("ready");
    translate(html.lang, false);
    showTarget();
    window.addEventListener("scroll", markSection, { passive: true });
    window.addEventListener("resize", markSection);
    window.addEventListener("pageshow", markSection);
  });
})();
