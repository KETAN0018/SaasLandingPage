/**
 * TRAINLYZE — Modern Fitness SaaS Landing Page
 * Complete Vanilla JavaScript Application
 * Tagline: TRAIN. TRACK. TRANSFORM.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. TOAST NOTIFICATION SYSTEM
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, iconClass = 'fa-solid fa-circle-check text-lime') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <i class="${iconClass} toast-icon" aria-hidden="true"></i>
      <span class="toast-text">${message}</span>
    `;
    toastContainer.appendChild(toast);

    // Trigger reveal transition
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 400);
    }, 4000);
  }

  /* ==========================================================================
     2. STICKY NAVBAR & SCROLLSPY
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy: update active nav link
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });

        mobileNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Initial check

  /* ==========================================================================
     3. MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  function openMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBackdrop.classList.add('open');
    mobileBackdrop.setAttribute('aria-hidden', 'false');
    mobileMenuToggle.classList.add('is-active');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBackdrop.classList.remove('open');
    mobileBackdrop.setAttribute('aria-hidden', 'true');
    mobileMenuToggle.classList.remove('is-active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
  }

  // Close drawer when clicking any link inside mobile navigation
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  const mobileCtaBtn = document.querySelector('.mobile-cta-btn');
  if (mobileCtaBtn) {
    mobileCtaBtn.addEventListener('click', closeMobileMenu);
  }

  /* ==========================================================================
     4. SMOOTH SCROLLING FOR ALL ANCHOR LINKS
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 80;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        // Update URL hash without jump
        history.pushState(null, null, targetId);
      }
    });
  });

  /* ==========================================================================
     5. PRICING MONTHLY / YEARLY TOGGLE SWITCH
     ========================================================================== */
  const billingToggle = document.getElementById('billing-toggle');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const proBillingSub = document.getElementById('pro-billing-sub');
  const eliteBillingSub = document.getElementById('elite-billing-sub');

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      const isYearly = billingToggle.getAttribute('aria-checked') === 'true';
      const newState = !isYearly;
      billingToggle.setAttribute('aria-checked', newState.toString());

      priceAmounts.forEach(priceEl => {
        const monthlyVal = priceEl.getAttribute('data-monthly');
        const yearlyVal = priceEl.getAttribute('data-yearly');
        const targetVal = newState ? yearlyVal : monthlyVal;

        if (prefersReducedMotion) {
          priceEl.textContent = targetVal;
        } else {
          // Smooth fade and update
          priceEl.style.opacity = '0';
          setTimeout(() => {
            priceEl.textContent = targetVal;
            priceEl.style.opacity = '1';
          }, 150);
        }
      });

      // Update subtitle billing notices
      if (newState) {
        if (proBillingSub) proBillingSub.textContent = 'Billed annually ($115/yr) • Save 20%';
        if (eliteBillingSub) eliteBillingSub.textContent = 'Billed annually ($230/yr) • Save 20%';
        showToast('Switched to Yearly Billing: 20% discount applied! 💸', 'fa-solid fa-tags text-lime');
      } else {
        if (proBillingSub) proBillingSub.textContent = 'Billed monthly • Cancel anytime';
        if (eliteBillingSub) eliteBillingSub.textContent = 'Billed monthly • Cancel anytime';
      }
    });
  }

  // Interactive Plan CTA Selection
  document.querySelectorAll('.plan-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const planName = this.getAttribute('data-plan-name') || 'Selected';
      showToast(`${planName} plan selected! Redirecting to checkout...`, 'fa-solid fa-cart-shopping text-lime');
      setTimeout(() => {
        openAuthModal('signup');
      }, 700);
    });
  });

  /* ==========================================================================
     6. FAQ ACCORDION (SMOOTH & ACCESSIBLE)
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    if (questionBtn && answerPanel) {
      questionBtn.addEventListener('click', () => {
        const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

        // Optional: close other open items for clean accordion UX
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question');
            const otherAns = otherItem.querySelector('.faq-answer');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherAns) otherAns.style.maxHeight = null;
          }
        });

        // Toggle current item
        if (isExpanded) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
          answerPanel.style.maxHeight = null;
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
          answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
        }
      });
    }
  });

  /* ==========================================================================
     7. SCROLL REVEAL ANIMATIONS & STAT COUNTERS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const counterElements = document.querySelectorAll('.counter');
  const animatedCounters = new Set();

  function animateCounter(el) {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);

    const target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = target >= 1000 ? target.toLocaleString() : target;
      return;
    }

    const duration = 1800; // ms
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic function
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeProgress * target);

      el.textContent = target >= 1000 ? currentVal.toLocaleString() : currentVal;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        el.textContent = target >= 1000 ? target.toLocaleString() : target;
      }
    }

    requestAnimationFrame(updateNumber);
  }

  if ('IntersectionObserver' in window) {
    // Observer for fade-in slide-up reveals
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Trigger any counters inside this element
          entry.target.querySelectorAll('.counter').forEach(counter => animateCounter(counter));
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Standalone observer for direct counters
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(counter => counterObserver.observe(counter));
  } else {
    // Fallback if IntersectionObserver is unsupported
    revealElements.forEach(el => el.classList.add('revealed'));
    counterElements.forEach(counter => animateCounter(counter));
  }

  /* ==========================================================================
     8. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  function handleBackToTopVisibility() {
    if (!backToTopBtn) return;
    if (window.scrollY > 450) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ==========================================================================
     9. NEWSLETTER FORM VALIDATION
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailVal = newsletterEmail.value.trim();

      if (!emailVal) {
        newsletterFeedback.textContent = 'Please enter your email address.';
        newsletterFeedback.className = 'form-feedback error';
        newsletterEmail.focus();
        return;
      }

      if (!validateEmail(emailVal)) {
        newsletterFeedback.textContent = 'Please enter a valid email address (e.g., alex@domain.com).';
        newsletterFeedback.className = 'form-feedback error';
        newsletterEmail.focus();
        return;
      }

      // Success state
      newsletterFeedback.textContent = '✓ Subscribed successfully! Welcome to Trainlyze updates.';
      newsletterFeedback.className = 'form-feedback success';
      newsletterEmail.value = '';
      showToast('Welcome to the Trainlyze newsletter! Check your inbox soon.', 'fa-solid fa-envelope-circle-check text-lime');

      // Clear success message after 5 seconds
      setTimeout(() => {
        newsletterFeedback.textContent = '';
        newsletterFeedback.className = 'form-feedback';
      }, 5000);
    });

    newsletterEmail.addEventListener('input', () => {
      if (newsletterFeedback.textContent) {
        newsletterFeedback.textContent = '';
        newsletterFeedback.className = 'form-feedback';
      }
    });
  }

  /* ==========================================================================
     10. AUTHENTICATION MODAL (LOGIN / SIGN UP)
     ========================================================================== */
  const authModal = document.getElementById('auth-modal');
  const openLoginBtn = document.getElementById('open-login-btn');
  const mobileLoginBtn = document.getElementById('mobile-login-btn');
  const authModalClose = document.getElementById('auth-modal-close');
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const panelLogin = document.getElementById('panel-login');
  const panelSignup = document.getElementById('panel-signup');
  const openSignupTriggers = document.querySelectorAll('.open-signup-trigger');
  const demoLoginBtn = document.getElementById('demo-login-btn');

  function openAuthModal(defaultTab = 'login') {
    if (!authModal) return;
    authModal.classList.add('open');
    authModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (defaultTab === 'signup') {
      switchAuthTab('signup');
    } else {
      switchAuthTab('login');
    }
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function switchAuthTab(tab) {
    if (tab === 'signup') {
      tabSignup.classList.add('active');
      tabSignup.setAttribute('aria-selected', 'true');
      tabLogin.classList.remove('active');
      tabLogin.setAttribute('aria-selected', 'false');
      panelSignup.classList.add('active');
      panelLogin.classList.remove('active');
    } else {
      tabLogin.classList.add('active');
      tabLogin.setAttribute('aria-selected', 'true');
      tabSignup.classList.remove('active');
      tabSignup.setAttribute('aria-selected', 'false');
      panelLogin.classList.add('active');
      panelSignup.classList.remove('active');
    }
  }

  if (openLoginBtn) {
    openLoginBtn.addEventListener('click', () => openAuthModal('login'));
  }

  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {
      closeMobileMenu();
      openAuthModal('login');
    });
  }

  openSignupTriggers.forEach(btn => {
    btn.addEventListener('click', () => openAuthModal('signup'));
  });

  if (authModalClose) {
    authModalClose.addEventListener('click', closeAuthModal);
  }

  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) {
        closeAuthModal();
      }
    });
  }

  // Keyboard accessibility: ESC closes modal & drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAuthModal();
      closeMobileMenu();
    }
  });

  if (tabLogin) {
    tabLogin.addEventListener('click', () => switchAuthTab('login'));
  }

  if (tabSignup) {
    tabSignup.addEventListener('click', () => switchAuthTab('signup'));
  }

  // Demo Login Instant Simulation
  if (demoLoginBtn) {
    demoLoginBtn.addEventListener('click', () => {
      closeAuthModal();
      showToast('Logged in as Alex Rivera (Pro Demo Athlete) 🔥', 'fa-solid fa-user-check text-lime');
      // Smooth scroll to dashboard to view personal numbers
      const showcaseSection = document.getElementById('showcase');
      if (showcaseSection) {
        showcaseSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Password visibility toggle
  document.querySelectorAll('.toggle-password-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-regular fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fa-regular fa-eye';
      }
    });
  });

  // Login form submit validation
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      const emailError = document.getElementById('login-email-error');
      const passError = document.getElementById('login-password-error');

      let isValid = true;
      emailError.textContent = '';
      passError.textContent = '';

      if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
      }

      if (!passInput.value || passInput.value.length < 6) {
        passError.textContent = 'Password must be at least 6 characters.';
        isValid = false;
      }

      if (isValid) {
        closeAuthModal();
        showToast('Successfully logged in! Welcome back, Athlete.', 'fa-solid fa-circle-check text-lime');
      }
    });
  }

  // Signup form submit validation
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('signup-name');
      const emailInput = document.getElementById('signup-email');
      const passInput = document.getElementById('signup-password');
      const nameError = document.getElementById('signup-name-error');
      const emailError = document.getElementById('signup-email-error');
      const passError = document.getElementById('signup-password-error');

      let isValid = true;
      nameError.textContent = '';
      emailError.textContent = '';
      passError.textContent = '';

      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your full name.';
        isValid = false;
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email.';
        isValid = false;
      }

      if (!passInput.value || passInput.value.length < 8) {
        passError.textContent = 'Password must be at least 8 characters.';
        isValid = false;
      }

      if (isValid) {
        closeAuthModal();
        showToast(`Account created for ${nameInput.value}! Free trial active. 🚀`, 'fa-solid fa-user-plus text-lime');
      }
    });
  }

  /* ==========================================================================
     11. INTERACTIVE WORKOUT SPLIT CALCULATOR
     ========================================================================== */
  const goalPills = document.querySelectorAll('.goal-pill');
  const daysRange = document.getElementById('days-range');
  const daysValBadge = document.getElementById('days-val-badge');
  const fitnessLevel = document.getElementById('fitness-level');
  const calcSplitTitle = document.getElementById('calc-split-title');
  const calcSetsVal = document.getElementById('calc-sets-val');
  const calcCalsVal = document.getElementById('calc-cals-val');
  const calcRestVal = document.getElementById('calc-rest-val');
  const splitScheduleContainer = document.getElementById('split-schedule-container');

  let currentGoal = 'strength';

  function updateCalculator() {
    const days = parseInt(daysRange.value, 10);
    const level = fitnessLevel ? fitnessLevel.value : 'intermediate';

    if (daysValBadge) {
      daysValBadge.textContent = `${days} Days / Week`;
    }

    let splitName = '';
    let totalSets = 0;
    let calories = 0;
    let restPeriod = '';
    let schedule = [];

    // Multiplier based on experience
    const levelMultiplier = level === 'advanced' ? 1.25 : level === 'beginner' ? 0.8 : 1.0;

    if (currentGoal === 'strength') {
      restPeriod = '120 - 180s';
      if (days === 3) {
        splitName = 'Full Body Heavy Compound Rotation';
        totalSets = Math.round(48 * levelMultiplier);
        calories = 2100;
        schedule = [
          { day: 'Day 1', text: 'Squat & Bench Press Focus' },
          { day: 'Day 2', text: 'Deadlift & Overhead Press' },
          { day: 'Day 3', text: 'Full Body Heavy Accessory' }
        ];
      } else if (days === 4) {
        splitName = 'Upper / Lower Heavy Strength Split';
        totalSets = Math.round(64 * levelMultiplier);
        calories = 2850;
        schedule = [
          { day: 'Day 1', text: 'Upper Power (Bench & Rows)' },
          { day: 'Day 2', text: 'Lower Power (Squats & Calves)' },
          { day: 'Day 3', text: 'Upper Accessory & Arms' },
          { day: 'Day 4', text: 'Lower Posterior (Deadlifts)' }
        ];
      } else if (days === 5) {
        splitName = 'Push / Pull / Legs / Upper / Lower';
        totalSets = Math.round(76 * levelMultiplier);
        calories = 3400;
        schedule = [
          { day: 'Day 1', text: 'Push Power' },
          { day: 'Day 2', text: 'Pull Power' },
          { day: 'Day 3', text: 'Legs Heavy' },
          { day: 'Day 4', text: 'Upper Hypertrophy' },
          { day: 'Day 5', text: 'Lower Volume' }
        ];
      } else {
        splitName = 'PPL x 2 High Frequency Strength';
        totalSets = Math.round(92 * levelMultiplier);
        calories = 4100;
        schedule = [
          { day: 'Day 1', text: 'Push A' },
          { day: 'Day 2', text: 'Pull A' },
          { day: 'Day 3', text: 'Legs A' },
          { day: 'Day 4', text: 'Push B' },
          { day: 'Day 5', text: 'Pull B' },
          { day: 'Day 6', text: 'Legs B' }
        ];
      }
    } else if (currentGoal === 'hypertrophy') {
      restPeriod = '60 - 90s';
      if (days === 3) {
        splitName = 'Push / Pull / Legs Classic Hypertrophy';
        totalSets = Math.round(54 * levelMultiplier);
        calories = 2250;
        schedule = [
          { day: 'Day 1', text: 'Chest, Shoulders & Triceps' },
          { day: 'Day 2', text: 'Back, Traps & Biceps' },
          { day: 'Day 3', text: 'Quads, Hamstrings & Calves' }
        ];
      } else if (days === 4) {
        splitName = 'Upper / Lower Hypertrophy Specialization';
        totalSets = Math.round(72 * levelMultiplier);
        calories = 3100;
        schedule = [
          { day: 'Day 1', text: 'Upper Hypertrophy (Chest & Back)' },
          { day: 'Day 2', text: 'Lower Hypertrophy (Quads Focus)' },
          { day: 'Day 3', text: 'Upper Hypertrophy (Shoulders & Arms)' },
          { day: 'Day 4', text: 'Lower Hypertrophy (Glutes & Hamstrings)' }
        ];
      } else if (days === 5) {
        splitName = 'Bro-Split Targeted Muscle Isolation';
        totalSets = Math.round(85 * levelMultiplier);
        calories = 3600;
        schedule = [
          { day: 'Day 1', text: 'Chest & Abs' },
          { day: 'Day 2', text: 'Back & Core' },
          { day: 'Day 3', text: 'Shoulders & Traps' },
          { day: 'Day 4', text: 'Legs & Calves' },
          { day: 'Day 5', text: 'Arms Specialization' }
        ];
      } else {
        splitName = 'Push / Pull / Legs Volume Overload (PPL x 2)';
        totalSets = Math.round(105 * levelMultiplier);
        calories = 4300;
        schedule = [
          { day: 'Day 1', text: 'Push A (Chest Dominant)' },
          { day: 'Day 2', text: 'Pull A (Lats & Biceps)' },
          { day: 'Day 3', text: 'Legs A (Quads & Calves)' },
          { day: 'Day 4', text: 'Push B (Deltoids & Triceps)' },
          { day: 'Day 5', text: 'Pull B (Upper Back Thickness)' },
          { day: 'Day 6', text: 'Legs B (Hamstrings & Posterior)' }
        ];
      }
    } else { // conditioning & fat loss
      restPeriod = '30 - 60s';
      totalSets = Math.round(days * 14 * levelMultiplier);
      calories = Math.round(days * 620);
      splitName = `${days}-Day High-Density Athletic Conditioning & Strength`;
      schedule = [
        { day: 'Day 1', text: 'Full Body Density & Kettlebell Complexes' },
        { day: 'Day 2', text: 'Zone 4 HIIT Sprint Intervals' },
        { day: 'Day 3', text: 'Barbell Olympic / Power Complexes' }
      ];
      if (days >= 4) schedule.push({ day: 'Day 4', text: 'Cardio Pacing & Calisthenics' });
      if (days >= 5) schedule.push({ day: 'Day 5', text: 'Metabolic Finisher Circuit' });
      if (days >= 6) schedule.push({ day: 'Day 6', text: 'Active Aerobic Recovery & Mobility' });
    }

    if (calcSplitTitle) calcSplitTitle.textContent = splitName;
    if (calcSetsVal) calcSetsVal.textContent = `${totalSets} Sets`;
    if (calcCalsVal) calcCalsVal.textContent = `${calories.toLocaleString()} kcal`;
    if (calcRestVal) calcRestVal.textContent = restPeriod;

    if (splitScheduleContainer) {
      splitScheduleContainer.innerHTML = schedule.map(item => `
        <div class="schedule-day-pill">
          <span class="day-tag">${item.day}</span>
          <span>${item.text}</span>
        </div>
      `).join('');
    }
  }

  goalPills.forEach(pill => {
    pill.addEventListener('click', function() {
      goalPills.forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      currentGoal = this.getAttribute('data-goal');
      updateCalculator();
    });
  });

  if (daysRange) {
    daysRange.addEventListener('input', updateCalculator);
  }

  if (fitnessLevel) {
    fitnessLevel.addEventListener('change', updateCalculator);
  }

  // Initial calculator render
  updateCalculator();

  /* ==========================================================================
     12. SHOWCASE HIGHLIGHT CARDS INTERACTIVITY
     ========================================================================== */
  const highlightCards = document.querySelectorAll('.info-highlight-card');
  highlightCards.forEach(card => {
    card.addEventListener('click', function() {
      highlightCards.forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const highlightType = this.getAttribute('data-highlight');
      if (highlightType === 'realtime') {
        showToast('Real-time sensor sync active in preview! 📡', 'fa-solid fa-tower-broadcast text-lime');
      } else if (highlightType === 'visualization') {
        showToast('Interactive chart visualization enabled 📊', 'fa-solid fa-chart-column text-lime');
      } else if (highlightType === 'insights') {
        showToast('AI CNS Fatigue recovery index calculated ✨', 'fa-solid fa-wand-magic-sparkles text-lime');
      }
    });
  });

  // Showcase chart day bars click feedback
  const chartBars = document.querySelectorAll('.chart-bar-group');
  chartBars.forEach(bar => {
    bar.addEventListener('click', function() {
      const day = this.getAttribute('data-day');
      const volume = this.getAttribute('data-volume');
      const duration = this.getAttribute('data-duration');
      showToast(`${day}: ${volume} volume across ${duration} session`, 'fa-solid fa-dumbbell text-lime');
    });
  });

  // Legal Links Modal Simulation
  ['link-privacy', 'link-terms', 'link-cookies', 'link-security', 'forgot-pass-link'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Trainlyze policies are fully updated for 2026 GDPR & CCPA compliance.', 'fa-solid fa-shield-halved text-lime');
      });
    }
  });

  console.log('⚡ Trainlyze SaaS application initialized successfully.');
});
