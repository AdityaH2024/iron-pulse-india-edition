/* ============================================================
   IRON PULSE FITNESS — script.js
   Premium Gym Website JavaScript
   ============================================================ */

'use strict';

// ============================================================
// 1. NAVBAR — scroll effect + hamburger menu
// ============================================================

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

function handleNavbarScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

function toggleMenu() {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeMenu() {
  navMenu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
hamburger.addEventListener('click', toggleMenu);

// Close menu on nav link click
navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close menu on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

// Initial check
handleNavbarScroll();


// ============================================================
// 2. SCROLL REVEAL ANIMATIONS
// ============================================================

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealEls.forEach(el => el.classList.add('visible'));
  }
}

initScrollReveal();


// ============================================================
// 3. ANIMATED COUNTERS (Hero stats)
// ============================================================

function animateCounter(el, target, duration = 2000) {
  const start     = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    el.textContent = current.toLocaleString();

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat__number[data-target]');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

initCounters();


// ============================================================
// 4. PRICING TOGGLE (Monthly / Quarterly / Annual)
// ============================================================

function initPricingToggle() {
  const toggleBtns  = document.querySelectorAll('.toggle-btn');
  const priceAmounts = document.querySelectorAll('.price__amount');

  if (!toggleBtns.length) return;

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const period = btn.dataset.period;

      // Update prices with animation
      priceAmounts.forEach(el => {
        const newPrice = el.dataset[period];
        if (!newPrice) return;

        // Animate price change
        el.style.transform = 'translateY(-8px)';
        el.style.opacity   = '0';

        setTimeout(() => {
          // Format with Indian number system (e.g. 3,499)
          el.textContent   = parseInt(newPrice).toLocaleString('en-IN');
          el.style.transform = 'translateY(0)';
          el.style.opacity   = '1';
          el.style.transition = 'all 0.3s ease';
        }, 180);
      });
    });
  });
}

initPricingToggle();


// ============================================================
// 5. FAQ ACCORDION
// ============================================================

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const btn    = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      faqItems.forEach(other => {
        if (other !== item) {
          const otherBtn    = other.querySelector('.faq__question');
          const otherAnswer = other.querySelector('.faq__answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAnswer) {
            otherAnswer.style.maxHeight = '0px';
            otherAnswer.classList.remove('open');
          }
        }
      });

      // Toggle current
      if (isExpanded) {
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0px';
        answer.classList.remove('open');
      } else {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

initFAQ();


// ============================================================
// 6. BMI CALCULATOR
// ============================================================

function initBMICalculator() {
  const unitBtns      = document.querySelectorAll('.unit-btn');
  const metricFields  = document.getElementById('metricFields');
  const imperialFields = document.getElementById('imperialFields');
  const calcBtn       = document.getElementById('calcBmiBtn');
  const bmiForm       = document.getElementById('bmiForm');
  const bmiResult     = document.getElementById('bmiResult');
  const bmiScore      = document.getElementById('bmiScore');
  const bmiCategory   = document.getElementById('bmiCategory');
  const bmiAdvice     = document.getElementById('bmiAdvice');
  const bmiRing       = document.getElementById('bmiRingProgress');

  if (!calcBtn) return;

  let activeUnit = 'metric';

  // Unit toggle
  unitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      unitBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeUnit = btn.dataset.unit;

      if (activeUnit === 'metric') {
        metricFields.classList.remove('hidden');
        imperialFields.classList.add('hidden');
      } else {
        imperialFields.classList.remove('hidden');
        metricFields.classList.add('hidden');
      }

      // Reset result
      bmiResult.classList.add('hidden');
      bmiForm.classList.remove('hidden');
    });
  });

  function getBMICategory(bmi) {
    if (bmi < 18.5) return { label: 'Underweight',    color: '#60a5fa', advice: 'Your BMI suggests you may be underweight. Our coaches can design a muscle-building nutrition and training plan to help you gain healthy weight and strength.' };
    if (bmi < 25)  return { label: 'Healthy Weight',  color: '#22c55e', advice: 'Great news — your BMI is in the healthy range! Our trainers can help you take your fitness to the next level with performance and body recomposition programs.' };
    if (bmi < 30)  return { label: 'Overweight',      color: '#f59e0b', advice: 'Your BMI indicates you\'re slightly above the healthy range. Iron Pulse\'s fat loss programs are highly effective — many members see significant results in just 8–12 weeks.' };
    return { label: 'Obese Range', color: '#ef4444', advice: 'Your BMI falls in the obese range, but this is exactly where Iron Pulse thrives. Our transformation programs have helped hundreds of members achieve life-changing results. You\'re in the right place.' };
  }

  function animateBMIRing(bmi) {
    // Map BMI 10–45 to ring 0–100%
    const pct = Math.min(Math.max((bmi - 10) / 35, 0), 1);
    const circumference = 339;
    const offset = circumference - (pct * circumference);

    // Small delay for animation
    setTimeout(() => {
      bmiRing.style.strokeDashoffset = offset;
    }, 100);
  }

  calcBtn.addEventListener('click', () => {
    let heightM, weightKg;

    if (activeUnit === 'metric') {
      const hCm = parseFloat(document.getElementById('heightCm').value);
      const wKg = parseFloat(document.getElementById('weightKg').value);

      if (!hCm || !wKg || hCm < 100 || hCm > 250 || wKg < 30 || wKg > 300) {
        showBMIError();
        return;
      }

      heightM = hCm / 100;
      weightKg = wKg;

    } else {
      const ft = parseFloat(document.getElementById('heightFt').value) || 0;
      const inch = parseFloat(document.getElementById('heightIn').value) || 0;
      const lbs = parseFloat(document.getElementById('weightLbs').value);

      if (!ft || !lbs || ft < 3 || ft > 8 || lbs < 66 || lbs > 660) {
        showBMIError();
        return;
      }

      const totalInches = (ft * 12) + inch;
      heightM  = totalInches * 0.0254;
      weightKg = lbs * 0.453592;
    }

    const age = parseInt(document.getElementById('bmiAge').value);
    if (!age || age < 16 || age > 99) {
      showBMIError();
      return;
    }

    const bmi = weightKg / (heightM * heightM);
    const roundedBMI = Math.round(bmi * 10) / 10;
    const { label, color, advice } = getBMICategory(bmi);

    // Show result
    bmiForm.classList.add('hidden');
    bmiResult.classList.remove('hidden');

    // Reset ring
    bmiRing.style.strokeDashoffset = '339';
    bmiRing.style.stroke = color;

    // Animate score
    let current = 0;
    const target = roundedBMI;
    const steps  = 40;
    const step   = target / steps;

    let i = 0;
    const timer = setInterval(() => {
      i++;
      current = Math.min(current + step, target);
      bmiScore.textContent = Math.round(current * 10) / 10;
      if (i >= steps) clearInterval(timer);
    }, 30);

    bmiCategory.textContent = label;
    bmiCategory.style.color = color;
    bmiAdvice.textContent   = advice;

    animateBMIRing(roundedBMI);
  });

  function showBMIError() {
    // Brief shake animation on button
    calcBtn.style.animation = 'shake 0.4s ease';
    setTimeout(() => calcBtn.style.animation = '', 400);

    // Inline feedback
    const existingErr = document.getElementById('bmiGlobalError');
    if (!existingErr) {
      const err = document.createElement('p');
      err.id    = 'bmiGlobalError';
      err.style.cssText = 'color:#ef4444;font-size:0.82rem;text-align:center;margin-top:12px;';
      err.textContent   = 'Please enter valid values for all fields.';
      calcBtn.insertAdjacentElement('afterend', err);
      setTimeout(() => err.remove(), 3000);
    }
  }
}

// Add shake keyframe dynamically
(function addShakeKeyframe() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-8px); }
      40%      { transform: translateX(8px); }
      60%      { transform: translateX(-6px); }
      80%      { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(style);
})();

initBMICalculator();


// ============================================================
// 7. TESTIMONIALS SLIDER
// ============================================================

function initTestimonialSlider() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');

  if (!track || !dotsContainer) return;

  const cards     = Array.from(track.querySelectorAll('.testimonial-card'));
  let currentIndex = 0;
  let autoplayTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  function getCardWidth() {
    const card = cards[0];
    return card ? card.offsetWidth + 24 : 384; // card width + gap
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, cards.length - 1));
    const offset = currentIndex * getCardWidth();
    track.style.transform = `translateX(-${offset}px)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  }

  function next() {
    const nextIndex = currentIndex < cards.length - 1 ? currentIndex + 1 : 0;
    goTo(nextIndex);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, 4500);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  startAutoplay();

  // Pause on hover
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  // Touch/swipe support
  let touchStartX = 0;

  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const delta = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(delta) > 50) {
      delta > 0 ? next() : goTo(currentIndex - 1);
    }
    startAutoplay();
  }, { passive: true });

  // Recalculate on resize
  window.addEventListener('resize', () => goTo(currentIndex), { passive: true });
}

initTestimonialSlider();


// ============================================================
// 8. LEAD CAPTURE FORM — Validation & Submission
// ============================================================

function initLeadForm() {
  const form       = document.getElementById('trialForm');
  const success    = document.getElementById('formSuccess');
  const submitBtn  = document.getElementById('submitBtn');
  const submitText = document.getElementById('submitText');
  const submitLoad = document.getElementById('submitLoading');
  const successName = document.getElementById('successName');

  if (!form) return;

  const fields = {
    fullName:    { el: document.getElementById('fullName'),    err: document.getElementById('fullNameError') },
    phone:       { el: document.getElementById('phone'),       err: document.getElementById('phoneError') },
    email:       { el: document.getElementById('email'),       err: document.getElementById('emailError') },
    fitnessGoal: { el: document.getElementById('fitnessGoal'), err: document.getElementById('goalError') },
    timing:      { el: document.getElementById('timing'),      err: document.getElementById('timingError') },
  };

  function validateField(key) {
    const { el, err } = fields[key];
    if (!el || !err) return true;

    let message = '';
    const val   = el.value.trim();

    switch (key) {
      case 'fullName':
        if (!val)           message = 'Please enter your full name.';
        else if (val.length < 2) message = 'Name must be at least 2 characters.';
        break;

      case 'phone': {
        const digits = val.replace(/\D/g, '');
        if (!val)          message = 'Please enter your phone number.';
        else if (digits.length < 7) message = 'Please enter a valid phone number.';
        break;
      }

      case 'email':
        if (!val)           message = 'Please enter your email address.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) message = 'Please enter a valid email address.';
        break;

      case 'fitnessGoal':
        if (!val) message = 'Please select your fitness goal.';
        break;

      case 'timing':
        if (!val) message = 'Please select your preferred training time.';
        break;
    }

    err.textContent = message;
    el.classList.toggle('error', !!message);
    return !message;
  }

  // Real-time validation on blur
  Object.keys(fields).forEach(key => {
    const { el } = fields[key];
    if (!el) return;

    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(key);
    });
  });

  // Form submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all
    const isValid = Object.keys(fields).map(validateField).every(Boolean);
    if (!isValid) return;

    // Loading state
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    submitLoad.classList.remove('hidden');

    // Simulate API call (replace with real endpoint in production)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Success
    const name = fields.fullName.el.value.trim().split(' ')[0];
    successName.textContent = name;

    form.classList.add('hidden');
    success.classList.remove('hidden');
  });
}

initLeadForm();


// ============================================================
// 9. FOOTER — Current Year
// ============================================================

const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ============================================================
// 10. SMOOTH SCROLL for anchor links
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    e.preventDefault();

    const navHeight = navbar ? navbar.offsetHeight : 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ============================================================
// 11. LAZY LOADING fallback for older browsers
// ============================================================

if (!('loading' in HTMLImageElement.prototype)) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        obs.unobserve(img);
      }
    });
  });
  images.forEach(img => observer.observe(img));
}


// ============================================================
// 12. ACTIVE NAV LINK on scroll
// ============================================================

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.style.color = href === `#${id}` ? 'var(--gold)' : '';
        });
      }
    });
  }, {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));
}

initActiveNav();
