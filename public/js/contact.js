const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = document.getElementById('contact-message');

    message.textContent = 'Thank you for your message! This is a demonstration form. No email was sent.';

    contactForm.reset();
  });
}