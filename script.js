/* ============================================================
   SCRIPT.JS — Interactivity for Caseloads to Compliance
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────────
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// ── Hamburger menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Active nav link highlighting ──────────────────────────────
const sections  = document.querySelectorAll('section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));

// ── Tab navigation ───────────────────────────────────────────
const tabs = document.querySelectorAll('.tab');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.target;
    const section = document.getElementById(target);
    if (section) {
      const offset = 64 + 48; // navbar + tabs
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Keep active tab in sync with scroll
const tabSectionIds = ['overview', 'background', 'challenges', 'workload', 'wayne-county', 'policy'];

const tabObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        tabs.forEach(t => {
          t.classList.toggle('active', t.dataset.target === id);
        });
      }
    });
  },
  { rootMargin: '-30% 0px -65% 0px' }
);

tabSectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) tabObserver.observe(el);
});

// ── Animate bars on scroll (Intersection Observer) ───────────
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

barFills.forEach(bar => {
  bar.style.animationPlayState = 'paused';
  barObserver.observe(bar);
});

// ── Fade-in on scroll for cards ──────────────────────────────
const fadeEls = document.querySelectorAll(
  '.card, .cost-card, .wayne-factor, .reform-card, .challenge-block, .timeline-item, .reform-item'
);

const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
  .fade-target { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
  .fade-target.visible { opacity: 1; transform: none; }
`;
document.head.appendChild(fadeStyle);

fadeEls.forEach((el, i) => {
  el.classList.add('fade-target');
  el.style.transitionDelay = `${(i % 6) * 0.07}s`;
});

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeEls.forEach(el => fadeObserver.observe(el));

// ── Workload bar continuous re-trigger on scroll ─────────────
const workloadSection = document.getElementById('workload');

if (workloadSection) {
  const workloadObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          barFills.forEach(bar => {
            bar.style.animation = 'none';
            bar.offsetHeight; // reflow
            bar.style.animation = '';
          });
        }
      });
    },
    { threshold: 0.2 }
  );
  workloadObserver.observe(workloadSection);
}

// ── Smooth scroll for all anchor links ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = anchor.getAttribute('href') === '#top' ? 0 : 130;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

console.log('%c⚖️ From Caseloads to Compliance — Robert Mitchell', 'color:#6366f1;font-size:14px;font-weight:bold;');
