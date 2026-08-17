(function () {
  "use strict";

  /* Ano no rodapé */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Menu mobile */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Galeria do hero — troca de foto a cada 10 segundos */
  var gallery = document.getElementById("heroGallery");
  var dotsWrap = document.getElementById("heroGalleryDots");
  if (gallery && typeof HERO_GALLERY_IMAGES !== "undefined" && HERO_GALLERY_IMAGES.length) {
    var slides = HERO_GALLERY_IMAGES.map(function (src, i) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = "Peça produzida por Raphael Augusto";
      img.className = "hero-gallery-slide" + (i === 0 ? " is-active" : "");
      img.loading = i === 0 ? "eager" : "lazy";
      gallery.insertBefore(img, dotsWrap);
      return img;
    });

    var dots = HERO_GALLERY_IMAGES.map(function (_, i) {
      var dot = document.createElement("span");
      dot.className = "hero-gallery-dot" + (i === 0 ? " is-active" : "");
      dotsWrap.appendChild(dot);
      return dot;
    });

    var current = 0;
    var GALLERY_INTERVAL = 5000;

    function goTo(index) {
      slides[current].classList.remove("is-active");
      dots[current].classList.remove("is-active");
      current = index;
      slides[current].classList.add("is-active");
      dots[current].classList.add("is-active");
    }

    function next() {
      goTo((current + 1) % slides.length);
    }

    var timer = slides.length > 1 ? setInterval(next, GALLERY_INTERVAL) : null;

    /* Pausa a troca quando a aba não está visível, para não perder o ritmo */
    document.addEventListener("visibilitychange", function () {
      if (!timer) return;
      if (document.hidden) {
        clearInterval(timer);
        timer = null;
      } else {
        timer = setInterval(next, GALLERY_INTERVAL);
      }
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { goTo(i); });
    });
  }

  /* Ícones técnicos usados como placeholder enquanto não há foto real do projeto */
  var SHAPE_ICONS = {
    block: '<svg viewBox="0 0 100 100"><g fill="none" stroke="var(--cream)" stroke-width="1.6"><rect x="24" y="24" width="52" height="52" rx="3"/><path d="M24 40 H76 M40 24 V76" stroke-dasharray="3 5"/></g></svg>',
    curve: '<svg viewBox="0 0 100 100"><path d="M20 80 C20 40 45 20 80 22" fill="none" stroke="var(--cream)" stroke-width="1.6"/><circle cx="80" cy="22" r="4" fill="var(--cream)"/><circle cx="20" cy="80" r="4" fill="var(--cream)"/></svg>',
    ring: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="28" fill="none" stroke="var(--cream)" stroke-width="1.6"/><circle cx="50" cy="50" r="14" fill="none" stroke="var(--cream)" stroke-width="1.6" stroke-dasharray="3 4"/></svg>',
    blade: '<svg viewBox="0 0 100 100"><path d="M20 78 L70 22 L80 32 L30 82 Z" fill="none" stroke="var(--cream)" stroke-width="1.6"/></svg>',
    coil: '<svg viewBox="0 0 100 100"><path d="M20 50 Q30 20 50 50 Q70 80 80 50" fill="none" stroke="var(--cream)" stroke-width="1.6"/></svg>',
    frame: '<svg viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" fill="none" stroke="var(--cream)" stroke-width="1.6"/><rect x="32" y="32" width="36" height="36" fill="none" stroke="var(--cream)" stroke-width="1.2" stroke-dasharray="2 4"/></svg>'
  };

  function buildCard(project) {
    var card = document.createElement("article");
    card.className = "p-card" + (project.featured ? " featured" : "");

    var media;
    if (project.image) {
      media = document.createElement("img");
      media.src = project.image;
      media.alt = project.title;
      media.loading = "lazy";
    } else {
      media = document.createElement("div");
      media.className = "p-card-placeholder";
      media.innerHTML =
        (SHAPE_ICONS[project.shape] || SHAPE_ICONS.block) +
        '<span class="p-card-corner tl"></span><span class="p-card-corner br"></span>';
    }
    card.appendChild(media);

    var caption = document.createElement("div");
    caption.className = "p-caption";
    caption.innerHTML =
      "<h3>" + project.title + "</h3>" +
      (project.context ? "<p>" + project.context + "</p>" : "");
    card.appendChild(caption);

    return card;
  }

  var grid = document.getElementById("portfolioGrid");
  if (grid && typeof PORTFOLIO_PROJECTS !== "undefined") {
    PORTFOLIO_PROJECTS.forEach(function (project) {
      grid.appendChild(buildCard(project));
    });
  }

  /* Revelar elementos ao rolar */
  var revealTargets = document.querySelectorAll(".p-card");
  if ("IntersectionObserver" in window && revealTargets.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

/* Lightbox — amplia foto ao clicar */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }
  if (lightbox) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });

    document.addEventListener("click", function (e) {
      var img = e.target.closest(" .p-card img");
      if (img) openLightbox(img.src, img.alt);
    });
  }

})();
