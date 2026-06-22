// =========================================================
// PORTFOLIO NAVIGATION SCRIPT
// Controls the horizontal sliding between the 4 full-page panels:
// 0 = Home, 1 = About, 2 = Projects, 3 = Contact
// =========================================================

(function () {
  const track = document.getElementById('track');
  const dots = document.querySelectorAll('.dot');
  const arrowPrev = document.getElementById('arrow-prev');
  const arrowNext = document.getElementById('arrow-next');
  const panelLabel = document.getElementById('panel-label');
  const gotoButtons = document.querySelectorAll('[data-goto]');

  const PANEL_NAMES = ['Home', 'About', 'Projects', 'Contact'];
  const TOTAL_PANELS = PANEL_NAMES.length;

  let currentIndex = 0;
  let isAnimating = false;

  // Moves the track to show the panel at `index`, and updates
  // every piece of UI that reflects "where am I": dots, arrows, label.
  function goToPanel(index) {
    // Clamp so we never slide past the first or last panel
    if (index < 0 || index >= TOTAL_PANELS || isAnimating) return;

    currentIndex = index;
    isAnimating = true;

    // Slide the track: each panel is 100vw wide, so moving to
    // panel N means translating left by N * 100vw
    track.style.transform = `translateX(-${currentIndex * 100}vw)`;

    updateDots();
    updateArrows();
    updateLabel();

    // Match this timeout to the CSS transition duration (0.7s)
    setTimeout(() => { isAnimating = false; }, 700);
  }

  function updateDots() {
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function updateArrows() {
    // Hide "prev" on the first panel, hide "next" on the last panel
    arrowPrev.disabled = currentIndex === 0;
    arrowNext.disabled = currentIndex === TOTAL_PANELS - 1;
  }

  function updateLabel() {
    panelLabel.textContent = PANEL_NAMES[currentIndex];
  }

  // ---- Arrow click handlers (the core feature requested) ----
  arrowNext.addEventListener('click', () => goToPanel(currentIndex + 1));
  arrowPrev.addEventListener('click', () => goToPanel(currentIndex - 1));

  // ---- Dot navigation (click any dot to jump directly) ----
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToPanel(parseInt(dot.dataset.index, 10));
    });
  });

  // ---- "View Projects" / "Get in Touch" buttons on Home panel ----
  gotoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      goToPanel(parseInt(btn.dataset.goto, 10));
    });
  });

  // ---- Keyboard navigation: left/right arrow keys ----
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToPanel(currentIndex + 1);
    if (e.key === 'ArrowLeft') goToPanel(currentIndex - 1);
  });

  // ---- Touch swipe support for mobile ----
  let touchStartX = 0;
  let touchEndX = 0;
  const SWIPE_THRESHOLD = 50;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) goToPanel(currentIndex + 1); // swiped left -> next
      else goToPanel(currentIndex - 1);          // swiped right -> prev
    }
  }, { passive: true });

  // ---- Initialize UI state on load ----
  updateArrows();
  updateLabel();

  // =========================================================
  // CONTACT FORM — basic client-side handling (no backend yet)
  // =========================================================
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill in all fields.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = 'Please enter a valid email address.';
      return;
    }

    // NOTE: This currently only simulates a send.
    // To actually deliver messages, connect this to a backend or
    // a form service (e.g. Formspree, EmailJS) — see the README.
    statusEl.style.color = 'var(--coral-dark)';
    statusEl.textContent = `Thanks, ${name}! Your message has been noted (demo only — connect a backend to send it for real).`;
    form.reset();
  });
})();