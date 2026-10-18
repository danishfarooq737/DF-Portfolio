// ==========================================================================
// Danish Farooq — Full-Stack Portfolio Scripts
// Vanilla JavaScript with zero dependencies for speed and cross-browser reliability.
// ==========================================================================

// 1. Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2. Sticky nav background on scroll
const navbar = document.getElementById('navbar');
const setNavState = () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 8);
};
setNavState();
window.addEventListener('scroll', setNavState, { passive: true });

// 3. Scroll progress bar — fills the thin line under the navbar as the
// visitor scrolls down the page. Pure math, works in every browser.
const scrollProgress = document.getElementById('scrollProgress');
const setScrollProgress = () => {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + '%';
};
setScrollProgress();
window.addEventListener('scroll', setScrollProgress, { passive: true });
window.addEventListener('resize', setScrollProgress);

// 4. Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the mobile menu after a link is tapped
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 5. Smooth scroll for in-page anchor links (CSS scroll-behavior handles the
// animation; this prevents the default jump and manages focus for accessibility).
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#' || targetId.length < 2) return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

// 6. Scroll-reveal: fade + rise elements into view as the user scrolls.
// Works smoothly in Chrome, Edge, Safari, and Firefox.
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // No IntersectionObserver support — show everything immediately.
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// 7. Contact form — validates the fields, then opens the visitor's email client
// pre-filled with the message details. Reliable, lightweight, zero third-party dependencies.
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const formStatus = document.getElementById('formStatus');
  const destinationEmail = 'danishfarooqraja2006@gmail.com';

  const fieldEls = {
    name: document.getElementById('cf-name'),
    email: document.getElementById('cf-email'),
    message: document.getElementById('cf-message'),
  };

  const errorEls = {
    name: document.getElementById('cf-name-error'),
    email: document.getElementById('cf-email-error'),
    message: document.getElementById('cf-message-error'),
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setFieldError = (key, message) => {
    const wrapper = fieldEls[key].closest('.form-field');
    if (message) {
      wrapper.classList.add('has-error');
      errorEls[key].textContent = message;
    } else {
      wrapper.classList.remove('has-error');
      errorEls[key].textContent = '';
    }
  };

  const showStatus = (message, kind) => {
    formStatus.textContent = message;
    formStatus.className = 'form-status is-visible' + (kind ? ' ' + kind : '');
  };

  const validate = () => {
    let isValid = true;

    if (!fieldEls.name.value.trim()) {
      setFieldError('name', 'Please enter your name.');
      isValid = false;
    } else {
      setFieldError('name', '');
    }

    if (!emailPattern.test(fieldEls.email.value.trim())) {
      setFieldError('email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError('email', '');
    }

    if (!fieldEls.message.value.trim()) {
      setFieldError('message', 'Please add a short message.');
      isValid = false;
    } else {
      setFieldError('message', '');
    }

    return isValid;
  };

  // Clear a field's error as soon as the visitor starts typing
  Object.keys(fieldEls).forEach((key) => {
    fieldEls[key].addEventListener('input', () => setFieldError(key, ''));
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validate()) {
      showStatus('Please fix the highlighted field(s) above.', 'error');
      return;
    }

    const name = fieldEls.name.value.trim();
    const email = fieldEls.email.value.trim();
    const message = fieldEls.message.value.trim();

    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    const mailtoUrl =
      `mailto:${destinationEmail}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    showStatus('Opening your email app with the message ready to send…', 'success');
    contactForm.reset();
  });
}

// 8. Subtle 3D tilt on project cards as mouse moves over them.
// Enabled exclusively for mouse pointer devices to avoid touch interference.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const tiltCards = document.querySelectorAll('.project-card');
  tiltCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.35s ease';
    });
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.35s ease';
      card.style.transform = '';
    });
  });
}

// 9. Infinite Marquee Animation & Viewport Management
const marqueeViewport = document.getElementById('projectsMarqueeViewport');
const marqueeTogglePlay = document.getElementById('marqueeTogglePlay');
const marqueeViewToggle = document.getElementById('marqueeViewToggle');
const projectsGridView = document.getElementById('projectsGridView');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let isGridView = false;

// Apply Category Filter to both Marquee cards and Grid cards
const applyFilter = (filter) => {
  // 1. In Marquee Stream Mode:
  // Instead of hiding cards (which causes layout reflows and resets the marquee loop),
  // we highlight matching cards with an illuminated glass border and dim non-matching ones.
  const marqueeCards = marqueeViewport ? marqueeViewport.querySelectorAll('.project-card') : [];
  marqueeCards.forEach(card => {
    const categories = (card.dataset.category || '').split(/\s+/);
    const matches = filter === 'all' || categories.includes(filter);

    if (filter === 'all') {
      card.classList.remove('is-dimmed');
      card.classList.remove('is-highlighted');
    } else if (matches) {
      card.classList.remove('is-dimmed');
      card.classList.add('is-highlighted');
    } else {
      card.classList.add('is-dimmed');
      card.classList.remove('is-highlighted');
    }
  });

  // 2. In Stationary Grid Mode:
  // Cards are hidden/shown directly via .is-hidden
  const gridCards = projectsGridView ? projectsGridView.querySelectorAll('.project-card') : [];
  gridCards.forEach(card => {
    const categories = (card.dataset.category || '').split(/\s+/);
    const matches = filter === 'all' || categories.includes(filter);

    if (matches) {
      card.classList.remove('is-hidden');
      card.classList.add('is-visible');
    } else {
      card.classList.add('is-hidden');
    }
  });
};

// Filter button click handler
if (filterButtons.length) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      currentFilter = btn.dataset.filter || 'all';
      applyFilter(currentFilter);
    });
  });
}

// Play / Pause Marquee Stream Toggle
if (marqueeTogglePlay && marqueeViewport) {
  marqueeTogglePlay.addEventListener('click', () => {
    const isPaused = marqueeViewport.classList.toggle('is-paused');
    const iconPause = marqueeTogglePlay.querySelector('.icon-pause');
    const iconPlay = marqueeTogglePlay.querySelector('.icon-play');
    const btnText = marqueeTogglePlay.querySelector('.btn-text');

    if (iconPause && iconPlay) {
      iconPause.style.display = isPaused ? 'none' : 'inline-block';
      iconPlay.style.display = isPaused ? 'inline-block' : 'none';
    }
    if (btnText) {
      btnText.textContent = isPaused ? 'Resume stream' : 'Pause stream';
    }
    marqueeTogglePlay.setAttribute('aria-label', isPaused ? 'Resume marquee animation' : 'Pause marquee animation');
    marqueeTogglePlay.setAttribute('aria-pressed', String(isPaused));
  });
}

// Switch between Infinite Marquee Stream and Stationary Grid View
if (marqueeViewToggle && marqueeViewport && projectsGridView) {
  marqueeViewToggle.addEventListener('click', () => {
    isGridView = !isGridView;

    const iconGrid = marqueeViewToggle.querySelector('.icon-grid');
    const iconStream = marqueeViewToggle.querySelector('.icon-stream');
    const btnText = marqueeViewToggle.querySelector('.btn-text');

    if (isGridView) {
      // Show stationary grid, hide marquee
      marqueeViewport.style.display = 'none';
      projectsGridView.removeAttribute('hidden');
      projectsGridView.style.display = 'grid';

      if (iconGrid && iconStream) {
        iconGrid.style.display = 'none';
        iconStream.style.display = 'inline-block';
      }
      if (btnText) btnText.textContent = 'Marquee stream';
      marqueeViewToggle.setAttribute('aria-label', 'Switch to marquee stream view');
      marqueeViewToggle.title = 'Switch to Marquee Stream';

      // Hide or disable marquee play/pause button while in grid view
      if (marqueeTogglePlay) marqueeTogglePlay.style.display = 'none';
    } else {
      // Show marquee, hide stationary grid
      projectsGridView.style.display = 'none';
      projectsGridView.setAttribute('hidden', '');
      marqueeViewport.style.display = 'block';

      if (iconGrid && iconStream) {
        iconGrid.style.display = 'inline-block';
        iconStream.style.display = 'none';
      }
      if (btnText) btnText.textContent = 'Grid view';
      marqueeViewToggle.setAttribute('aria-label', 'Switch to stationary grid view');
      marqueeViewToggle.title = 'Switch to Grid View';

      // Re-enable marquee play/pause button
      if (marqueeTogglePlay) marqueeTogglePlay.style.display = 'inline-flex';
    }

    applyFilter(currentFilter);
  });
}

// 10. Accessibility: Respect prefers-reduced-motion
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const handleReducedMotion = (e) => {
  if (e.matches) {
    if (marqueeViewport) marqueeViewport.classList.add('is-paused');
    if (marqueeTogglePlay) {
      const iconPause = marqueeTogglePlay.querySelector('.icon-pause');
      const iconPlay = marqueeTogglePlay.querySelector('.icon-play');
      const btnText = marqueeTogglePlay.querySelector('.btn-text');
      if (iconPause && iconPlay) {
        iconPause.style.display = 'none';
        iconPlay.style.display = 'inline-block';
      }
      if (btnText) btnText.textContent = 'Resume stream';
      marqueeTogglePlay.setAttribute('aria-pressed', 'true');
    }
  }
};
handleReducedMotion(motionQuery);
if (motionQuery.addEventListener) {
  motionQuery.addEventListener('change', handleReducedMotion);
}
