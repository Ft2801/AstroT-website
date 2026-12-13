/* AstroT · comportamento del sito.
   Moduli: anno, scroll fluido (Lenis), preloader, comparsa delle sezioni,
   ancore e indice attivo, domande frequenti, selettore lingua,
   menu mobile, lightbox, copia del codice. */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Anno nel footer ---------- */

  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = currentYear;
  });

  /* ---------- Scroll fluido ---------- */

  let lenis = null;

  if (window.Lenis && !reduceMotion.matches) {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    const frame = (time) => {
      lenis.raf(time);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* Blocca lo scroll senza spostare il contenuto: la barra resta sempre riservata. */
  const setScrollLock = (locked) => {
    document.documentElement.classList.toggle("is-locked", locked);
    if (lenis) {
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
  };

  /* ---------- Preloader ---------- */

  const preloader = document.getElementById("preloader");

  if (preloader) {
    let finished = false;

    const hidePreloader = () => {
      if (finished) return;
      finished = true;
      preloader.classList.add("is-done");
      window.setTimeout(() => {
        preloader.hidden = true;
      }, 520);
    };

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", resolve, { once: true });
      }
    });

    /* I font devono essere pronti prima di mostrare la pagina, per evitare salti di testo. */
    const fontsReady = document.fonts
      ? Promise.all([
          document.fonts.load('400 16px "Space Grotesk"'),
          document.fonts.load('500 16px "Space Grotesk Variable"'),
        ]).then(
          () => document.fonts.ready,
          () => undefined,
        )
      : Promise.resolve();

    const safetyLimit = new Promise((resolve) =>
      window.setTimeout(resolve, 5000),
    );

    Promise.race([Promise.all([pageLoaded, fontsReady]), safetyLimit]).then(
      hidePreloader,
    );

    /* Ritorno dalla cache del browser: il preloader non deve restare visibile. */
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        preloader.hidden = true;
      }
    });
  }

  /* ---------- Comparsa delle sezioni ---------- */

  /* Schede, domande e anteprime compaiono una dopo l'altra, con un breve ritardo tra fratelli. */
  if (!reduceMotion.matches) {
    const staggered =
      ".faq__item, .preview, .download-info__section, .guide__index";
    document.querySelectorAll(staggered).forEach((element) => {
      if (element.closest(".reveal")) return;
      const siblings = [...element.parentElement.children].filter((child) =>
        child.matches(staggered),
      );
      element.classList.add("reveal");
      element.style.transitionDelay = `${Math.min(siblings.indexOf(element), 6) * 70}ms`;
    });
  }

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const siteHeader = document.querySelector(".site-header");

  /* ---------- Ancore e indice attivo ---------- */

  const headerOffset = () => (siteHeader ? siteHeader.offsetHeight + 24 : 24);

  /* I link interni scorrono in modo fluido fino alla sezione, sotto la barra in alto. */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const id = decodeURIComponent(link.getAttribute("href").slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target || link.classList.contains("skip-link")) return;

    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -headerOffset() });
      } else {
        target.scrollIntoView({
          behavior: reduceMotion.matches ? "auto" : "smooth",
        });
      }
      history.replaceState(null, "", `#${id}`);
    });
  });

  /* L'indice laterale evidenzia la sezione che si sta leggendo. */
  document.querySelectorAll(".guide__index").forEach((index) => {
    const links = [...index.querySelectorAll('a[href^="#"]')];
    const sections = links
      .map((link) =>
        document.getElementById(
          decodeURIComponent(link.getAttribute("href").slice(1)),
        ),
      )
      .filter(Boolean);
    if (!sections.length) return;

    const setActive = () => {
      const line = headerOffset() + 40;
      let current = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      links.forEach((link) => {
        const active = link.getAttribute("href") === `#${current.id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    setActive();
    window.addEventListener("scroll", setActive, { passive: true });
  });

  /* ---------- Domande frequenti ---------- */

  /* Apertura e chiusura in dissolvenza; con movimento ridotto resta quella del browser. */
  document.querySelectorAll(".faq__item").forEach((item) => {
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq__answer");
    if (!summary || !answer) return;

    let running = null;

    summary.addEventListener("click", (event) => {
      if (reduceMotion.matches || !answer.animate) return;
      event.preventDefault();

      if (running) running.cancel();
      const opening = !item.open;
      if (opening) item.open = true;

      item.classList.toggle("is-closing", !opening);
      running = answer.animate(
        [{ opacity: opening ? 0 : 1 }, { opacity: opening ? 1 : 0 }],
        {
          duration: opening ? 260 : 180,
          easing: "ease",
        },
      );
      running.onfinish = () => {
        running = null;
        item.classList.remove("is-closing");
        if (!opening) item.open = false;
      };
    });
  });

  /* ---------- Selettore lingua ---------- */

  const languageSwitchers = [...document.querySelectorAll("[data-language]")];

  const setLanguageOpen = (switcher, open) => {
    switcher.classList.toggle("is-open", open);
    switcher
      .querySelector(".lang__toggle")
      .setAttribute("aria-expanded", String(open));
  };

  const closeLanguageMenus = (except = null) => {
    languageSwitchers.forEach((switcher) => {
      if (switcher !== except) setLanguageOpen(switcher, false);
    });
  };

  languageSwitchers.forEach((switcher) => {
    const toggle = switcher.querySelector(".lang__toggle");

    toggle.addEventListener("click", () => {
      const open = !switcher.classList.contains("is-open");
      closeLanguageMenus(switcher);
      setLanguageOpen(switcher, open);
    });
  });

  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest("[data-language]")) closeLanguageMenus();
  });

  /* ---------- Menu mobile ---------- */

  const menu = document.getElementById("mobile-menu");
  const menuToggle = document.querySelector(".menu-toggle");
  const inertTargets = [...document.querySelectorAll("main, .site-footer")];
  const mobileMedia = window.matchMedia("(min-width: 781px)");

  const menuFocusable = () =>
    menu ? [...menu.querySelectorAll("a"), menuToggle] : [];

  const setMenuOpen = (open, restoreFocus = true) => {
    if (!menu || !menuToggle) return;

    document.body.classList.toggle("is-menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? menuToggle.dataset.labelClose : menuToggle.dataset.labelOpen,
    );
    inertTargets.forEach((element) => {
      element.inert = open;
    });
    closeLanguageMenus();
    setScrollLock(open);

    if (open) {
      menu.querySelector("a").focus({ preventScroll: true });
    } else if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(!document.body.classList.contains("is-menu-open"));
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const openLanguage = languageSwitchers.find((switcher) =>
        switcher.classList.contains("is-open"),
      );
      if (openLanguage) {
        setLanguageOpen(openLanguage, false);
        openLanguage.querySelector(".lang__toggle").focus();
      } else if (document.body.classList.contains("is-menu-open")) {
        setMenuOpen(false);
      }
      return;
    }

    if (!document.body.classList.contains("is-menu-open")) return;

    if (event.key === "Tab") {
      const items = menuFocusable();
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* Tornando alla vista desktop il menu mobile si chiude da solo. */
  mobileMedia.addEventListener("change", (event) => {
    if (event.matches && document.body.classList.contains("is-menu-open")) {
      setMenuOpen(false, false);
    }
  });

  /* ---------- Lightbox ---------- */

  const lightbox = document.getElementById("lightbox");

  if (lightbox) {
    const image = lightbox.querySelector(".lightbox__image");
    const stage = lightbox.querySelector(".lightbox__stage");
    const closeButton = lightbox.querySelector("[data-lightbox-close]");
    const fitButton = lightbox.querySelector("[data-lightbox-fit]");
    const triggers = [...document.querySelectorAll("[data-lightbox]")];

    const MAX_SCALE = 20;
    const DOUBLE_TAP_SCALE = 2.5;

    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    let opener = null;
    let suppressClick = false;

    const pointers = new Map();
    let drag = null;
    let pinch = null;

    /* Zoom massimo: almeno MAX_SCALE volte la finestra, e comunque 8 volte i pixel originali. */
    const fitWidth = () =>
      image.offsetWidth > 0 && image.naturalWidth > 0
        ? image.offsetWidth / image.naturalWidth
        : 1;
    const maxScale = () => Math.max(MAX_SCALE, 8 / fitWidth());
    const clampScale = (value) => Math.min(maxScale(), Math.max(1, value));

    const stageCenter = () => {
      const rect = stage.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    };

    const render = () => {
      if (scale <= 1) {
        offsetX = 0;
        offsetY = 0;
      }
      image.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
      image.style.cursor = scale > 1 ? "grab" : "zoom-in";
      /* Oltre i pixel originali niente sfumatura: si vedono i singoli pixel. */
      image.style.imageRendering =
        scale * fitWidth() >= 1 ? "pixelated" : "auto";
    };

    image.addEventListener("load", render);

    const resetView = () => {
      scale = 1;
      offsetX = 0;
      offsetY = 0;
      render();
    };

    /* Ingrandisce mantenendo fermo il punto (x, y) dello schermo. */
    const zoomAt = (nextScale, x, y) => {
      const center = stageCenter();
      const px = x === undefined ? center.x : x;
      const py = y === undefined ? center.y : y;
      const ratio = clampScale(nextScale) / scale;

      offsetX = px - center.x - ratio * (px - center.x - offsetX);
      offsetY = py - center.y - ratio * (py - center.y - offsetY);
      scale = clampScale(nextScale);
      render();
    };

    const openLightbox = (trigger) => {
      opener = trigger;
      image.src = trigger.getAttribute("href");
      image.alt = trigger.querySelector("img")?.alt || "";
      resetView();
      lightbox.hidden = false;
      setScrollLock(true);
      closeButton.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      resetView();
      image.removeAttribute("src");
      setScrollLock(false);
      if (opener) opener.focus({ preventScroll: true });
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        openLightbox(trigger);
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    fitButton.addEventListener("click", resetView);

    stage.addEventListener("click", (event) => {
      if (suppressClick || event.target === image || scale > 1) return;
      closeLightbox();
    });

    stage.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        zoomAt(
          scale * Math.exp(-event.deltaY * 0.002),
          event.clientX,
          event.clientY,
        );
      },
      { passive: false },
    );

    image.addEventListener("dblclick", (event) => {
      if (scale > 1) {
        resetView();
      } else {
        zoomAt(DOUBLE_TAP_SCALE, event.clientX, event.clientY);
      }
    });

    /* Mouse, dito e penna passano dagli stessi eventi. Due puntatori attivi = pizzico. */
    const startGesture = () => {
      const points = [...pointers.values()];
      if (points.length === 2) {
        const [a, b] = points;
        pinch = {
          distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
          scale,
          offsetX,
          offsetY,
          mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        };
        drag = null;
      } else if (points.length === 1) {
        drag = {
          x: points[0].x,
          y: points[0].y,
          offsetX,
          offsetY,
          moved: false,
        };
        pinch = null;
      }
    };

    stage.addEventListener("pointerdown", (event) => {
      if (lightbox.hidden) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      startGesture();
    });

    stage.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const distance = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const center = stageCenter();
        const nextScale = clampScale(pinch.scale * (distance / pinch.distance));
        const ratio = nextScale / pinch.scale;

        offsetX =
          mid.x - center.x - ratio * (pinch.mid.x - center.x - pinch.offsetX);
        offsetY =
          mid.y - center.y - ratio * (pinch.mid.y - center.y - pinch.offsetY);
        scale = nextScale;
        suppressClick = true;
        render();
      } else if (drag && scale > 1) {
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
        offsetX = drag.offsetX + dx;
        offsetY = drag.offsetY + dy;
        if (drag.moved) suppressClick = true;
        render();
      }
    });

    const endPointer = (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.delete(event.pointerId);
      startGesture();
      if (pointers.size === 0) {
        drag = null;
        pinch = null;
        if (suppressClick) {
          window.setTimeout(() => {
            suppressClick = false;
          }, 300);
        }
      }
    };

    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomAt(scale * 1.25);
      } else if (event.key === "-") {
        event.preventDefault();
        zoomAt(scale / 1.25);
      } else if (event.key === "0") {
        event.preventDefault();
        resetView();
      } else if (event.key === "Tab") {
        /* Il tab resta nel dialogo: Adatta alla finestra, poi Chiudi. */
        event.preventDefault();
        const focusable = [fitButton, closeButton];
        const index = focusable.indexOf(document.activeElement);
        const next = event.shiftKey
          ? index <= 0
            ? focusable.length - 1
            : index - 1
          : index === -1 || index === focusable.length - 1
            ? 0
            : index + 1;
        focusable[next].focus();
      }
    });
  }

  /* ---------- Copia del codice ---------- */

  document.querySelectorAll("[data-copy]").forEach((button) => {
    const block = button.closest(".code");
    const code = block.querySelector("code");
    const status = block.querySelector(".code__status");
    const copyIcon = button.querySelector(".icon-copy");
    const doneIcon = button.querySelector(".icon-check");
    let resetTimer = 0;

    const showDone = (done) => {
      copyIcon.hidden = done;
      doneIcon.hidden = !done;
    };

    button.addEventListener("click", async () => {
      window.clearTimeout(resetTimer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = button.dataset.statusDone;
        button.setAttribute("aria-label", button.dataset.labelDone);
        showDone(true);
      } catch {
        status.textContent = button.dataset.statusError;
        showDone(false);
      }
      resetTimer = window.setTimeout(() => {
        showDone(false);
        button.setAttribute("aria-label", button.dataset.label);
      }, 1500);
    });
  });
})();
