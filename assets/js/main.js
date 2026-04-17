/* ── CURSOR ── */
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateTrail() {
  tx += (mx - tx) * 0.15;
  ty += (my - ty) * 0.15;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursorTrail.style.width = '50px';
    cursorTrail.style.height = '50px';
    cursorTrail.style.borderColor = 'rgba(184,255,87,0.4)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '12px';
    cursor.style.height = '12px';
    cursorTrail.style.width = '36px';
    cursorTrail.style.height = '36px';
    cursorTrail.style.borderColor = 'rgba(184,255,87,0.5)';
  });
});

// Hide cursor on mobile
if (window.matchMedia('(pointer: coarse)').matches) {
  cursor.style.display = 'none';
  cursorTrail.style.display = 'none';
  document.body.style.cursor = 'auto';
}

/* ── NAV SCROLL ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  }
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  });
});

/* ── INTERSECTION OBSERVER (scroll reveal) ── */
const revealEls = document.querySelectorAll('.section-header, .about-text, .about-visual, .skill-category, .project-card, .timeline-item, .edu-card, .cert-card, .why-item, .contact-info, .contact-form');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  observer.observe(el);
});

/* ── SKILL BARS ── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(fill => {
        setTimeout(() => fill.classList.add('animated'), 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillBarsSection = document.querySelector('.skill-bars');
if (skillBarsSection) barObserver.observe(skillBarsSection);

/* ── SMOOTH ACTIVE NAV LINK ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--text)';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));

/* ── CONTACT FORM ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  const btn = e.target.querySelector('.btn-submit span');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    note.textContent = 'Thanks for reaching out! I will get back to you soon.';
    setTimeout(() => {
      btn.textContent = originalText;
      note.textContent = '';
      e.target.reset();
    }, 4000);
  }, 1500);
}

/* ── HERO PARALLAX ── */
const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBgText) heroBgText.style.transform = `translateY(calc(-50% + ${y * 0.2}px))`;
});

/* ── STAGGER CHILD ANIMATIONS ── */
document.querySelectorAll('.skills-grid, .projects-grid, .edu-grid, .certs-grid, .why-grid').forEach(grid => {
  const children = Array.from(grid.children);
  const staggerObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * 0.1}s`;
      });
      staggerObserver.unobserve(entries[0].target);
    }
  }, { threshold: 0.1 });
  staggerObserver.observe(grid);
});

/* ── GLOWING GRID LINES (subtle decorative effect) ── */
(function createNoiseTexture() {
  // Subtle pulse on hero name letters on hover
  const heroName = document.querySelector('.hero-name');
  if (heroName) {
    heroName.addEventListener('mousemove', (e) => {
      const rect = heroName.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width;
      heroName.style.backgroundImage = `linear-gradient(${90 + xPct * 30}deg, var(--text), var(--accent))`;
      heroName.style.webkitBackgroundClip = 'text';
      heroName.style.webkitTextFillColor = 'transparent';
    });
    heroName.addEventListener('mouseleave', () => {
      heroName.style.backgroundImage = '';
      heroName.style.webkitBackgroundClip = '';
      heroName.style.webkitTextFillColor = '';
    });
  }
})();

/* ── TILT EFFECT ON PROJECT CARDS ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) perspective(800px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
