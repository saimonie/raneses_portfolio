// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth scroll for nav links and logo
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile menu when clicking a nav item
      if (navLinks.classList.contains('active')) navLinks.classList.remove('active');
    }
  });
});

// IntersectionObserver to reveal sections and trigger skill animation
const sections = document.querySelectorAll('.section');
const observerOptions = { threshold: 0.18 };

const sectionObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');

      if (entry.target.id === 'skills') {
        animateSkillCircles();
      }

      obs.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

/* -------- Skill circle creation + animation -------- */
function animateSkillCircles() {
  document.querySelectorAll('.circle').forEach(circleEl => {
    if (circleEl.querySelector('svg')) return;

    const percent = parseInt(circleEl.dataset.percent || '0', 10);
    const size = 100;
    const stroke = 8;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);

    const bg = document.createElementNS(svgNS, 'circle');
    bg.setAttribute('cx', size / 2);
    bg.setAttribute('cy', size / 2);
    bg.setAttribute('r', radius);
    bg.setAttribute('stroke', '#e6e6e6');
    bg.setAttribute('stroke-width', stroke);
    bg.setAttribute('fill', 'none');

    const fg = document.createElementNS(svgNS, 'circle');
    fg.setAttribute('cx', size / 2);
    fg.setAttribute('cy', size / 2);
    fg.setAttribute('r', radius);
    fg.setAttribute('stroke', '#0077ff');
    fg.setAttribute('stroke-width', stroke);
    fg.setAttribute('fill', 'none');
    fg.setAttribute('stroke-linecap', 'round');

    fg.style.transform = 'rotate(-90deg)';
    fg.style.transformOrigin = '50% 50%';

    fg.setAttribute('stroke-dasharray', circumference);
    fg.setAttribute('stroke-dashoffset', circumference);
    fg.style.transition = 'stroke-dashoffset 1.6s ease';

    svg.appendChild(bg);
    svg.appendChild(fg);
    circleEl.appendChild(svg);

    const text = document.createElement('div');
    text.className = 'circle-text';
    text.textContent = '0%';
    circleEl.appendChild(text);

    setTimeout(() => {
      const offset = circumference * (1 - percent / 100);
      fg.style.strokeDashoffset = offset;

      let current = 0;
      const duration = 1500;
      const stepTime = Math.max(16, Math.floor(duration / percent || 1));
      const step = () => {
        current++;
        text.textContent = current + '%';
        if (current < percent) {
          setTimeout(step, stepTime);
        } else {
          text.textContent = percent + '%';
        }
      };
      if (percent > 0) step();
    }, 80);
  });
}
