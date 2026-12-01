(function () {
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hide placeholder links (e.g. LinkedIn) until a real URL is filled in.
  document.querySelectorAll("a[data-placeholder]").forEach(function (a) {
    if (/YOUR-/.test(a.getAttribute("href") || "")) a.style.display = "none";
  });

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // Nav border on scroll
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Active section highlight
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navAnchors.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  // Video helpers: play/pause button on every video
  var pauseIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var playIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>';
  document.querySelectorAll(".video-wrap video:not([controls])").forEach(function (v) {
    var btn = document.createElement("button");
    btn.className = "video-toggle"; btn.type = "button";
    var sync = function () {
      btn.innerHTML = v.paused ? playIcon : pauseIcon;
      btn.setAttribute("aria-label", v.paused ? "Play video" : "Pause video");
    };
    btn.addEventListener("click", function () {
      v.dataset.userPaused = v.paused ? "" : "1";
      if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); }
    });
    v.addEventListener("play", sync); v.addEventListener("pause", sync);
    v.parentNode.appendChild(btn); sync();
  });

  // Hero video: respect reduced motion
  var hero = document.querySelector(".hero video");
  if (hero && reduceMotion) { hero.removeAttribute("autoplay"); hero.pause(); }

  // Lazy videos: load source when near viewport, play while visible, pause when off-screen
  var lazyVids = document.querySelectorAll("video.lazy");
  var loadVid = function (v) {
    if (v.dataset.loaded) return;
    v.querySelectorAll("source[data-src]").forEach(function (s) { s.src = s.dataset.src; });
    v.load(); v.dataset.loaded = "1";
  };
  if ("IntersectionObserver" in window) {
    var vObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (v.closest("[hidden]")) return;
        if (en.isIntersecting) {
          loadVid(v);
          if (!reduceMotion && !v.dataset.userPaused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else if (!v.paused) { v.pause(); }
      });
    }, { rootMargin: "200px 0px", threshold: 0.25 });
    lazyVids.forEach(function (v) { vObs.observe(v); });
  } else {
    lazyVids.forEach(loadVid);
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); rObs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { rObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // Bar-chart tooltips
  var tip = document.querySelector(".tip");
  document.querySelectorAll(".bar[data-tip]").forEach(function (b) {
    b.addEventListener("mouseenter", function () { tip.textContent = b.dataset.tip; tip.hidden = false; });
    b.addEventListener("mousemove", function (e) {
      var x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
      tip.style.left = x + "px"; tip.style.top = (e.clientY - 38) + "px";
    });
    b.addEventListener("mouseleave", function () { tip.hidden = true; });
  });
})();

// Palletization hardware run selector
(function () {
  var vid = document.getElementById("run-video");
  if (!vid) return;
  var cap = document.getElementById("run-caption");
  var cards = document.querySelectorAll(".run-player .fail-card");
  cards.forEach(function (c) {
    c.addEventListener("click", function () {
      if (c.classList.contains("active")) return;
      cards.forEach(function (o) { o.classList.remove("active"); o.setAttribute("aria-selected", "false"); });
      c.classList.add("active"); c.setAttribute("aria-selected", "true");
      var n = c.dataset.run;
      vid.pause();
      vid.poster = "assets/img/poster-pallet-run" + n + ".webp";
      vid.querySelector("source").src = "assets/video/pallet-run" + n + ".mp4";
      vid.setAttribute("aria-label", c.dataset.label);
      vid.load();
      cap.textContent = c.dataset.cap;
    });
  });
})();
