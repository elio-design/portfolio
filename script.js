const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

const closeMenu = () => {
  links.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
};
toggle?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
document.addEventListener("click", e => { if (!e.target.closest(".site-header")) closeMenu(); });

/* Company logos: show the image once it loads, otherwise the initials stay */
document.querySelectorAll(".company-logo").forEach(box => {
  const img = box.querySelector("img");
  const ok = () => box.classList.add("has-img");
  if (img.complete && img.naturalWidth > 0) ok(); else img.addEventListener("load", ok);
});

/* Scroll reveal */
const revealElements = document.querySelectorAll(".reveal, .reveal-item, .reveal-section");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("is-visible");
        obs.unobserve(el);
        setTimeout(() => { el.style.transitionDelay = ""; }, 1200);
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -60px 0px" });
  revealElements.forEach(el => observer.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("is-visible"));
}

/* Stagger experience/education cards */
document.querySelectorAll(".timeline .reveal-item, .edu-list .reveal-item").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 90, 270)}ms`;
});

/* Highlight the current section in the nav */
if ("IntersectionObserver" in window) {
  const navLinks = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "about", "experience", "education", "skills", "contact"].forEach(id => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

/* Reading progress */
const progress = document.querySelector(".scroll-progress");
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

/* Very subtle hero movement; disabled for reduced motion */
const parallax = document.querySelector("[data-parallax]");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (parallax && !reduced) {
  window.addEventListener("scroll", () => {
    const y = Math.min(window.scrollY * 0.045, 18);
    parallax.style.translate = `0 ${y}px`;
  }, { passive: true });
}
