document.addEventListener('DOMContentLoaded', () => {

  /* ---- CURSOR ---- */
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function tickRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(tickRing);
  })();

  document.querySelectorAll('a, button, .skill-card, .project-card, .pillar, .tl-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorRing.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorRing.classList.remove('hover'); });
  });

  /* ---- PARTICLES ---- */
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x       = Math.random() * canvas.width;
      this.y       = init ? Math.random() * canvas.height : canvas.height + 10;
      this.size    = Math.random() * 1.6 + 0.4;
      this.speedY  = -(Math.random() * 0.35 + 0.1);
      this.speedX  = (Math.random() - 0.5) * 0.25;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = 'hsl(215,100%,72%)';
      ctx.fill();
      ctx.restore();
    }
  }

  const particles = Array.from({ length: 80 }, () => new Particle());
  (function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(tick);
  })();

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- HAMBURGER ---- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- SECTION SCROLL ANIMATIONS ---- */
  const animatedSections = document.querySelectorAll('[data-animate]');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '-20% 0px' });
  animatedSections.forEach(sec => sectionObserver.observe(sec));

  /* ---- SKILL BARS ---- */
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute('data-w') + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-fill').forEach(f => skillObserver.observe(f));

  /* ---- COUNTERS ---- */
  function animateCounter(el, target) {
    let current = 0;
    const step  = target / (1500 / 16);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + '+';
      if (current >= target) clearInterval(timer);
    }, 16);
  }
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.getAttribute('data-target')));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(c => counterObserver.observe(c));

  /* ---- TYPING EFFECT ---- */
  const typingPhrases = [
    'Where mathematics meets markets.',
    'Building intelligent financial models.',
    'Decoding risk, one variable at a time.',
    'Shaping the future of African finance.',
    'From JKUAT to global markets.'
  ];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;
  const typingEl = document.getElementById('typingText');

  function typeEffect() {
    if (!typingEl) return;
    const current = typingPhrases[phraseIndex];
    if (isDeleting) {
      charIndex--;
      typingEl.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      typingEl.textContent = current.slice(0, charIndex);
    }
    let delay = isDeleting ? 38 : 72;
    if (!isDeleting && charIndex === current.length) {
      delay = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      delay = 350;
    }
    setTimeout(typeEffect, delay);
  }
  setTimeout(typeEffect, 800);

  /* ---- HERO TITLE CHARACTER ANIMATION ---- */
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.querySelectorAll('.line').forEach((line, li) => {
      const text = line.textContent;
      line.textContent = '';
      [...text].forEach((char, ci) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.cssText = [
          'display:inline-block',
          'opacity:0',
          'transform:translateY(26px) rotateX(-50deg)',
          `transition:opacity 0.45s ease ${(li * 0.26 + ci * 0.026).toFixed(3)}s,transform 0.45s ease ${(li * 0.26 + ci * 0.026).toFixed(3)}s`
        ].join(';');
        line.appendChild(span);
      });
    });
    setTimeout(() => {
      heroTitle.querySelectorAll('span').forEach(s => {
        s.style.opacity = '1';
        s.style.transform = 'translateY(0) rotateX(0)';
      });
    }, 120);
  }

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-primary');
      btn.querySelector('span').textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        formSuccess.classList.add('show');
        contactForm.reset();
        btn.querySelector('span').textContent = 'Send Message';
        btn.disabled = false;
      }, 1400);
    });
  }

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--white)' : '';
    });
  }, { passive: true });

  /* ---- 3D TILT ON CARDS ---- */
  document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r    = card.getBoundingClientRect();
      const rotX = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -4;
      const rotY = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  4;
      card.style.transform  = `translateY(-5px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      card.style.transition = 'transform 0.08s ease, border-color 0.3s, box-shadow 0.3s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.3s';
    });
  });

  /* ---- SCROLL PROGRESS BAR ---- */
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;top:0;left:0;height:2px;width:0;background:linear-gradient(90deg,#1d6feb,#3d8bff,#f0c040);z-index:9997;box-shadow:0 0 8px rgba(61,139,255,.55);pointer-events:none;';
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });

});
