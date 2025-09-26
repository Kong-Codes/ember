// Set active link based on current path
(function setActiveNav() {
  try {
    const links = document.querySelectorAll('.nav-links a');
    const path = window.location.pathname.replace(/\/$/, '/index.html');
    links.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      if (linkPath === path || (path.endsWith('/index.html') && linkPath === '/')) {
        link.classList.add('active');
      }
    });
  } catch (e) {}
})();

// Basic contact form handler (intercepts submit for demo only)
(function contactFormHandler() {
  const form = document.querySelector('form[data-form="contact"]');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const button = form.querySelector('button[type="submit"]');
    if (button) {
      const original = button.textContent;
      button.disabled = true; button.textContent = 'Sending...';
      setTimeout(() => { button.disabled = false; button.textContent = original; alert('Thanks! We\'ll be in touch.'); form.reset(); }, 800);
    }
  });
})();

