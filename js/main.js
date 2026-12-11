const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }));
}

document.querySelectorAll('.faq-item button').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    item.classList.toggle('open');
    button.setAttribute('aria-expanded', item.classList.contains('open'));
  });
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    const firstName = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const interest = contactForm.elements.interest.value;
    const text = contactForm.elements.message.value.trim();
    message.className = 'form-message';
    if (!firstName || !email || !interest || text.length < 20) {
      message.textContent = 'Revisa los campos: el mensaje debe tener al menos 20 caracteres.';
      message.classList.add('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = 'Introduce una dirección de correo válida.';
      message.classList.add('error');
      return;
    }
    message.textContent = `Gracias, ${firstName}. Hemos recibido tu solicitud. Nuestro equipo te responderá en 24 horas.`;
    message.classList.add('success');
    contactForm.reset();
  });
}
