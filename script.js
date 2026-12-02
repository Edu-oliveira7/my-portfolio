document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const themes = [
    { id: "a", name: "Lima" },
    { id: "b", name: "Violeta" },
    { id: "c", name: "Teal" },
  ];
  const themeToggle = document.querySelector(".theme-toggle");
  const themeStorageKey = "eduardo-portfolio-theme";
  const savedTheme = localStorage.getItem(themeStorageKey);
  let currentTheme = themes.some((theme) => theme.id === savedTheme) ? savedTheme : "a";

  const applyTheme = (themeId) => {
    const theme = themes.find((item) => item.id === themeId);
    if (!theme) return;

    currentTheme = themeId;
    document.documentElement.dataset.t = themeId;
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", `Tema ${theme.name}. Ative para trocar o tema`);
      themeToggle.title = `Tema ${theme.name}`;
      const themeName = themeToggle.querySelector(".theme-name");
      if (themeName) themeName.textContent = theme.name;
    }

    const themeColor = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  };

  applyTheme(currentTheme);
  themeToggle?.addEventListener("click", () => {
    const currentIndex = themes.findIndex((theme) => theme.id === currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    applyTheme(nextTheme.id);
    localStorage.setItem(themeStorageKey, nextTheme.id);
  });

  const intro = document.getElementById("intro");
  const introText = document.getElementById("intro-text");
  const introSkip = document.querySelector(".intro-skip");
  const introSeenKey = "eduardo-portfolio-intro-seen";

  let introTimer = null;

  const finishIntro = () => {
    if (!intro) return;
    window.clearTimeout(introTimer);
    intro.classList.add("hidden");
    document.body.classList.remove("intro-active");
    sessionStorage.setItem(introSeenKey, "true");
  };

  const playIntro = () => {
    if (!intro || !introText) return;
    document.body.classList.add("intro-active");
    const name = "Eduardo Oliveira";
    let index = 0;

    if (reducedMotion) {
      introText.textContent = name;
      introTimer = window.setTimeout(finishIntro, 350);
      return;
    }

    const typeNext = () => {
      introText.textContent = name.slice(0, index);
      index += 1;
      if (index <= name.length) {
        introTimer = window.setTimeout(typeNext, 70);
      } else {
        introTimer = window.setTimeout(finishIntro, 650);
      }
    };

    introTimer = window.setTimeout(typeNext, 250);
  };

  if (intro && sessionStorage.getItem(introSeenKey) !== "true") {
    playIntro();
  } else if (intro) {
    intro.classList.add("hidden");
  }

  introSkip?.addEventListener("click", finishIntro);

  const nav = document.getElementById("navbar");
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const menuClose = document.querySelector(".menu-close");

  const closeMenu = () => {
    menu?.classList.remove("open");
    menu?.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    menu?.classList.add("open");
    menu?.setAttribute("aria-hidden", "false");
    menuToggle?.setAttribute("aria-expanded", "true");
    menuToggle?.setAttribute("aria-label", "Fechar menu");
    document.body.classList.add("menu-open");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });
  menuClose?.addEventListener("click", closeMenu);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      history.pushState(null, "", href);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const sections = [...document.querySelectorAll("main > section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-links a[data-section]")];

  const updatePage = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 24);

    const marker = window.innerHeight * 0.32;
    let current = "";
    sections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top <= marker && bounds.bottom > marker) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === current);
    });
  };

  window.addEventListener("scroll", updatePage, { passive: true });
  updatePage();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px" });

    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("visible"));
  }

  const hero = document.querySelector(".hero");
  const object = document.querySelector(".hero-object");
  if (hero && object && !reducedMotion) {
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      object.style.setProperty("--pointer-x", `${x}px`);
      object.style.setProperty("--pointer-y", `${y - Math.min(window.scrollY * 0.04, 24)}px`);
      frame = 0;
    };

    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 14;
      y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      x = 0;
      y = 0;
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
  }
});
