// ─── Mobile Menu ────────────────────────────────────────────────────────────

const menuBtn = document.querySelector('.md\\:hidden button');
let mobileMenu = null;

function createMobileMenu() {
  const menu = document.createElement('div');
  menu.id = 'mobile-menu';
  menu.className = 'fixed inset-0 z-40 bg-slate-900/98 backdrop-blur-md flex flex-col items-center justify-center space-y-8 text-white text-2xl font-bold';
  menu.style.transition = 'opacity 0.3s ease';
  menu.style.opacity = '0';

  const links = [
    { href: '#about',    label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#process',  label: 'Process' },
    { href: '#contact',  label: 'Contact' },
  ];

  links.forEach(({ href, label }) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    a.className = 'hover:text-teal-400 transition-colors';
    a.addEventListener('click', closeMobileMenu);
    menu.appendChild(a);
  });

  const cta = document.createElement('a');
  cta.href = '#contact';
  cta.textContent = 'Request Quote';
  cta.className = 'mt-4 bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full font-bold transition-all';
  cta.addEventListener('click', closeMobileMenu);
  menu.appendChild(cta);

  // Close button
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.className = 'absolute top-5 right-6 text-white text-3xl focus:outline-none';
  closeBtn.addEventListener('click', closeMobileMenu);
  menu.appendChild(closeBtn);

  document.body.appendChild(menu);
  return menu;
}

function openMobileMenu() {
  if (!mobileMenu) mobileMenu = createMobileMenu();
  mobileMenu.style.display = 'flex';
  requestAnimationFrame(() => { mobileMenu.style.opacity = '1'; });
  document.body.style.overflow = 'hidden';
  menuBtn.textContent = '✕';
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.style.opacity = '0';
  setTimeout(() => {
    mobileMenu.style.display = 'none';
    document.body.style.overflow = '';
    menuBtn.textContent = '☰';
  }, 300);
}

if (menuBtn) {
  menuBtn.textContent = '☰';
  menuBtn.addEventListener('click', () => {
    mobileMenu && mobileMenu.style.display === 'flex' ? closeMobileMenu() : openMobileMenu();
  });
}


// ─── Scroll-reveal animations ────────────────────────────────────────────────

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slideUp');
      entry.target.style.opacity = '1';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('section > div, .scroll-mt-header').forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
});


// ─── Contact form ────────────────────────────────────────────────────────────

const form = document.querySelector('form');

if (form) {
  form.removeAttribute('onsubmit');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"], button:last-of-type');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending…';
    }

    setTimeout(() => {
      form.innerHTML = `
        <div class="text-center py-12 animate-fadeIn">
          <h3 class="text-2xl font-bold text-slate-900 mb-3">Inquiry Sent!</h3>
          <p class="text-slate-500 mb-8">Thank you for reaching out. Our team will contact you within 1 business day.</p>
          <button
            class="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3 rounded-lg transition-all"
            id="reset-form"
          >Send Another Message</button>
        </div>`;

      document.getElementById('reset-form').addEventListener('click', () => location.reload());
    }, 1200);
  });
}


// ─── Back-to-top button ──────────────────────────────────────────────────────

const backToTop = document.createElement('button');
backToTop.textContent = '↑';
backToTop.title = 'Back to top';
backToTop.style.cssText = `
  position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
  width: 44px; height: 44px; border-radius: 50%;
  background: #14b8a6; color: #fff; font-size: 1.2rem; font-weight: bold;
  border: none; cursor: pointer; box-shadow: 0 4px 16px rgba(20,184,166,.4);
  opacity: 0; transition: opacity 0.3s, transform 0.3s;
  display: flex; align-items: center; justify-content: center;
`;
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  const show = window.scrollY > 400;
  backToTop.style.opacity = show ? '1' : '0';
  backToTop.style.pointerEvents = show ? 'auto' : 'none';
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
