/* ================================================
   Netflix Clone — Auth JS
   Sign-In Form, Sign-Up Wizard, localStorage Auth
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const page = document.body.dataset.page;

  if (page === 'signin') initSignIn();
  if (page === 'signup') initSignUp();

  // ── Floating Label Logic (shared) ────────────
  document.querySelectorAll('.form-group').forEach(group => {
    const input = group.querySelector('.form-input');
    if (!input) return;

    const update = () => {
      group.classList.toggle('has-value', input.value.length > 0);
    };

    input.addEventListener('focus', () => group.classList.add('focused'));
    input.addEventListener('blur',  () => { group.classList.remove('focused'); update(); });
    input.addEventListener('input', update);
    update();
  });

  // ── Password Toggle ───────────────────────────
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.form-group-pw').querySelector('.form-input');
      if (!input) return;
      const isText = input.type === 'text';
      input.type = isText ? 'password' : 'text';
      btn.textContent = isText ? 'SHOW' : 'HIDE';
    });
  });

  // ════════════════════════════════════════════
  //  SIGN IN
  // ════════════════════════════════════════════
  function initSignIn() {
    const form     = document.getElementById('signin-form');
    const emailIn  = document.getElementById('signin-email');
    const passIn   = document.getElementById('signin-password');
    const emailErr = document.getElementById('signin-email-error');
    const passErr  = document.getElementById('signin-pass-error');
    const submitBtn= document.getElementById('signin-submit');

    // Pre-fill email if coming from landing
    const savedEmail = localStorage.getItem('netflixEmail');
    if (savedEmail && emailIn) emailIn.value = savedEmail;

    if (!form) return;

    form.addEventListener('submit', async e => {
      e.preventDefault();
      let valid = true;

      // Clear errors
      emailErr.textContent = '';
      passErr.textContent  = '';
      emailIn.classList.remove('error');
      passIn.classList.remove('error');

      // Validate email
      if (!emailIn.value.trim()) {
        emailErr.textContent = 'Please enter your email or phone number.';
        emailIn.classList.add('error');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value.trim())) {
        emailErr.textContent = 'Please enter a valid email address.';
        emailIn.classList.add('error');
        valid = false;
      }

      // Validate password
      if (!passIn.value) {
        passErr.textContent = 'Your password must contain between 4 and 60 characters.';
        passIn.classList.add('error');
        valid = false;
      }

      if (!valid) return;

      // Simulate loading
      submitBtn.classList.add('loading');
      await delay(1200);
      submitBtn.classList.remove('loading');

      // Check stored user
      const storedUser = JSON.parse(localStorage.getItem('netflixUser') || 'null');
      if (storedUser && storedUser.email === emailIn.value.trim()) {
        localStorage.setItem('netflixLoggedIn', 'true');
        window.location.href = 'browse.html';
      } else {
        // Accept any credentials for demo
        localStorage.setItem('netflixLoggedIn', 'true');
        localStorage.setItem('netflixUser', JSON.stringify({ email: emailIn.value.trim() }));
        window.location.href = 'browse.html';
      }
    });
  }

  // ════════════════════════════════════════════
  //  SIGN UP WIZARD
  // ════════════════════════════════════════════
  function initSignUp() {
    let currentStep = 1;
    const totalSteps = 4;

    const steps      = document.querySelectorAll('.signup-step');
    const stepDots   = document.querySelectorAll('.step-dot');
    const stepLines  = document.querySelectorAll('.step-line');

    let selectedPlan = 'standard';

    // Pre-fill email from landing
    const savedEmail = localStorage.getItem('netflixEmail');
    const emailInput = document.getElementById('signup-email');
    if (savedEmail && emailInput) emailInput.value = savedEmail;

    function showStep(n) {
      steps.forEach((s, i) => s.classList.toggle('active', i + 1 === n));
      stepDots.forEach((d, i) => {
        d.classList.toggle('active',   i + 1 === n);
        d.classList.toggle('complete', i + 1 < n);
      });
      stepLines.forEach((l, i) => l.classList.toggle('complete', i + 1 < n));
      currentStep = n;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Step 1 → Step 2 (email)
    const step1Btn = document.getElementById('step1-btn');
    if (step1Btn) {
      step1Btn.addEventListener('click', async () => {
        const emailEl  = document.getElementById('signup-email');
        const emailErr = document.getElementById('signup-email-error');
        emailErr.textContent = '';
        emailEl.classList.remove('error');

        if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
          emailErr.textContent = 'Please enter a valid email address.';
          emailEl.classList.add('error');
          return;
        }
        localStorage.setItem('netflixEmail', emailEl.value.trim());
        step1Btn.classList.add('loading');
        await delay(600);
        step1Btn.classList.remove('loading');
        showStep(2);
      });
    }

    // Plan selection
    document.querySelectorAll('.plan-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedPlan = card.dataset.plan;
      });
    });

    // Step 2 → Step 3 (plan)
    const step2Btn = document.getElementById('step2-btn');
    if (step2Btn) step2Btn.addEventListener('click', () => showStep(3));

    // Step 3 → Step 4 (password)
    const step3Btn = document.getElementById('step3-btn');
    if (step3Btn) {
      step3Btn.addEventListener('click', async () => {
        const passEl  = document.getElementById('signup-password');
        const passErr = document.getElementById('signup-pass-error');
        passErr.textContent = '';
        passEl.classList.remove('error');

        if (!passEl.value || passEl.value.length < 4) {
          passErr.textContent = 'Your password must contain between 4 and 60 characters.';
          passEl.classList.add('error');
          return;
        }
        step3Btn.classList.add('loading');
        await delay(600);
        step3Btn.classList.remove('loading');
        showStep(4);
      });
    }

    // Step 4 → Done (payment)
    const step4Btn = document.getElementById('step4-btn');
    if (step4Btn) {
      step4Btn.addEventListener('click', async () => {
        const cardNum = document.getElementById('card-number');
        const cardExp = document.getElementById('card-expiry');
        const cardCvc = document.getElementById('card-cvc');
        const cardName= document.getElementById('card-name');
        let valid = true;

        [cardNum, cardExp, cardCvc, cardName].forEach(el => {
          if (!el) return;
          const err = document.getElementById(el.id + '-error');
          if (err) err.textContent = '';
          el.classList.remove('error');
          if (!el.value.trim()) {
            if (err) err.textContent = 'This field is required.';
            el.classList.add('error');
            valid = false;
          }
        });

        if (!valid) return;

        step4Btn.classList.add('loading');
        await delay(1600);

        // Save user
        const email = localStorage.getItem('netflixEmail') || 'user@example.com';
        const pass  = document.getElementById('signup-password')?.value || '';
        localStorage.setItem('netflixUser', JSON.stringify({ email, plan: selectedPlan }));
        localStorage.setItem('netflixLoggedIn', 'true');
        window.location.href = 'browse.html';
      });
    }

    // Card number formatting
    const cardNumInput = document.getElementById('card-number');
    if (cardNumInput) {
      cardNumInput.addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
      });
    }

    const cardExpInput = document.getElementById('card-expiry');
    if (cardExpInput) {
      cardExpInput.addEventListener('input', e => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 4);
        if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2);
        e.target.value = v;
      });
    }

    const cardCvcInput = document.getElementById('card-cvc');
    if (cardCvcInput) {
      cardCvcInput.addEventListener('input', e => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
      });
    }

    showStep(1);
  }

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

});
