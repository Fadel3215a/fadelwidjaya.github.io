(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Highlight the nav / table-of-contents link for the section in view */
  var tocLinks = document.querySelectorAll(".nav-list a[href^='#'], .cs-toc a[href^='#']");
  var tracked = [];
  tocLinks.forEach(function (link) {
    var target = document.getElementById(link.getAttribute("href").slice(1));
    if (target) tracked.push({ link: link, target: target });
  });

  function setActive() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = null;
    tracked.forEach(function (t) {
      if (t.target.offsetTop <= pos && (!current || t.target.offsetTop > current.target.offsetTop)) current = t;
    });
    tracked.forEach(function (t) {
      var on = t === current;
      t.link.classList.toggle("is-active", on);
      if (on) t.link.setAttribute("aria-current", "true"); else t.link.removeAttribute("aria-current");
    });
  }

  /* Restrained parallax on the hero visual */
  var visual = document.querySelector(".hero-visual");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (tracked.length) setActive();
      document.documentElement.classList.toggle("is-scrolled", window.scrollY > 80);
      if (visual && !reduceMotion && window.scrollY < window.innerHeight * 1.2) {
        visual.style.transform = "translate3d(0," + window.scrollY * 0.18 + "px,0)";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  if (tracked.length) setActive();

  /* Click-to-expand screenshots. Without JS (or <dialog>) the link simply opens the image. */
  var zoomLinks = document.querySelectorAll("a.zoom");
  if (zoomLinks.length && typeof HTMLDialogElement === "function") {
    var box = document.createElement("dialog");
    box.className = "lightbox";
    box.setAttribute("aria-label", "Expanded screenshot");
    box.innerHTML = '<button class="lightbox__close" type="button">Close</button><img alt=""><p class="lightbox__cap"></p>';
    document.body.appendChild(box);
    var boxImg = box.querySelector("img");
    var boxCap = box.querySelector(".lightbox__cap");
    zoomLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var thumb = link.querySelector("img");
        var caption = link.parentNode.querySelector("figcaption");
        boxImg.src = link.href;
        boxImg.alt = thumb ? thumb.alt : "";
        boxCap.textContent = caption ? caption.textContent : "";
        box.showModal();
        box.scrollTop = 0;
      });
    });
    box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (event) { if (event.target === box) box.close(); });
  }

  /* Reveal on scroll: typography rises, media unmasks */
  document.querySelectorAll(".cs-body section").forEach(function (el) { el.classList.add("reveal"); });
  var items = document.querySelectorAll(".reveal, .reveal-media");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  items.forEach(function (el) { observer.observe(el); });
})();
