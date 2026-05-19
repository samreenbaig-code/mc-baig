// Initialize page interactions and animations.
window.addEventListener('load', () => {
  document.getElementById('loader').classList.add('hide');
  if (window.AOS) AOS.init({ duration: 900, once: true });
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Animated counters
const counters = document.querySelectorAll('[data-counter]');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.counter);
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      value += step;
      if (value >= target) {
        value = target;
        clearInterval(timer);
      }
      el.textContent = value;
    }, 22);
    observer.unobserve(el);
  });
});
counters.forEach((el) => counterObserver.observe(el));

// Testimonial rotation
const slides = [...document.querySelectorAll('#carousel blockquote')];
let idx = 0;
setInterval(() => {
  if (!slides.length) return;
  slides[idx].classList.remove('active');
  idx = (idx + 1) % slides.length;
  slides[idx].classList.add('active');
}, 4200);

// Newsletter submission placeholder
const form = document.getElementById('newsletterForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = new FormData(form).get('email');
    await fetch('http://localhost:5000/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    form.reset();
    alert('Thanks for subscribing to McBaigs updates.');
  });
}
