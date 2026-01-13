// Small interaction script (assets/js/main.js)
document.addEventListener('DOMContentLoaded', function () {
  // Insert current year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Simple scroll reveal for cards and tiles
  const srItems = document.querySelectorAll('.card, .tile, .hero-content');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal');
        observer.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});

  srItems.forEach(i => observer.observe(i));
});
