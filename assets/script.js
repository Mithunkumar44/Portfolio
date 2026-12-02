// Mithun Kumar portfolio interactions
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("nav-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("nav-open");
      document.body.classList.remove("menu-open");
    }));
  }

  // Scroll reveal with a graceful fallback for browsers without IntersectionObserver.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // A restrained pointer-following light on fine-pointer devices only.
  const glow = document.querySelector(".cursor-glow");
  if (glow && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", event => {
      glow.style.setProperty("--x", `${event.clientX}px`);
      glow.style.setProperty("--y", `${event.clientY}px`);
      glow.classList.add("glow-active");
    }, { passive: true });
  }

  // Slight parallax on the hero title; disabled when reduced motion is requested.
  const title = document.querySelector(".hero-title");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (title && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("scroll", () => {
      const offset = Math.min(window.scrollY * 0.12, 85);
      title.style.transform = `translate3d(0, ${offset}px, 0)`;
    }, { passive: true });
  }
});
