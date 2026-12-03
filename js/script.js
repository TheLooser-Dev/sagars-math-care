// ===== Language Toggle =====
const langToggle = document.getElementById('langToggle');
const LANG_KEY = 'smc-lang';

function setLang(lang){
  const isEN = lang === 'en';
  document.documentElement.lang = lang;
  langToggle.textContent = isEN ? 'বাং' : 'EN';

  document.querySelectorAll('[data-bn][data-en]').forEach(el => {
    const val = isEN ? el.dataset.en : el.dataset.bn;
    if (val) el.textContent = val;
  });

  localStorage.setItem(LANG_KEY, lang);
}

langToggle.addEventListener('click', () => {
  const current = document.documentElement.lang === 'en' ? 'bn' : 'en';
  setLang(current);
});

// Load saved language
const saved = localStorage.getItem(LANG_KEY);
if (saved) setLang(saved);

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.textContent = '☰';
  });
});

// ===== Navbar shadow on scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
}, {threshold: 0.12});

document.querySelectorAll('.course-card, .feature-card, .about-card, .about-quote, .contact-item, .stat').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  io.observe(el);
});
