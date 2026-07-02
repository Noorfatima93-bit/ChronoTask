/**
 * ChronoTask — Main Application Script
 * All buttons functional: modal, toast, dashboard interactions, navigation.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================
  // TOAST SYSTEM
  // ==========================================================
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  let toastTimer;

  const showToast = (message) => {
    clearTimeout(toastTimer);
    toastMsg.textContent = message;
    toast.classList.add('toast--visible');
    toast.removeAttribute('aria-hidden');
    toastTimer = setTimeout(() => {
      toast.classList.remove('toast--visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 3000);
  };

  // ==========================================================
  // DEMO MODAL
  // ==========================================================
  const modal = document.getElementById('demoModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const demoForm = document.getElementById('demoForm');

  const openModal = () => {
    modal.classList.add('modal--open');
    modal.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    const nameInput = document.getElementById('demoName');
    if (nameInput) nameInput.focus();
  };

  const closeModal = () => {
    modal.classList.remove('modal--open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-action="demo"], .btn--primary, .btn--white').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  modalOverlay.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('modal--open')) closeModal();
  });

  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('demoName').value.trim() || 'friend';
    closeModal();
    showToast('Thanks ' + name + '! We will be in touch shortly.');
    demoForm.reset();
  });

  // ==========================================================
  // NAVBAR SCROLL
  // ==========================================================
  const navbar = document.getElementById('navbar');
  const handleNavbarScroll = () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ==========================================================
  // MOBILE MENU
  // ==========================================================
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navbarNav');
  const overlay = document.getElementById('navOverlay');

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !nav.classList.contains('navbar__nav--active');
    hamburger.setAttribute('aria-expanded', isOpen);
    nav.classList.toggle('navbar__nav--active', isOpen);
    overlay.classList.toggle('nav-overlay--active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggleMenu());
  overlay.addEventListener('click', () => toggleMenu(false));

  nav.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('navbar__nav--active')) {
      toggleMenu(false);
    }
  });

  // Focus trap in mobile nav
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && nav.classList.contains('navbar__nav--active')) {
      const focusable = nav.querySelectorAll('a, button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ==========================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      } else if (targetId && targetId !== '#') {
        // Map unknown nav links to existing sections
        const sectionMap = {
          '#resources': '#solutions',
          '#pricing': '#features'
        };
        const mapped = document.querySelector(sectionMap[targetId]);
        if (mapped) {
          e.preventDefault();
          const offset = navbar.offsetHeight + 20;
          const top = mapped.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // ==========================================================
  // SCROLL REVEAL
  // ==========================================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  setTimeout(() => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('reveal--visible');
        revealObserver.unobserve(el);
      }
    });
  }, 100);

  // ==========================================================
  // BUTTON RIPPLE
  // ==========================================================
  document.querySelectorAll('.btn--ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty('--ripple-x', x + '%');
      this.style.setProperty('--ripple-y', y + '%');
    });
  });

  // ==========================================================
  // ACTIVITY CHART ANIMATION
  // ==========================================================
  const animateChartBars = () => {
    document.querySelectorAll('.chart__bar').forEach(bar => {
      const targetHeight = bar.style.height;
      bar.style.height = '0%';
      setTimeout(() => { bar.style.height = targetHeight; }, 200);
    });
  };

  const dashMockup = document.querySelector('.dashboard__mockup');
  if (dashMockup) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(animateChartBars, 400);
          chartObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    chartObserver.observe(dashMockup);
  }

  // ==========================================================
  // PARALLAX ON HERO FLOATING ELEMENTS
  // ==========================================================
  const floats = document.querySelectorAll('.hero__float');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        floats.forEach((el, i) => {
          const speed = 0.03 + (i * 0.01);
          el.style.transform = 'translateY(' + (window.scrollY * speed) + 'px)';
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ==========================================================
  // DASHBOARD CHECKBOX INTERACTION
  // ==========================================================
  document.querySelectorAll('.widget__todo-item input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', function () {
      const span = this.nextElementSibling;
      if (span) {
        span.innerHTML = this.checked ? '<s>' + span.textContent + '</s>' : span.textContent;
      }
    });
  });

  // ==========================================================
  // DASHBOARD TOP BAR INTERACTIONS
  // ==========================================================

  // Search
  const searchInput = document.querySelector('.dashboard__search input');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        e.preventDefault();
        showToast('Searching for: ' + searchInput.value.trim());
        searchInput.value = '';
      }
    });
  }

  // Notifications bell
  document.querySelectorAll('.dashboard__icon-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const dot = btn.querySelector('.dashboard__notif-dot');
      if (dot) dot.style.display = 'none';
      showToast('No new notifications');
    });
  });

  // Avatar click
  const avatar = document.querySelector('.dashboard__avatar');
  if (avatar) {
    avatar.addEventListener('click', () => {
      showToast('Profile settings');
    });
  }

  // ==========================================================
  // DASHBOARD WIDGET INTERACTIONS
  // ==========================================================

  // + Add button in To Do
  document.querySelectorAll('.widget--todo .widget__action').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Add a new task');
    });
  });

  // Timer buttons
  document.querySelectorAll('.widget__timer-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isPause = this.querySelector('rect[x="6"]');
      showToast(isPause ? 'Timer paused' : 'Timer stopped');
      // Toggle pause/play visual
      if (isPause) {
        this.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
      }
    });
  });

  // + Invite in Team widget
  document.querySelectorAll('.widget--team .widget__action').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Invite team members');
    });
  });

  // View all in Assigned
  document.querySelectorAll('.widget--assigned .widget__action').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Viewing all assigned tasks');
    });
  });

  // ==========================================================
  // TALK TO SALES BUTTON
  // ==========================================================
  document.querySelectorAll('.btn--ghost-white, .btn--ghost').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Only handle non-primary ghost buttons (Talk to Sales, Watch Video)
      if (btn.classList.contains('btn--primary')) return;
      e.preventDefault();
      showToast('Our sales team will contact you shortly.');
    });
  });

  // ==========================================================
  // DASHBOARD SIDEBAR LINK INTERACTIONS
  // ==========================================================
  document.querySelectorAll('.sidebar__link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('sidebar__link--active'));
      this.classList.add('sidebar__link--active');
      const name = this.querySelector('span') ? this.querySelector('span').textContent : 'page';
      showToast('Navigated to ' + name);
    });
  });

  // ==========================================================
  // FOOTER LINK TOAST
  // ==========================================================
  document.querySelectorAll('.footer__links a, .footer__social a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
        const parentHeading = link.closest('.footer__col');
        const heading = parentHeading ? parentHeading.querySelector('.footer__heading') : null;
        const section = heading ? heading.textContent : 'page';
        showToast('Navigated to ' + section.trim() + ' section');
      }
    });
  });

  // ==========================================================
  // COUNTER ANIMATION FOR STATS
  // ==========================================================
  const animateCounters = () => {
    document.querySelectorAll('.hero__stat-number').forEach(stat => {
      const text = stat.textContent;
      if (text.includes('\u2605')) return;
      const target = parseInt(text.replace(/[^0-9]/g, ''));
      if (isNaN(target)) return;
      let current = 0;
      const increment = Math.ceil(target / 60);
      const suffix = text.replace(/[0-9]/g, '');
      const counter = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(counter); }
        stat.textContent = current.toLocaleString() + suffix;
      }, 25);
    });
  };

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounters(); counterObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(heroSection);
  }

  // ==========================================================
  // RESPONSIVE RESIZE
  // ==========================================================
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (window.innerWidth > 768 && nav.classList.contains('navbar__nav--active')) {
        toggleMenu(false);
      }
    }, 250);
  });

  // ==========================================================
  // HERO ENTRANCE ANIMATION
  // ==========================================================
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    heroContent.style.animation = 'fadeIn 0.8s ease-out';
  }

  // ==========================================================
  // CONSOLE BRANDING
  // ==========================================================
  console.log(
    '%c\u23F1 ChronoTask %cBuilt with love',
    'font-size:20px; font-weight:800; color:#3B82F6;',
    'font-size:14px; color:#6B7280;'
  );

});
