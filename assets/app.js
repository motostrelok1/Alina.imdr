// Static-site interactions (replaces the original Next.js runtime)
document.addEventListener("DOMContentLoaded", function () {
  // --- mobile menu ---
  var menuBtn = document.querySelector('header button[aria-label="Открыть меню"]');
  var header = document.getElementById("hdr");
  if (menuBtn && header) {
    menuBtn.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- booking buttons: scroll to contacts ---
  document.querySelectorAll(".js-book").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = document.getElementById("contacts");
      if (c) c.scrollIntoView({ behavior: "smooth" });
      else window.location.href = "index.html#contacts";
    });
  });
  // floating action button
  var fab = document.querySelector('button[aria-label="Записаться на консультацию"]');
  if (fab && !fab.classList.contains("js-book")) {
    fab.addEventListener("click", function () {
      var c = document.getElementById("contacts");
      if (c) c.scrollIntoView({ behavior: "smooth" });
      else window.location.href = "index.html#contacts";
    });
  }

  // --- fun-facts rotator ---
  var facts = Array.prototype.slice.call(document.querySelectorAll(".fun-fact-copy"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".gallery-dot"));
  if (facts.length) {
    var current = facts.findIndex(function (f) { return f.classList.contains("is-in"); });
    if (current < 0) current = 0;
    var show = function (i) {
      current = (i + facts.length) % facts.length;
      facts.forEach(function (f, j) {
        f.classList.toggle("is-in", j === current);
        f.setAttribute("aria-hidden", j === current ? "false" : "true");
      });
      dots.forEach(function (d, j) {
        d.classList.toggle("active", j === current);
        if (j === current) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    };
    dots.forEach(function (d, j) { d.addEventListener("click", function () { show(j); }); });
    var prev = document.querySelector('.fun-facts-nav[aria-label="Предыдущий факт"]');
    var next = document.querySelector('.fun-facts-nav[aria-label="Следующий факт"]');
    if (prev) prev.addEventListener("click", function () { show(current - 1); });
    if (next) next.addEventListener("click", function () { show(current + 1); });
    setInterval(function () { show(current + 1); }, 7000);
  }

  // --- blog preview carousel arrows ---
  var track = document.querySelector(".bp-track");
  if (track) {
    var arrows = document.querySelectorAll(".bp-arrow");
    if (arrows[0]) arrows[0].addEventListener("click", function () {
      track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
    });
    if (arrows[1]) arrows[1].addEventListener("click", function () {
      track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
    });
  }

  // --- contact form ---
  var form = document.querySelector(".contacts-form form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.createElement("p");
      note.className = "muted";
      note.style.marginTop = "12px";
      note.textContent = "Спасибо! Заявка пока не подключена к отправке — напишите, пожалуйста, в Telegram или WhatsApp.";
      form.appendChild(note);
      setTimeout(function () { note.remove(); }, 8000);
    });
  }

  // --- sticky header shadow ---
  var hdr = document.getElementById("hdr");
  if (hdr) {
    window.addEventListener("scroll", function () {
      hdr.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });
  }
});

// --- principles: accordion on narrow screens ---
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#principles .sun-ray").forEach(function (ray) {
    ray.addEventListener("click", function () {
      if (window.innerWidth > 960) return;
      var wasOpen = ray.classList.contains("open");
      document.querySelectorAll("#principles .sun-ray.open").forEach(function (r) { r.classList.remove("open"); });
      if (!wasOpen) ray.classList.add("open");
    });
  });
});

/* Keep anchor offsets in sync with the actual fixed header, including font loading. */
document.addEventListener("DOMContentLoaded", function () {
  var header = document.getElementById("hdr");
  if (!header) return;
  function syncHeader() {
    document.documentElement.style.setProperty("--site-header-height", Math.ceil(header.getBoundingClientRect().height) + "px");
  }
  syncHeader();
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(syncHeader).observe(header);
  window.addEventListener("resize", syncHeader, { passive: true });
  if (document.fonts) document.fonts.ready.then(syncHeader);
});
