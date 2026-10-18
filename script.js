// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Sticky nav background on scroll
const navbar = document.getElementById('navbar');
const setNavState = () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 8);
};
setNavState();
window.addEventListener('scroll', setNavState, { passive: true });

// Scroll progress bar — fills the thin line under the navbar as the
// visitor scrolls down the page. Plain math, works in every browser.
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

// Mobile nav toggle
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

// Smooth scroll for in-page anchor links (CSS scroll-behavior handles the
// animation; this just prevents the default jump in older browsers and
// keeps focus management sane for accessibility).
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

// Scroll-reveal: fade + rise elements into view as the user scrolls.
// Works the same in every modern browser; a prefers-reduced-motion rule in
// style.css shortens/removes the motion for visitors who ask for that.
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // No IntersectionObserver support — just show everything immediately.
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// Contact form — validates the fields, then hands the message to the
// visitor's own email app (pre-filled and ready to send). This site has no
// backend/server, so this is the reliable, zero-setup way to make "Send
// message" actually work in every browser without a third-party account.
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

  // Clear a field's error as soon as the visitor starts fixing it.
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

    // Opens the visitor's default mail app with everything pre-filled —
    // works the same way across desktop and mobile browsers.
    window.location.href = mailtoUrl;

    showStatus('Opening your email app with the message ready to send…', 'success');
    contactForm.reset();
  });
}

// Subtle 3D tilt on project / featured cards as the mouse moves over them.
// Only wired up on pointer devices with real mouse hover (fine pointer) so
// it never interferes with touch scrolling on phones/tablets.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const tiltCards = document.querySelectorAll('.project-card, .featured-project');
  tiltCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.35s ease';
    });
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.35s ease';
      card.style.transform = '';
    });
  });
}

// Project category filter tabs
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const featuredProject = document.querySelector('.featured-project');

if (filterButtons.length) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      // Filter featured project
      if (featuredProject) {
        const featCat = (featuredProject.dataset.category || '').split(/\s+/);
        if (filter === 'all' || featCat.includes(filter)) {
          featuredProject.classList.remove('is-hidden');
        } else {
          featuredProject.classList.add('is-hidden');
        }
      }

      // Filter grid cards
      projectCards.forEach(card => {
        const cat = (card.dataset.category || '').split(/\s+/);
        if (filter === 'all' || cat.includes(filter)) {
          card.classList.remove('is-hidden');
          // Trigger reveal visibility if needed
          card.classList.add('is-visible');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

