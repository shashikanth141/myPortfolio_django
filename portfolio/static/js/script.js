// ============================================
// MOBILE MENU TOGGLE
// ============================================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger) {
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

// Close menu when link is clicked
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ============================================
// SCROLL ANIMATION - FADE IN ON SCROLL
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `slideInUp 0.6s ease forwards`;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe project cards and experience items
const observeElements = document.querySelectorAll(
  ".project-card, .experience-item, .stat-item"
);
observeElements.forEach((el) => {
  observer.observe(el);
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#" || href === "") return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================

window.addEventListener("scroll", () => {
  let current = "";

  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
      link.style.color = "var(--primary-color)";
    } else {
      link.style.color = "";
    }
  });
});

// ============================================
// FORM SUBMISSION
// ============================================

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(this);

    // Add visual feedback
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Message Sent! ✓";
    submitBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";

    // Reset form
    setTimeout(() => {
      this.reset();
      submitBtn.textContent = originalText;
      submitBtn.style.background = "";
    }, 3000);

    // You can add actual form submission here
    console.log("Form submitted:", Object.fromEntries(formData));
  });
}

// ============================================
// PARALLAX EFFECT ON SCROLL
// ============================================

window.addEventListener("scroll", () => {
  const scrollValue = window.pageYOffset;
  const heroBackground = document.querySelector(".hero-background");

  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrollValue * 0.5}px)`;
  }
});

// ============================================
// TYPING ANIMATION FOR TITLE
// ============================================

function typeWriter(element, text, speed = 100) {
  element.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Uncomment to enable typing animation on page load
// document.addEventListener('DOMContentLoaded', function() {
//     const heroTitle = document.querySelector('.hero-title');
//     if (heroTitle) {
//         typeWriter(heroTitle, heroTitle.textContent, 80);
//     }
// });

// ============================================
// COUNTER ANIMATION FOR STATS
// ============================================

function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);

  function update() {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current) + "+";
      requestAnimationFrame(update);
    } else {
      element.textContent = target + "+";
    }
  }

  update();
}

// Observe stat items and animate counters
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNum = entry.target.querySelector("h3");
        if (statNum) {
          const targetValue = parseInt(statNum.textContent);
          animateCounter(statNum, targetValue);
          statObserver.unobserve(entry.target);
        }
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-item").forEach((item) => {
  statObserver.observe(item);
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function createScrollToTopBtn() {
  const button = document.createElement("button");
  button.innerHTML = '<i class="fas fa-arrow-up"></i>';
  button.id = "scrollToTopBtn";
  button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        border: none;
        cursor: pointer;
        font-size: 1.3rem;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
    `;

  document.body.appendChild(button);

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      button.style.display = "flex";
      button.style.alignItems = "center";
      button.style.justifyContent = "center";
    } else {
      button.style.display = "none";
    }
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-5px)";
    button.style.boxShadow = "0 6px 20px rgba(99, 102, 241, 0.4)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0)";
    button.style.boxShadow = "0 4px 15px rgba(99, 102, 241, 0.3)";
  });
}

createScrollToTopBtn();

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// ============================================
// SKILL CARD INTERACTION
// ============================================

const skillCards = document.querySelectorAll(".skill-card");
skillCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.05)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "";
  });
});

// ============================================
// RESPONSIVE BEHAVIOR
// ============================================

function handleResponsive() {
  const width = window.innerWidth;

  if (width <= 768) {
    // Mobile optimizations
    document.documentElement.style.setProperty("--primary-color", "#6366f1");
  }
}

window.addEventListener("resize", handleResponsive);
handleResponsive();

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add("loaded");
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log(
  "%c Welcome to My Portfolio! ",
  "background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 14px; padding: 10px 20px; border-radius: 5px;"
);
console.log(
  "%c Feel free to explore and reach out! ",
  "color: #6366f1; font-size: 12px;"
);

/* ============================================
   ANIMATION HELPERS
   Utility functions to trigger CSS animations, crossfade, shared element
   and simple stack navigation transitions.
   ============================================ */

function animateOnce(el, className, options = {}) {
  return new Promise((resolve) => {
    if (!el) return resolve();
    const duration = options.duration || 500;
    el.classList.remove(className);
    // Force reflow
    void el.offsetWidth;
    el.classList.add(className);

    function done() {
      el.removeEventListener("animationend", done);
      resolve();
    }

    el.addEventListener("animationend", done);

    // Fallback
    setTimeout(() => resolve(), duration + 50);
  });
}

// Crossfade two elements (from -> to)
function crossfade(fromEl, toEl, duration = 500) {
  if (!fromEl || !toEl) return Promise.resolve();
  fromEl.classList.remove("visible");
  toEl.classList.add("visible");
  return new Promise((resolve) => setTimeout(resolve, duration));
}

// Shared element transition: clone source into fixed overlay and animate to target bounds
function sharedElementTransition(sourceEl, targetEl, opts = {}) {
  if (!sourceEl || !targetEl) return Promise.resolve();
  const rectFrom = sourceEl.getBoundingClientRect();
  const rectTo = targetEl.getBoundingClientRect();

  const clone = sourceEl.cloneNode(true);
  clone.classList.add("shared-clone");
  clone.style.width = rectFrom.width + "px";
  clone.style.height = rectFrom.height + "px";
  clone.style.left = rectFrom.left + "px";
  clone.style.top = rectFrom.top + "px";
  clone.style.opacity = 1;
  document.body.appendChild(clone);

  // Force reflow
  void clone.offsetWidth;

  clone.style.transition = `transform ${opts.duration || 500}ms ease, left ${opts.duration || 500}ms ease, top ${opts.duration || 500}ms ease, width ${opts.duration || 500}ms ease, height ${opts.duration || 500}ms ease, opacity ${opts.duration || 300}ms ease`;

  // Compute transform via left/top/width/height interp
  clone.style.left = rectTo.left + "px";
  clone.style.top = rectTo.top + "px";
  clone.style.width = rectTo.width + "px";
  clone.style.height = rectTo.height + "px";
  clone.style.opacity = opts.fade !== false ? 1 : 1;

  return new Promise((resolve) => {
    clone.addEventListener("transitionend", function te(e) {
      clone.removeEventListener("transitionend", te);
      clone.parentNode && clone.parentNode.removeChild(clone);
      resolve();
    });
  });
}

// Flip card helper
function toggleFlip(cardEl) {
  if (!cardEl) return;
  cardEl.classList.toggle("flipped");
}

// Stack navigation: push a new page element into container
function stackPush(container, newPageEl) {
  if (!container || !newPageEl) return Promise.resolve();
  // make sure page has correct classes
  newPageEl.classList.add("stack-page");
  container.appendChild(newPageEl);
  // Force reflow
  void newPageEl.offsetWidth;
  newPageEl.classList.add("enter");
  return new Promise((resolve) => {
    setTimeout(() => resolve(), 500);
  });
}

function stackPop(container) {
  const pages = container.querySelectorAll(".stack-page");
  if (pages.length === 0) return Promise.resolve();
  const top = pages[pages.length - 1];
  top.classList.remove("enter");
  top.classList.add("exit");
  return new Promise((resolve) => {
    setTimeout(() => {
      top.remove();
      resolve();
    }, 400);
  });
}

// Demo bindings (safe-guard to not error if not present)
document.addEventListener("DOMContentLoaded", () => {
  // HERO TITLE: split into spans for staggered reveal animation
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    if (!heroTitle.dataset.splitted) {
      const raw = heroTitle.textContent || '';
      const text = raw.trim();
      heroTitle.textContent = '';
      Array.from(text).forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.transitionDelay = (i * 28) + 'ms';
        heroTitle.appendChild(span);
      });
      heroTitle.dataset.splitted = '1';
      // trigger the animate class a bit after DOM ready
      setTimeout(() => heroTitle.classList.add('animate'), 120);
    }
  }
  const flipBtn = document.getElementById("demoFlipBtn");
  if (flipBtn) {
    flipBtn.addEventListener("click", () => {
      const card = document.querySelector(".flip-card");
      toggleFlip(card);
    });
  }

  const crossBtn = document.getElementById("demoCrossBtn");
  if (crossBtn) {
    crossBtn.addEventListener("click", () => {
      const a = document.getElementById("crossA");
      const b = document.getElementById("crossB");
      crossfade(a, b, 600);
    });
  }

  const sharedBtn = document.getElementById("demoSharedBtn");
  if (sharedBtn) {
    sharedBtn.addEventListener("click", async () => {
      const from = document.getElementById("sharedFrom");
      const to = document.getElementById("sharedTo");
      await sharedElementTransition(from, to, { duration: 550 });
    });
  }

  const stackPushBtn = document.getElementById("demoStackPush");
  const stackPopBtn = document.getElementById("demoStackPop");
  const stackContainer = document.getElementById("stackContainer");
  if (stackPushBtn && stackPopBtn && stackContainer) {
    stackPushBtn.addEventListener("click", () => {
      const page = document.createElement("div");
      page.className = "stack-page";
      page.innerHTML = `<div style="padding:2rem;display:flex;align-items:center;justify-content:center;height:100%;background:linear-gradient(135deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01));color:var(--text);"><h3>New Page</h3></div>`;
      stackPush(stackContainer, page);
    });
    stackPopBtn.addEventListener("click", () => stackPop(stackContainer));
  }

  // Theme toggle: modern (sans) vs classic (serif) persisted in localStorage
  const themeToggle = document.getElementById('themeToggle');
  function applyTheme(theme) {
    document.body.dataset.theme = theme;
    try { localStorage.setItem('site-theme', theme); } catch(e){}
  }
  const saved = (function(){ try { return localStorage.getItem('site-theme'); } catch(e){ return null; } })();
  applyTheme(saved === 'classic' ? 'classic' : 'modern');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.body.dataset.theme === 'classic' ? 'modern' : 'classic';
      applyTheme(next);
    });
  }

})