/* Global namespace and utilities */

window.__CASAM = {
  config: {
    scrollSmooth: true,
    reduceMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  },
  init: {},
  safe(fn, name) {
    try {
      fn();
    } catch (e) {
      console.error(`[${name}] init failed:`, e);
    }
  },
};

window.__CASAM.isMobile = () => window.innerWidth < 768;

window.__CASAM.lerp = (a, b, t) => a + (b - a) * t;

window.__CASAM.on = (target, event, handler) => {
  if (Array.isArray(event)) {
    event.forEach((e) => target.addEventListener(e, handler));
  } else {
    target.addEventListener(event, handler);
  }
};

window.__CASAM.off = (target, event, handler) => {
  if (Array.isArray(event)) {
    event.forEach((e) => target.removeEventListener(e, handler));
  } else {
    target.removeEventListener(event, handler);
  }
};

window.__CASAM.qs = (sel) => document.querySelector(sel);
window.__CASAM.qsa = (sel) => document.querySelectorAll(sel);
