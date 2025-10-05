/* ============================= */
/* ===== NAVBAR TOGGLE ===== */
/* ============================= */
const navMenu = document.getElementById("nav-menu");
const toggleMenu = document.getElementById("toggle-menu");
const closeMenu = document.getElementById("close-menu");

// Open/close the navbar
toggleMenu.addEventListener("click", () => navMenu.classList.toggle("show"));
closeMenu.addEventListener("click", () => navMenu.classList.remove("show"));

/* ============================= */
/* ===== LANGUAGE DROPDOWN ===== */
/* ============================= */
const langBtn = document.getElementById("lang-btn");
const langList = document.getElementById("lang-list");

// Toggle the dropdown menu
langBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent click from closing immediately
  langList.classList.toggle("hidden");
});

// When a language is selected, update the button text
langList.querySelectorAll("li").forEach(item => {
  item.addEventListener("click", () => {
    langBtn.textContent = `${item.dataset.lang} ▼`;
    langList.classList.add("hidden");
  });
});

// Close dropdown when clicking outside
document.addEventListener("click", () => langList.classList.add("hidden"));

/* ============================= */
/* ===== COUNTER ANIMATION ===== */
/* ============================= */
const DURATION_MS = 1800;
const START_AT = 0;
const DECIMALS = 0;

// Easing function: easeOutCubic
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

// Counter animation function
function animateCounter(el, from, to, duration, easing, decimals = 0) {
  const start = performance.now();
  function frame(now) {
    const elapsed = now - start;
    const t = Math.min(1, elapsed / duration);
    const eased = easing ? easing(t) : t;
    el.textContent = `${(from + (to - from) * eased).toFixed(decimals)}+`;
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Select all counters and their target values
const counters = document.querySelectorAll(".counter span");
const countersData = [
  { el: counters[0], end: 321 },
  { el: counters[1], end: 25 },
  { el: counters[2], end: 50 },
  { el: counters[3], end: 100 },
  { el: counters[4], end: 75 }
];

// Start counters
function startCounters() {
  countersData.forEach(c => animateCounter(c.el, START_AT, c.end, DURATION_MS, easeOutCubic, DECIMALS));
}

// Auto-start when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startCounters);
} else {
  startCounters();
}

/* ============================= */
/* ===== PRODUCT QUANTITY ===== */
/* ============================= */
document.querySelectorAll(".product-box").forEach(box => {
  const decreaseBtn = box.querySelector(".decrease");
  const increaseBtn = box.querySelector(".increase");
  const quantityEl = box.querySelector(".quantity");

  // Decrease quantity
  decreaseBtn.addEventListener("click", () => {
    let current = parseInt(quantityEl.textContent);
    if (current > 1) quantityEl.textContent = current - 1;
  });

  // Increase quantity
  increaseBtn.addEventListener("click", () => {
    let current = parseInt(quantityEl.textContent);
    quantityEl.textContent = current + 1;
  });
});
