(function () {
  "use strict";

  var THEME_KEY = "portfolio-theme";
  var root = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (_) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function applyTheme(theme) {
    if (theme !== "light" && theme !== "dark") {
      theme = "dark";
    }
    root.setAttribute("data-theme", theme);
    setStoredTheme(theme);
  }

  function initTheme() {
    var stored = getStoredTheme();
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
      return;
    }
    var prefersLight =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(prefersLight ? "light" : "dark");
  }

  function toggleTheme() {
    var current = root.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function smoothScrollToHash(hash, pushState) {
    if (!hash || hash === "#") return;
    var id = hash.slice(1);
    var el = document.getElementById(id);
    if (!el) return;
    if (pushState !== false) {
      history.pushState(null, "", hash);
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || !a.getAttribute("href").startsWith("#")) return;
      var href = a.getAttribute("href");
      if (href.length <= 1) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      smoothScrollToHash(href);
    });

    window.addEventListener("popstate", function () {
      smoothScrollToHash(window.location.hash, false);
    });
  }

  function initSectionReveal() {
    var sections = document.querySelectorAll(".section-animate");
    if (!sections.length) return;

    var reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      sections.forEach(function (s) {
        s.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function formatClock(now) {
    return now.toLocaleTimeString("zh-TW", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  }

  function tickClock() {
    var el = document.getElementById("headerClock");
    if (!el) return;
    var now = new Date();
    el.textContent = formatClock(now);
    try {
      el.setAttribute("datetime", now.toISOString());
    } catch (_) {}
  }

  function initClock() {
    tickClock();
    setInterval(tickClock, 1000);
  }

  initTheme();

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", toggleTheme);
    }
    initSmoothScroll();
    initSectionReveal();
    initYear();
    initClock();
  });
})();
