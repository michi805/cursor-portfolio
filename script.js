// Utility: smooth scroll
function smoothScrollTo(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: 'smooth' });
}

// Header elevate on scroll
function setupHeaderElevation() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const toggle = () => {
    if (window.scrollY > 8) header.classList.add('elevated');
    else header.classList.remove('elevated');
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

// Mobile nav toggle
function setupNavToggle() {
  const btn = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Reveal on view
function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  items.forEach((i) => io.observe(i));
}

// Contact form validation (client-only)
function setupContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');

  function setFieldError(name, message) {
    const error = form.querySelector(`.field-error[data-for="${name}"]`);
    if (error) error.textContent = message || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    const consent = form.querySelector('#consent');

    setFieldError('name');
    setFieldError('email');
    setFieldError('message');
    setFieldError('consent');

    if (!name.value.trim()) {
      valid = false;
      setFieldError('name', '이름을 입력해 주세요.');
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
      valid = false;
      setFieldError('email', '올바른 이메일 형식을 입력해 주세요.');
    }
    if (!message.value.trim()) {
      valid = false;
      setFieldError('message', '메시지를 입력해 주세요.');
    }
    if (!consent.checked) {
      valid = false;
      setFieldError('consent', '연락 동의가 필요합니다.');
    }

    if (!valid) return;

    // Demo: 실제 백엔드가 없으므로 mailto 링크로 연결하거나, 성공 메시지 표시
    if (status) {
      status.style.color = 'var(--success)';
      status.textContent = '메시지가 준비되었습니다. 기본 메일 앱으로 전환됩니다.';
    }

    const subject = encodeURIComponent('[포트폴리오 문의] ' + name.value.trim());
    const body = encodeURIComponent(`이름: ${name.value}\n이메일: ${email.value}\n\n${message.value}`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
  });
}

// Smooth anchor links
function setupSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          smoothScrollTo(href);
        }
      }
    });
  });
}

// Footer year
function setCurrentYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
}

// Init
window.addEventListener('DOMContentLoaded', () => {
  setupHeaderElevation();
  setupNavToggle();
  setupReveal();
  setupContactForm();
  setupSmoothAnchors();
  setCurrentYear();
});


