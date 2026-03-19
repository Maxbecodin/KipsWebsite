/* ============================================================
   Kip's Cards and Hobby Shop — Main JavaScript
   ============================================================ */

// ---------- Navbar scroll effect ----------
const navbar = document.querySelector('.navbar');

const handleScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  const backTop = document.querySelector('.back-top');
  if (backTop) {
    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  }
};

window.addEventListener('scroll', handleScroll, { passive: true });

// ---------- Active nav link ----------
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

navLinks.forEach(link => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
    link.classList.add('active');
  }
});

// ---------- Mobile Nav ----------
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const closeBtn = document.querySelector('.close-btn');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ---------- Scroll Reveal ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- Back to Top ----------
const backTopBtn = document.querySelector('.back-top');
if (backTopBtn) {
  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------- Contact Form ----------
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;

    // Simulate loading state
    submitBtn.innerHTML = '<span style="display:inline-block;animation:spin 0.7s linear infinite;border:2px solid var(--navy);border-top-color:transparent;border-radius:50%;width:18px;height:18px;"></span> Sending...';
    submitBtn.disabled = true;

    // Simulate async send (replace with actual fetch() to a backend later)
    setTimeout(() => {
      const formWrap = document.querySelector('.contact-form-wrap');
      const formEl = document.getElementById('contactForm');
      const successEl = document.querySelector('.form-success');

      if (formEl && successEl) {
        formEl.style.display = 'none';
        successEl.style.display = 'block';
      }
    }, 1500);
  });
}

// ---------- Ticker duplication for seamless loop ----------
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  // Clone children for seamless infinite scroll
  const clone = tickerTrack.cloneNode(true);
  tickerTrack.parentElement.appendChild(clone);
}

// ---------- Spin keyframe injection ----------
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);
