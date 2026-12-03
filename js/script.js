/* ================================================================
   SAGAR's Math Care — Interactions
   ================================================================ */

/* ----- 1. Language Toggle ----- */
const langToggle = document.getElementById('langToggle');
const LANG_KEY = 'smc-lang';

function setLang(lang){
  const isEN = lang === 'en';
  document.documentElement.lang = lang;
  langToggle.textContent = isEN ? 'বাং' : 'EN';

  // Swap all data-bn / data-en text
  document.querySelectorAll('[data-bn][data-en]').forEach(el => {
    const val = isEN ? el.dataset.en : el.dataset.bn;
    if (val) el.textContent = val;
  });

  // Swap placeholders (form inputs)
  document.querySelectorAll('[data-bn-ph][data-en-ph]').forEach(el => {
    el.placeholder = isEN ? el.dataset.enPh : el.dataset.bnPh;
  });

  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
}

langToggle.addEventListener('click', () => {
  const current = document.documentElement.lang === 'en' ? 'bn' : 'en';
  setLang(current);
});

let savedLang = null;
try { savedLang = localStorage.getItem(LANG_KEY); } catch (e) {}
if (savedLang) setLang(savedLang);

/* ----- 2. Mobile menu ----- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ----- 3. Navbar shadow on scroll ----- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, {passive:true});

/* ----- 4. Reveal on scroll ----- */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll(
  '.course-card, .feature-card, .about-card, .about-quote, .contact-item, .contact-form-card, .stat'
);

if (!prefersReduced) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.05, rootMargin: '0px 0px -40px 0px'});

  revealTargets.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(el);
  });
}

/* ----- 5. Admission Form → WhatsApp ----- */
const WA_NUMBER  = '8801723324738';
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

function statusMsg(msg, type){
  formStatus.textContent = msg;
  formStatus.className = 'form-status ' + type;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const isEN    = document.documentElement.lang === 'en';
  const name    = contactForm.name.value.trim();
  const phone   = contactForm.phone.value.trim();
  const clsSel  = contactForm.cls;
  const cls     = clsSel.value ? clsSel.options[clsSel.selectedIndex].text : '';
  const message = contactForm.message.value.trim();

  if (!name || !phone || !cls){
    statusMsg(isEN ? 'Please fill in name, mobile number and class.' : 'নাম, মোবাইল নম্বর ও শ্রেণি পূরণ করুন।', 'error');
    return;
  }
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,''))){
    statusMsg(isEN ? 'Please enter a valid mobile number.' : 'সঠিক মোবাইল নম্বর লিখুন।', 'error');
    return;
  }

  const text =
    'আসসালামু আলাইকুম স্যার,\n' +
    'আমি ভর্তি সম্পর্কে জানতে চাই।\n\n' +
    'শিক্ষার্থীর নাম: ' + name + '\n' +
    'মোবাইল: ' + phone + '\n' +
    'শ্রেণি: ' + cls +
    (message ? '\nবার্তা: ' + message : '');

  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
  statusMsg(isEN ? 'WhatsApp is opening — please tap Send.' : 'WhatsApp খুলছে — Send চাপুন।', 'success');
  contactForm.reset();
});

/* ----- 6. Footer year ----- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
