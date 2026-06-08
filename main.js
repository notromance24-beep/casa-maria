/* Casa María — Main interactions and effects */

(function () {
  "use strict";

  const app = window.__CASAM;
  const { qs, qsa, on, safe, lerp, isMobile } = app;

  // Init Splash
  safe(() => {
    const splash = qs("#splash");
    if (!splash) return;
    setTimeout(() => {
      splash.classList.add("hide");
      setTimeout(() => {
        splash.style.display = "none";
      }, 800);
    }, 1200);
  }, "splash");

  // Init Navigation
  safe(() => {
    const nav = qs("#nav");
    if (!nav) return;

    on(window, "scroll", () => {
      const scrolled = window.scrollY > 50;
      if (scrolled && !nav.classList.contains("solid")) {
        nav.classList.add("solid");
      } else if (!scrolled && nav.classList.contains("solid")) {
        nav.classList.remove("solid");
      }
    });

    qsa(".nav-link").forEach((link) => {
      on(link, "click", () => {
        link.classList.add("active");
        qsa(".nav-link").forEach((l) => {
          if (l !== link) l.classList.remove("active");
        });
      });
    });
  }, "nav");

  // Init Mesh Gradient Animation
  safe(() => {
    const mesh = qs(".hero-mesh");
    if (!mesh) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    on(document, "mousemove", (e) => {
      mouseX = lerp(mouseX, e.clientX, 0.05);
      mouseY = lerp(mouseY, e.clientY, 0.05);

      const x = (mouseX / window.innerWidth) * 100;
      const y = (mouseY / window.innerHeight) * 100;

      document.documentElement.style.setProperty("--mesh-x", x + "%");
      document.documentElement.style.setProperty("--mesh-y", y + "%");

      const x2 = ((window.innerWidth - mouseX) / window.innerWidth) * 100;
      const y2 = ((window.innerHeight - mouseY) / window.innerHeight) * 100;

      document.documentElement.style.setProperty("--mesh-x2", x2 + "%");
      document.documentElement.style.setProperty("--mesh-y2", y2 + "%");
    });
  }, "mesh");

  // Init ScrollTrigger Reveals
  safe(() => {
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    qsa("[data-reveal]").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    });

    ScrollTrigger.create({
      onUpdate: (self) => {
        const progress = self.getVelocity() / 300;
        gsap.to(document.documentElement, {
          "--accent-opacity": Math.min(progress, 1),
          duration: 0.75,
          overwrite: "auto",
        });
      },
    });
  }, "scrollTrigger");

  // Init Smooth Scroll with Lenis
  safe(() => {
    if (!window.Lenis) return;

    const lenis = new Lenis({
      duration: app.config.reduceMotion ? 0.7 : 1.15,
      easing: (t) => t * (2 - t),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    on(document, "click", (e) => {
      const target = e.target.closest("a[href^='#']");
      if (!target) return;

      e.preventDefault();
      const href = target.getAttribute("href");
      const el = qs(href);
      if (el) {
        lenis.scrollTo(el, {
          offset: -80,
          duration: 1.5,
        });
      }
    });
  }, "lenis");

  // Init Showcase Card Tilts
  safe(() => {
    qsa(".showcase-card").forEach((card) => {
      on(card, "mousemove", (e) => {
        if (isMobile()) return;

        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const rotX = y * 8;
        const rotY = -x * 8;

        gsap.to(card, {
          rotationX: rotX,
          rotationY: rotY,
          transformPerspective: 1000,
          duration: 0.3,
          overwrite: "auto",
        });
      });

      on(card, "mouseleave", () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.4,
          overwrite: "auto",
        });
      });
    });
  }, "cardTilt");

  // Init Count-Up Numbers
  safe(() => {
    const countElements = qsa("[data-count-to]");
    if (!countElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        if (el.dataset.counted) return;

        const target = parseFloat(el.dataset.countTo);
        const duration = parseFloat(el.dataset.duration) || 2;

        gsap.to(el, {
          innerHTML: target,
          duration,
          snap: { innerHTML: 1 },
          ease: "power2.out",
          onStart() {
            el.dataset.counted = "true";
          },
        });

        observer.unobserve(el);
      });
    });

    countElements.forEach((el) => observer.observe(el));
  }, "countUp");

  // Defensive reveal animation for text splitting
  qsa(".reveal[data-split]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });

  console.log("🏡 Casa María loaded and ready");
})();
