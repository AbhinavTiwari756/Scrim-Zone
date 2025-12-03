/* Mobile menu toggle */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

/* Smooth reveal on scroll using IntersectionObserver */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optionally unobserve to improve perf
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

reveals.forEach(r => io.observe(r));

/* Small header background change on scroll */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  nav.style.background = window.scrollY > 40 ? 'rgba(4,8,18,0.9)' : 'rgba(4,8,18,0.6)';
});

/* Parallax effect for hero image (subtle) */
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const rect = heroImg.getBoundingClientRect();
  const screenCenter = window.innerHeight / 2;
  const offset = (rect.top - screenCenter) * 0.02;
  heroImg.style.transform = `translateY(${offset}px)`;
});

/* Accessibility: press R to go to register */
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'r') {
    document.getElementById('register')?.scrollIntoView({behavior:'smooth'});
  }
});