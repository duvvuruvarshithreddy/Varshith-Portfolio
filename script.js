
'use strict';

/* =========================================
   CONFIGURATION
========================================= */

const CONTACT_EMAIL = 'varshitreddy2007@gmail.com';

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

/* =========================================
   LOADER
========================================= */

window.addEventListener('load', () => {
  const loader = $('#loader');

  if (loader) {
    setTimeout(() => loader.classList.add('done'), 700);
  }
});

/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = $('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   TOAST MESSAGE
========================================= */

let toastTimer;

function toast(message) {
  const toastElement = $('#toast');

  if (!toastElement) return;

  toastElement.textContent = message;
  toastElement.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toastElement.classList.remove('show');
  }, 2600);
}

/* =========================================
   PLACEHOLDER LINKS
========================================= */

$$('a[data-placeholder]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      toast(
        (link.dataset.placeholder || 'This') +
        ' link coming soon'
      );
    }
  });
});

/* =========================================
   THEME TOGGLE
========================================= */

const root = document.documentElement;
const themeButton = $('#themeToggle');

function setTheme(theme) {
  root.setAttribute('data-theme', theme);

  if (themeButton) {
    themeButton.textContent =
      theme === 'dark' ? '🌙' : '☀️';
  }

  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    // Continue if browser storage is unavailable.
  }
}

let savedTheme = null;

try {
  savedTheme = localStorage.getItem('theme');
} catch (error) {
  savedTheme = null;
}

setTheme(savedTheme || 'dark');

if (themeButton) {
  themeButton.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');

    setTheme(
      currentTheme === 'dark' ? 'light' : 'dark'
    );
  });
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menu = $('#menu');
const menuButton = $('#menuBtn');

if (menu && menuButton) {
  menuButton.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuButton.textContent = isOpen ? '✕' : '☰';
  });

  $$('#menu a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');

      menuButton.setAttribute(
        'aria-expanded',
        'false'
      );

      menuButton.textContent = '☰';
    });
  });
}

/* =========================================
   TYPING ANIMATION
========================================= */

const phrases = [
  'AI Software Engineer',
  'B.Tech CSE (AI & ML) Student',
  'AI & Web Development Enthusiast'
];

const typedElement = $('#typed');

if (typedElement) {
  if (reduceMotion) {
    typedElement.textContent = phrases[0];
  } else {
    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeText() {
      const currentPhrase = phrases[phraseIndex];

      typedElement.textContent =
        currentPhrase.slice(0, characterIndex);

      if (
        !deleting &&
        characterIndex === currentPhrase.length
      ) {
        deleting = true;
        setTimeout(typeText, 1500);
        return;
      }

      if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      characterIndex += deleting ? -1 : 1;

      setTimeout(
        typeText,
        deleting ? 40 : 80
      );
    }

    typeText();
  }
}

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = $$('.reveal');

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay =
      (index % 4) * 80 + 'ms';

    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add('visible');
  });
}

/* =========================================
   ACTIVE NAVIGATION
========================================= */

const navigationLinks = $$('#menu a');

const sections = navigationLinks
  .map(link => {
    const target = link.getAttribute('href');

    return target && target.startsWith('#')
      ? $(target)
      : null;
  })
  .filter(Boolean);

const toTopButton = $('#toTop');

function handleScroll() {
  const scrollPosition = window.scrollY;

  if (toTopButton) {
    toTopButton.classList.toggle(
      'show',
      scrollPosition > 500
    );
  }

  let currentSection = sections[0];

  sections.forEach(section => {
    if (section.offsetTop - 140 <= scrollPosition) {
      currentSection = section;
    }
  });

  if (currentSection) {
    navigationLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') ===
        '#' + currentSection.id
      );
    });
  }
}

window.addEventListener(
  'scroll',
  handleScroll,
  { passive: true }
);

handleScroll();

if (toTopButton) {
  toTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  });
}

/* =========================================
   3D CARD TILT
========================================= */

if (!reduceMotion) {
  $$('.tilt').forEach(card => {
    card.addEventListener('mousemove', event => {
      const rect = card.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `rotateY(${x * 14}deg) ` +
        `rotateX(${-y * 14}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* =========================================
   CUSTOM CURSOR
========================================= */

if (
  !reduceMotion &&
  window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches
) {
  const cursorDot = $('.cursor-dot');
  const cursorRing = $('.cursor-ring');

  if (cursorDot && cursorRing) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.body.classList.add('has-cursor');

    window.addEventListener('mousemove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursorDot.style.transform =
        `translate(${mouseX}px, ${mouseY}px)`;
    });

    function followCursor() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      cursorRing.style.transform =
        `translate(${ringX}px, ${ringY}px)`;

      requestAnimationFrame(followCursor);
    }

    followCursor();

    $$('a, button, input, textarea').forEach(element => {
      element.addEventListener('mouseenter', () => {
        cursorRing.classList.add('hover');
      });

      element.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('hover');
      });
    });
  }
}

/* =========================================
   PARTICLE BACKGROUND
========================================= */

const canvas = $('#particles');

if (canvas && !reduceMotion) {
  const context = canvas.getContext('2d');

  if (context) {
    let width;
    let height;
    let particles = [];

    const mouse = {
      x: -999,
      y: -999
    };

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      const count = Math.min(
        90,
        Math.floor(width * height / 16000)
      );

      particles = Array.from(
        { length: count },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 1.8 + 0.6
        })
      );
    }

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('mousemove', event => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    });

    function drawParticles() {
      context.clearRect(0, 0, width, height);

      const lightMode =
        root.getAttribute('data-theme') === 'light';

      const rgb = lightMode
        ? '20,110,230'
        : '34,228,255';

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (
          particle.x < 0 ||
          particle.x > width
        ) {
          particle.vx *= -1;
        }

        if (
          particle.y < 0 ||
          particle.y > height
        ) {
          particle.vy *= -1;
        }

        context.beginPath();

        context.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        context.fillStyle = `rgba(${rgb},0.8)`;
        context.fill();

        for (
          let j = index + 1;
          j < particles.length;
          j++
        ) {
          const other = particles[j];

          const distance = Math.hypot(
            particle.x - other.x,
            particle.y - other.y
          );

          if (distance < 120) {
            context.strokeStyle =
              `rgba(${rgb},${0.18 * (1 - distance / 120)})`;

            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        const mouseDistance = Math.hypot(
          particle.x - mouse.x,
          particle.y - mouse.y
        );

        if (mouseDistance < 150) {
          context.strokeStyle =
            `rgba(${rgb},${0.3 * (1 - mouseDistance / 150)})`;

          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(mouse.x, mouse.y);
          context.stroke();
        }
      });

      requestAnimationFrame(drawParticles);
    }

    drawParticles();
  }
}

/* =========================================
   CONTACT FORM VALIDATION
========================================= */

const contactForm = $('#contactForm');

if (contactForm) {
  const fields = [
    {
      input: $('#name'),
      error: $('#nameErr'),
      validate: value => value.trim().length >= 2,
      message: 'Enter your name (at least 2 characters).'
    },
    {
      input: $('#email'),
      error: $('#emailErr'),
      validate: value =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
      message: 'Enter a valid email address.'
    },
    {
      input: $('#message'),
      error: $('#msgErr'),
      validate: value => value.trim().length >= 10,
      message: 'Write a message of at least 10 characters.'
    }
  ];

  function validateField(field) {
    if (!field.input || !field.error) return true;

    const valid = field.validate(field.input.value);

    field.error.textContent =
      valid ? '' : field.message;

    field.input.setAttribute(
      'aria-invalid',
      String(!valid)
    );

    return valid;
  }

  fields.forEach(field => {
    if (field.input) {
      field.input.addEventListener('input', () => {
        if (field.error && field.error.textContent) {
          validateField(field);
        }
      });
    }
  });

  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const valid = fields
      .map(validateField)
      .every(Boolean);

    const status = $('#formStatus');

    if (!valid) {
      if (status) {
        status.textContent =
          'Please fix the highlighted fields.';
      }

      return;
    }

    if (
      !CONTACT_EMAIL ||
      CONTACT_EMAIL === 'your-email@example.com'
    ) {
      if (status) {
        status.textContent =
          'Contact form is not configured yet. Please use the email shown on this page.';
      }

      return;
    }

    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();

    const subject = encodeURIComponent(
      'Portfolio message from ' + name
    );

    const body = encodeURIComponent(
      message +
      '\n\nFrom: ' + name +
      ' (' + email + ')'
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    if (status) {
      status.textContent =
        'Opening your email app to send the message.';
    }

    contactForm.reset();

    fields.forEach(field => {
      if (field.error) {
        field.error.textContent = '';
      }

      if (field.input) {
        field.input.setAttribute('aria-invalid', 'false');
      }
    });
  });
}

/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
  '%cWelcome to my portfolio!',
  'color:#00d9ff;font-size:18px;font-weight:bold;'
);
