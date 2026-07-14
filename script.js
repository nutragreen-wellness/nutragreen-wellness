document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 300);
  });
  // fallback in case load event already fired
  setTimeout(() => loader.classList.add('hide'), 1500);

  /* ---------- STICKY NAV + ACTIVE LINK ---------- */
  const navWrap = document.getElementById('navWrap');
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navWrap.classList.toggle('scrolled', window.scrollY > 30);
    backToTop.classList.toggle('show', window.scrollY > 500);

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 110;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === '#' + current);
    });
  });

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navList.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', navList.classList.contains('open'));
  });
  navLinks.forEach(link => link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  }));

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- FLOATING PARTICLES ---------- */
  const particleWrap = document.getElementById('particles');
  const particleCount = window.innerWidth < 700 ? 10 : 22;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random() * 8;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    p.style.animationDuration = (8 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    particleWrap.appendChild(p);
  }

  /* ---------- COUNT-UP STATS ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  /* ---------- TESTIMONIAL CAROUSEL ---------- */
  const track = document.getElementById('testiTrack');
  const cards = track.children;
  const dotsWrap = document.getElementById('testiDots');
  let index = 0;
  let autoTimer;

  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  }
  const dots = dotsWrap.children;

  function goTo(i) {
    index = (i + cards.length) % cards.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    [...dots].forEach((d, di) => d.classList.toggle('active', di === index));
    resetAuto();
  }
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(index + 1), 5000);
  }
  document.getElementById('testiNext').addEventListener('click', () => goTo(index + 1));
  document.getElementById('testiPrev').addEventListener('click', () => goTo(index - 1));
  resetAuto();

  /* ---------- PRODUCT ENQUIRE -> WHATSAPP ---------- */
  const WHATSAPP_NUMBER = '919404769675';
  const productSelect = document.getElementById('fProduct');
  document.querySelectorAll('.p-enquire').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = btn.dataset.product;
      const message = `Hi, I am interested in ${product}. Please share more details.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener');
    });
  });
  productSelect.addEventListener('change', () => {
    productSelect.classList.toggle('filled', !!productSelect.value);
  });

  /* ---------- FORM VALIDATION ---------- */
const form = document.getElementById('inquiryForm');
const nameField = document.getElementById('fName');
const phoneField = document.getElementById('fPhone');
const emailField = document.getElementById('fEmail');
const cityField = document.getElementById('fCity');
const msgField = document.getElementById('fMsg');

function validateField(input, testFn) {
  const wrap = input.closest('.field');
  const ok = testFn(input.value.trim());
  wrap.classList.toggle('invalid', !ok);
  return ok;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const validName = validateField(nameField, v => v.length > 1);
  const validPhone = validateField(phoneField, v => /^[0-9]{10}$/.test(v));
  const validEmail = validateField(emailField, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const validCity = validateField(cityField, v => v.length > 1);
  const validProduct = (() => {
    const ok = productSelect.value !== '';
    productSelect.closest('.field').classList.toggle('invalid', !ok);
    return ok;
  })();

  if (validName && validPhone && validEmail && validCity && validProduct) {

    // Build a readable WhatsApp message from the form values
    const lines = [
      'Hi, I would like to enquire about Nutragreen Spirulina.',
      `Name: ${nameField.value.trim()}`,
      `Phone: ${phoneField.value.trim()}`,
      `Email: ${emailField.value.trim()}`,
      `Product: ${productSelect.value}`,
      `City: ${cityField.value.trim()}`
    ];
    if (msgField.value.trim()) {
      lines.push(`Message: ${msgField.value.trim()}`);
    }
    const whatsappMessage = lines.join('\n');
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    form.classList.add('sent');
    form.querySelector('.btn-block').disabled = true;

    // Open WhatsApp with the pre-filled inquiry
    window.open(whatsappUrl, '_blank', 'noopener');

    setTimeout(() => {
      form.reset();
      form.classList.remove('sent');
      form.querySelector('.btn-block').disabled = false;
      productSelect.classList.remove('filled');
      document.querySelectorAll('.field.invalid').forEach(f => f.classList.remove('invalid'));
    }, 4000);
  }
});


  /* ---------- STAR RATING ---------- */
  document.querySelectorAll('.star-rating').forEach(widget => {
    const product = widget.dataset.product;
    const stars = widget.querySelectorAll('.star');
    const msg = widget.querySelector('.rating-msg');
    const storeKey = 'ng_rating_' + product;

    function paint(value) {
      stars.forEach(s => s.classList.toggle('filled', parseInt(s.dataset.value, 10) <= value));
    }

    const saved = parseInt(localStorage.getItem(storeKey), 10);
    if (saved) {
      paint(saved);
      msg.textContent = `You rated ${saved}/5`;
    }

    stars.forEach(star => {
      const value = parseInt(star.dataset.value, 10);
      star.addEventListener('mouseenter', () => paint(value));
      star.addEventListener('mouseleave', () => {
        const current = parseInt(localStorage.getItem(storeKey), 10) || 0;
        paint(current);
      });
      star.addEventListener('click', () => {
        localStorage.setItem(storeKey, value);
        paint(value);
        msg.textContent = `Thanks! You rated ${value}/5`;
      });
    });
  });

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
