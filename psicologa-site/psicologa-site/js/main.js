document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('.faq-question');
    if (!button) return;
    button.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  const form = document.querySelector('#contactForm');
  const notice = document.querySelector('#formNotice');

  if (form && notice) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      notice.textContent = 'Mensagem enviada com sucesso. Personalize a integração com WhatsApp, e-mail ou formulário real depois.';
      form.reset();
    });
  }
});
