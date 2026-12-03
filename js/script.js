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

  localStorage.setItem(LANG_KEY, lang);
}

langToggle.addEventListener('click', () => {
  const current = document.documentElement.lang === 'en' ? 'bn' : 'en';
  setLang(current);
});

const savedLang = localStorage.getItem(LANG_KEY);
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

/* ----- 5. Contact Form ----- */
/*
   HOW TO ACTIVATE (recommended):
   1) Go to https://formspree.io → sign up with sagarhossennatore@gmail.com
   2) Create a new form → copy the endpoint (e.g. https://formspree.io/f/abcd1234)
   3) Replace the value of FORMSPREE_ENDPOINT below with that URL.
   4) Save. Done. Messages will arrive in your Gmail inbox.

   If you leave FORMSPREE_ENDPOINT empty, the form falls back to
   opening the user's email app with the message pre-filled.
*/
const FORMSPREE_ENDPOINT = ''; // e.g. 'https://formspree.io/f/abcd1234'
const OWNER_EMAIL = 'sagarhossennatore@gmail.com';

const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');
const submitBtn   = document.getElementById('cf-submit');

function statusMsg(msg, type){
  formStatus.textContent = msg;
  formStatus.className = 'form-status ' + type;
}

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = contactForm.name.value.trim();
  const email   = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();
  const isEN    = document.documentElement.lang === 'en';

  // Basic validation
  if (!name || !email || !message){
    statusMsg(isEN ? 'Please fill in all fields.' : 'সব ঘর পূরণ করুন।', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    statusMsg(isEN ? 'Please enter a valid email.' : 'সঠিক ইমেইল লিখুন।', 'error');
    return;
  }

  // Lock button
  submitBtn.disabled = true;
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = isEN ? 'Sending...' : 'পাঠানো হচ্ছে...';

  // --- Path A: Formspree ---
  if (FORMSPREE_ENDPOINT) {
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email, message,
          _subject: `New message from ${name} — SAGAR's Math Care`
        })
      });
      if (res.ok){
        statusMsg(isEN ? 'Message sent successfully! We will reply soon.' : 'বার্তা সফলভাবে পাঠানো হয়েছে! শীঘ্রই উত্তর দেব।', 'success');
        contactForm.reset();
      } else {
        throw new Error('Formspree error');
      }
    } catch (err) {
      statusMsg(isEN ? 'Something went wrong. Please try again.' : 'সমস্যা হয়েছে, আবার চেষ্টা করুন।', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
    return;
  }

  // --- Path B: mailto fallback ---
  const subject = encodeURIComponent(`Message from ${name} — SAGAR's Math Care`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );
  window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;

  statusMsg(isEN
    ? 'Your email app is opening. Please hit send to deliver the message.'
    : 'আপনার ইমেইল অ্যাপ খুলছে। বার্তাটি পাঠাতে Send করুন।', 'success');

  submitBtn.disabled = false;
  submitBtn.innerHTML = originalHTML;
});
