/* =========================================================
   ALBERTO CLOCKS - Global behaviour (jQuery)
   visitors, reveal animations, navbar, counters, footer ticker
========================================================= */

/* 1. Visitor counter (saved in the browser) */
try {
  var v = +localStorage.getItem("alberto_visits") || 1000;
  localStorage.setItem("alberto_visits", ++v);
  document.getElementById("visits").textContent = v.toLocaleString();
} catch (e) {
  var vEl = document.getElementById("visits");
  if (vEl) { vEl.textContent = "1,001"; }
}

/* 2. Reveal-on-scroll animation (used by cards, sections, footer) */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("show", "in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;

  function observe(list) {
    var els = list && list.jquery ? list.get() : (list || []);
    els.forEach(function (el, i) {
      if (!el.style.getPropertyValue("--d")) { el.style.setProperty("--d", (i % 4) * 80 + "ms"); }
      if (!io || reduce) { el.classList.add("show", "in"); } else { io.observe(el); }
    });
  }
  window.albertoReveal = observe;

  /* big section containers: reveal as soon as any part is visible
     (a percentage threshold never fires on very tall containers) */
  var ioSection = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("show"); ioSection.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: "0px 0px -60px 0px" }) : null;

  /* automatic targets */
  document.querySelectorAll(".fade-in").forEach(function (el) {
    if (ioSection && !reduce) { ioSection.observe(el); } else { el.classList.add("show"); }
  });
  var auto = document.querySelectorAll(
    ".tech-item, .sup-card, .about-info-card, .about-feature, .store-card, .store-map-card, .contact-card, .accordion-item, .reveal"
  );
  auto.forEach(function (el) { el.classList.add("reveal"); });
  observe(auto);
})();

/* 3. Everything that needs the DOM */
$(document).ready(function () {

  /* --- navbar: solid background after scrolling --- */
  var $top = $("#topbar");
  function onScroll() {
    $top.toggleClass("scrolled", $(window).scrollTop() > 40);
    $("#scrollTopBtn").toggleClass("visible", $(window).scrollTop() > 500);
  }
  $(window).on("scroll", onScroll); onScroll();

  /* --- close mobile menu after clicking a link --- */
  $("#nav .nav-link").on("click", function () {
    var el = document.getElementById("nav");
    if ($(el).hasClass("show")) { bootstrap.Collapse.getOrCreateInstance(el).hide(); }
  });

  /* --- scroll top / bottom buttons --- */
  $("#scrollTopBtn").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 800);
  });
  $("#scrollBottomBtn").on("click", function () {
    $("html, body").animate({ scrollTop: $(document).height() }, 800);
  });

  /* --- hero: stat counters --- */
  var counted = false;
  function runCounters() {
    if (counted) { return; }
    counted = true;
    $(".hero-stats [data-count]").each(function () {
      var $n = $(this), end = parseInt($n.data("count"), 10);
      $({ v: 0 }).animate({ v: end }, {
        duration: 1600, easing: "swing",
        step: function (now) { $n.text(Math.floor(now)); },
        complete: function () { $n.text(end); }
      });
    });
  }
  setTimeout(runCounters, 900);

  /* --- hero: video pause / play + safe autoplay --- */
  var vid = document.getElementById("heroVideo");
  var $toggle = $("#heroVideoToggle");
  if (vid) {
    var p = vid.play();
    if (p && p.catch) { p.catch(function () { $toggle.addClass("paused"); }); }
    $toggle.on("click", function () {
      if (vid.paused) { vid.play(); $toggle.removeClass("paused").attr("aria-label", "Pause background video"); }
      else { vid.pause(); $toggle.addClass("paused").attr("aria-label", "Play background video"); }
    });
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vid.pause(); $toggle.addClass("paused");
    }
  }

  /* --- hero: soft parallax on the glow (desktop only) --- */
  $(window).on("scroll", function () {
    var y = $(window).scrollTop();
    if (y < 900) { $(".hero-video").css("transform", "translateY(" + (y * 0.12) + "px) scale(1.04)"); }
  });

  /* --- footer: year, live date/time, location --- */
  $("#footerYear").text(new Date().getFullYear());

  /* make the ticker loop seamlessly: duplicate its content once */
  var $tick = $("#tickerContent");
  if ($tick.length) {
    $tick.append($tick.children().clone().attr("aria-hidden", "true"));
  }

  function updateFooterTime() {
    var now = new Date();
    $(".js-date").text(now.toLocaleDateString("en-PK", { day: "2-digit", month: "long", year: "numeric" }));
    $(".js-time").text(now.toLocaleTimeString("en-PK"));
  }
  updateFooterTime();
  setInterval(updateFooterTime, 1000);

  $(document).on("click", ".js-share-location", function () {
    var $loc = $(".js-location");
    if (!navigator.geolocation) { $loc.text("Geolocation not supported"); return; }
    $loc.text("Getting location...");
    navigator.geolocation.getCurrentPosition(
      function (pos) { $loc.text(pos.coords.latitude.toFixed(2) + ", " + pos.coords.longitude.toFixed(2)); },
      function () { $loc.text("Location permission denied"); }
    );
  });

  /* --- footer: newsletter --- */
  $("#newsletterForm").on("submit", function (e) {
    e.preventDefault();
    var email = $.trim($("#newsletterEmail").val());
    var $msg = $("#newsletterMsg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $msg.removeClass("ok").text("Please enter a valid email address.");
      return;
    }
    $msg.addClass("ok").text("Welcome to the Alberto Circle! Check your inbox soon.");
    this.reset();
    setTimeout(function () { $msg.text(""); }, 5000);
  });
});
