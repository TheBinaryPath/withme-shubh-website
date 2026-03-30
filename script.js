/* ============================================
   withme_shubh — script.js
   ============================================ */

// ---- THEME TOGGLE ----
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in the same parent section
      const delay = Array.from(entry.target.parentElement.querySelectorAll('.reveal'))
        .indexOf(entry.target) * 100;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---- SCROLL TO TOP ----
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- ACTIVE NAV LINK ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.style.color = '';
        link.style.background = '';
      });
      const active = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (active) {
        active.style.color = 'var(--grad2)';
      }
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

// ---- CURSOR SPARKLE EFFECT ----
let sparkleTimeout;
document.addEventListener('mousemove', (e) => {
  clearTimeout(sparkleTimeout);
  sparkleTimeout = setTimeout(() => {
    createSparkle(e.clientX, e.clientY);
  }, 80);
});

function createSparkle(x, y) {
  const emojis = ['✨', '⚡', '🔥', '💫', '⭐'];
  const el = document.createElement('div');
  el.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    font-size: ${12 + Math.random() * 14}px;
    z-index: 9999;
    animation: sparkle 0.8s ease forwards;
    transform: translate(-50%, -50%);
    user-select: none;
  `;
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

// Inject sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes sparkle {
    0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
    50% { opacity: 0.8; transform: translate(-50%, -80px) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -120px) scale(0.3); }
  }
`;
document.head.appendChild(sparkleStyle);

// ---- TYPING EFFECT ON HERO TAGLINE ----
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const texts = [
    'Laugh. Learn. Repeat. 😂📚🔁',
    'Comedy + Knowledge = 🔥',
    'Your Favorite Creator 🎬',
    'Funny. Smart. Unstoppable. ⚡'
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let baseText = '';

  function type() {
    const current = texts[textIndex];

    if (!isDeleting) {
      charIndex++;
      tagline.innerHTML = current.substring(0, charIndex) + '<span class="cursor">|</span>';
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, 2500);
        return;
      }
    } else {
      charIndex--;
      tagline.innerHTML = current.substring(0, charIndex) + '<span class="cursor">|</span>';
      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 300);
        return;
      }
    }
    setTimeout(type, isDeleting ? 50 : 80);
  }

  // Add cursor style
  const cursorStyle = document.createElement('style');
  cursorStyle.textContent = `
    .cursor {
      display: inline-block;
      width: 2px;
      color: var(--grad2);
      animation: blink 0.7s infinite;
      font-size: 0.9em;
    }
    @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
  `;
  document.head.appendChild(cursorStyle);

  setTimeout(type, 1500);
}

// ---- CONTENT CARD TILT EFFECT ----
document.querySelectorAll('.content-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- SMOOTH SECTION TRANSITIONS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- EASTER EGG: Konami code ----
let konamiSequence = [];
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

document.addEventListener('keydown', (e) => {
  konamiSequence.push(e.key);
  konamiSequence = konamiSequence.slice(-10);
  if (konamiSequence.join(',') === konamiCode.join(',')) {
    activatePartyMode();
  }
});

function activatePartyMode() {
  const party = document.createElement('div');
  party.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,0.85); backdrop-filter: blur(10px);
    flex-direction: column; gap: 20px; cursor: pointer;
  `;
  party.innerHTML = `
    <div style="font-size: 80px; animation: spin 1s linear infinite;">🎉</div>
    <h2 style="font-family: Bebas Neue; font-size: 60px; letter-spacing: 4px; 
      background: linear-gradient(135deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff,#c77dff);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
      PARTY MODE ACTIVATED!
    </h2>
    <p style="color: #aaa; font-weight: 700;">You found Shubham's secret! 🤣</p>
    <p style="color: #666; font-size: 13px;">Click anywhere to close</p>
  `;
  document.body.appendChild(party);
  party.addEventListener('click', () => party.remove());

  // Rain emojis
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const e = document.createElement('div');
      e.style.cssText = `
        position: fixed; top: -50px; left: ${Math.random() * 100}vw;
        font-size: ${20 + Math.random() * 30}px;
        animation: partyFall ${2 + Math.random() * 2}s linear forwards;
        z-index: 100000; pointer-events: none;
      `;
      e.textContent = ['😂','🎉','🔥','⚡','🌟','🤣','💥','🎭'][Math.floor(Math.random() * 8)];
      document.body.appendChild(e);
      setTimeout(() => e.remove(), 4000);
    }, i * 100);
  }

  const partyFallStyle = document.createElement('style');
  partyFallStyle.textContent = `
    @keyframes partyFall {
      to { top: 110vh; transform: rotate(360deg); opacity: 0; }
    }
  `;
  document.head.appendChild(partyFallStyle);
}

console.log('%c🎭 withme_shubh', 'font-size:30px; font-weight:bold; color:#ff6b6b;');
console.log('%cBuilt for Shubham Mishra 😂 Try the Konami Code on this page!', 'font-size:14px; color:#ffd93d;');
