// ========================================
// Theme Toggle
// ========================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check saved preference or system preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  html.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  html.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ========================================
// Navigation
// ========================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav.classList.toggle('nav--scrolled', scrollY > 50);
  lastScroll = scrollY;
});

// Mobile toggle
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('is-open');
  const isOpen = navMenu.classList.contains('is-open');
  navToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
  });
});

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
const animateElements = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('is-visible');
      }, parseInt(delay));
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach(el => observer.observe(el));

// ========================================
// Sticky CTA (Mobile)
// ========================================
const stickyCta = document.getElementById('stickyCta');
const heroSection = document.getElementById('hero');
const ctaSection = document.getElementById('kontakt');

if (stickyCta) {
  const stickyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Show sticky CTA when hero is out of view
      if (entry.target === heroSection) {
        if (!entry.isIntersecting) {
          stickyCta.classList.add('sticky-cta--visible');
        } else {
          stickyCta.classList.remove('sticky-cta--visible');
        }
      }
      // Hide sticky CTA when CTA section is in view
      if (entry.target === ctaSection && entry.isIntersecting) {
        stickyCta.classList.remove('sticky-cta--visible');
      }
    });
  }, { threshold: 0.1 });

  stickyObserver.observe(heroSection);
  stickyObserver.observe(ctaSection);
}

// ========================================
// Smooth scroll for anchor links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========================================
// Contact Form
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');
    const privacy = contactForm.querySelector('#privacy');

    let valid = true;

    [name, email, message].forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#ef4444';
        valid = false;
      }
    });

    if (email.value && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      email.style.borderColor = '#ef4444';
      valid = false;
    }

    if (!privacy.checked) {
      privacy.parentElement.style.color = '#ef4444';
      valid = false;
    } else {
      privacy.parentElement.style.color = '';
    }

    if (!valid) return;

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Wird gesendet...';
    btn.disabled = true;

    fetch('/api/kontakt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        phone: contactForm.querySelector('#phone').value,
        website: contactForm.querySelector('#website').value,
        message: message.value
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          btn.innerHTML = '✓ Anfrage gesendet!';
          btn.style.background = '#10b981';
          contactForm.reset();
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
        } else {
          btn.innerHTML = 'Fehler – bitte erneut versuchen';
          btn.style.background = '#ef4444';
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
        }
      })
      .catch(() => {
        btn.innerHTML = 'Fehler – bitte erneut versuchen';
        btn.style.background = '#ef4444';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      });
  });
}

// ========================================
// Active nav link on scroll
// ========================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.style.color = 'var(--primary)';
        link.style.fontWeight = '600';
      } else {
        link.style.color = '';
        link.style.fontWeight = '';
      }
    }
  });
});
