/* ================================================
   Netflix Clone — Landing Page JS
   FAQ Accordion, Email CTA, Scroll Effects
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ─────────────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── FAQ Accordion ────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Email form validation & redirect ─────────
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  document.querySelectorAll('.hero-email-form').forEach(form => {
    const input = form.querySelector('.hero-email-input');
    const btn   = form.querySelector('.hero-email-btn');
    const error = form.querySelector('.hero-email-error');

    btn.addEventListener('click', () => {
      const val = input.value.trim();
      if (!val) {
        showError(error, 'Email is required.');
        input.focus();
        return;
      }
      if (!validateEmail(val)) {
        showError(error, 'Please enter a valid email address.');
        input.focus();
        return;
      }
      // Save email and redirect
      localStorage.setItem('netflixEmail', val);
      window.location.href = 'signup.html';
    });

    input.addEventListener('input', () => {
      if (error) error.textContent = '';
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') btn.click();
    });
  });

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = '';
  }

  // ── Intersection Observer for feature sections ─
  const sections = document.querySelectorAll('.feature-section, .faq-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(30px)';
    s.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(s);
  });

});
