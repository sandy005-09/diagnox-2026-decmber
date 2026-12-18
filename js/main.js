window.getProjectRoot = function() {
  const path = window.location.pathname;
  const pagesIndex = path.indexOf('/pages/');
  if (pagesIndex !== -1) {
    return path.substring(0, pagesIndex + 1);
  }
  return path.substring(0, path.lastIndexOf('/') + 1);
};

// Module: Main Global Script | /js/main.js

/**
 * Loads a component from /components/ using fetch and injects it into a selector.
 * If fetch fails (due to CORS in file:// protocol, network errors, etc.), it falls back to hardcoded component HTML.
 * @param {string} selector - The CSS selector of the container
 * @param {string} file - The filename of the component HTML partial
 */
async function loadComponent(selector, file) {
  const root = window.getProjectRoot();
  let html = '';
  try {
    const res = await fetch(`${root}components/${file}?v=${Date.now()}`);
    if (res.ok) {
      html = await res.text();
    } else {
      console.warn(`Failed to fetch component: ${file}. Using fallback.`);
      html = getFallbackComponent(file);
    }
  } catch (err) {
    console.warn(`Error fetching component: ${file}. Using fallback.`, err);
    html = getFallbackComponent(file);
  }

  const container = document.querySelector(selector);
  if (container && html) {
    container.innerHTML = html;
    if (root !== '/') {
      container.querySelectorAll('[href^="/"], [src^="/"]').forEach(el => {
        if (el.hasAttribute('href')) {
          const attr = el.getAttribute('href');
          if (attr.startsWith('/') && !attr.startsWith('//')) {
            el.setAttribute('href', root + attr.substring(1));
          }
        }
        if (el.hasAttribute('src')) {
          const attr = el.getAttribute('src');
          if (attr.startsWith('/') && !attr.startsWith('//')) {
            el.setAttribute('src', root + attr.substring(1));
          }
        }
      });
    }
  }
}

/**
 * Fallback HTML strings for components in case fetch fails (e.g. running via file:// protocol or local CORS restrictions)
 * @param {string} file - The filename of the component HTML partial
 * @returns {string} - The fallback HTML content
 */
function getFallbackComponent(file) {
  if (file === 'navbar.html' || file === 'navbar.txt') {
    return `
<div class="navbar" id="mainNav">
  <div class="nav-logo">
    <a href="/index.html">
      <img src="/assets/images/light-logo-diagnox.png" alt="DiagnoX Logo" />
    </a>
  </div>
  <div class="nav-links">
    <a href="/pages/solutions.html" id="nav-link-solutions">Solutions</a>
    <a href="/pages/industries.html" id="nav-link-industries">Industries</a>
    <a href="/pages/resources.html" id="nav-link-resources">Resources</a>
    <a href="/pages/company.html" id="nav-link-company">Company</a>
  </div>
  <div class="nav-actions">
    <a href="#contact" class="nav-btn">
      <span>Get Early Access</span>
      <span class="arrow-circle">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(-45deg);">
          <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="#000000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    </a>
    <div class="hamburger" id="hamburger" aria-label="Toggle navigation" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</div>
<div class="mobile-menu" id="mobileMenu" aria-hidden="true">
  <a href="/pages/solutions.html">Solutions</a>
  <a href="/pages/industries.html">Industries</a>
  <a href="/pages/resources.html">Resources</a>
  <a href="/pages/company.html">Company</a>
  <a href="#contact" class="mobile-nav-btn">Get Early Access</a>
</div>
<div class="nav-backdrop" id="navBackdrop" aria-hidden="true"></div>
    `;
  }
  if (file === 'footer.html' || file === 'footer.txt') {
    return `
<footer class="footer">
  <div class="footer-container">
    <div class="footer-main-content">
      <div class="footer-left">
        <a href="/index.html" class="footer-logo-link">
          <img src="/assets/images/light-logo-diagnox.png" alt="DiagnoX Logo" class="footer-brand-logo">
        </a>
        <div class="footer-nav-grid">
          <div class="footer-nav-col">
            <h4>Solutions</h4>
            <ul>
              <li><a href="/pages/solutions.html#a1">Predictive Maintenance Alerts</a></li>
              <li><a href="/pages/solutions.html#b1">Vehicle Health Monitoring</a></li>
              <li><a href="/pages/solutions.html#c1">Driver Behaviour Monitoring</a></li>
              <li><a href="/pages/solutions.html#a2">Fleet Management</a></li>
              <li><a href="/pages/solutions.html#b2">GPS Location Tracking</a></li>
              <li><a href="/pages/solutions.html#c2">Fuel Monitoring</a></li>
              <li><a href="/pages/solutions.html#d2">Geo Fencing</a></li>
              <li><a href="/pages/solutions.html#e2">Trip Management System</a></li>
            </ul>
          </div>
          <div class="footer-nav-col">
            <h4>Industries</h4>
            <ul>
              <li><a href="/pages/industries.html#trucking">Trucking &amp; Logistics</a></li>
              <li><a href="/pages/industries.html#coldchain">Cold Chain</a></li>
              <li><a href="/pages/industries.html#passenger">Passenger Transport</a></li>
              <li><a href="/pages/industries.html#construction">Construction Fleet</a></li>
              <li><a href="/pages/industries.html#rental">Rental Fleet</a></li>
            </ul>
            <div class="extra-links">
              <a href="/pages/resources.html" class="footer-heading-link">Resources</a>
              <a href="/pages/company.html" class="footer-heading-link">Company</a>
            </div>
          </div>
        </div>
        <div class="footer-social-row">
          <a href="https://www.linkedin.com/company/diagnox-technologies/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a href="https://x.com/DiagnoXtech" target="_blank" rel="noopener noreferrer" aria-label="X">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="https://www.instagram.com/diagnox.tech/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
      </div>
      <div class="footer-right" id="contact">
        <div class="footer-form-card">
          <h3>Get Early Access</h3>
          <div class="form-fields">
            <div class="field-group">
              <label for="footer-email">Email address</label>
              <input type="email" id="footer-email" placeholder="fleetmanager@example.com">
            </div>
            <div class="field-group">
              <label for="footer-msg">Your message</label>
              <textarea id="footer-msg" placeholder="Enter your question or message"></textarea>
            </div>
            <button class="submit-btn" type="button">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom-row">
      <p class="footer-copyright">&copy; 2026 DiagnoX. All rights reserved.</p>
      <div class="footer-legal-links">
        <a href="/pages/terms.html">Terms &amp; Conditions</a>
        <a href="/pages/privacy.html">Privacy Notice</a>
      </div>
    </div>
  </div>
</footer>
    `;
  }
  return '';
}

/**
 * Global FAQ accordion toggle function
 * @param {HTMLElement} btn - The clicked button/header element
 */
window.toggleFaq = function(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const answer = item.querySelector('.faq-answer');
  const isOpen = item.classList.contains('open');
  
  // Close all other FAQ items and reset their height
  document.querySelectorAll('.faq-item').forEach(i => {
    if (i !== item) {
      i.classList.remove('open');
      const otherAnswer = i.querySelector('.faq-answer');
      if (otherAnswer) {
        otherAnswer.style.maxHeight = '0px';
      }
    }
  });
  
  if (isOpen) {
    item.classList.remove('open');
    if (answer) {
      answer.style.maxHeight = '0px';
    }
  } else {
    item.classList.add('open');
    if (answer) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }
};

/**
 * Highlights the current active navigation link in the navbar
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  let activeId = '';
  if (currentPath.includes('solutions.html')) {
    activeId = 'nav-link-solutions';
  } else if (currentPath.includes('industries.html')) {
    activeId = 'nav-link-industries';
  } else if (currentPath.includes('resources.html') || currentPath.includes('blog1.html') || currentPath.includes('blog2.html') || currentPath.includes('blog3.html')) {
    activeId = 'nav-link-resources';
  } else if (currentPath.includes('company.html')) {
    activeId = 'nav-link-company';
  }
  
  if (activeId) {
    const el = document.getElementById(activeId);
    if (el) {
      el.style.background = 'rgba(0, 0, 0, 0.06)';
    }
  }
}

/**
 * Initializes the navbar triggers and event listeners
 */
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mainNav = document.getElementById('mainNav');
  const navBackdrop = document.getElementById('navBackdrop');

  /**
   * Opens the mobile menu — shows backdrop, sets aria states
   */
  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    if (navBackdrop) {
      navBackdrop.classList.add('active');
      navBackdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  /**
   * Closes the mobile menu — hides backdrop, restores aria states and scroll
   */
  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    if (navBackdrop) {
      navBackdrop.classList.remove('active');
      navBackdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = ''; // restore scroll
  }

  if (hamburger && mobileMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (hamburger.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when any menu link is clicked and allow navigation
    document.querySelectorAll('.mobile-menu a').forEach(link => {
      // Ensure pointer-events are not blocked by any inherited CSS
      link.style.pointerEvents = 'auto';
      link.style.touchAction = 'manipulation'; // remove 300ms tap delay
      link.style.cursor = 'pointer';
      link.addEventListener('click', (e) => {
        // Only closeMenu; do NOT preventDefault — allow href navigation to proceed
        closeMenu();
      }, { passive: true });
    });

    // Close when backdrop is tapped/clicked
    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => closeMenu());
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.classList.contains('active')) {
        closeMenu();
        hamburger.focus(); // return focus to hamburger
      }
    });

    // Close when clicking outside the navbar (desktop fallback)
    document.addEventListener('click', (e) => {
      if (
        hamburger.classList.contains('active') &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMenu();
      }
    });
  }

  if (mainNav) {
    window.addEventListener('scroll', () => {
      mainNav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  highlightActiveLink();
}

/**
 * Initializes the footer submission and scrolling layout pinning
 */
function initFooter() {
  const formBtn = document.querySelector('.footer .submit-btn');
  if (formBtn) {
    formBtn.addEventListener('click', async () => {
      const emailInput = document.querySelector('#footer-email');
      const msgInput = document.querySelector('#footer-msg');
      const email = emailInput ? emailInput.value.trim() : '';
      const message = msgInput ? msgInput.value.trim() : '';

      if (!email) {
        alert('Please enter your email address.');
        return;
      }

      formBtn.disabled = true;
      formBtn.textContent = 'Sending...';

      const trySend = async () => {
        if (window.addLead) {
          try {
            await window.addLead(email, message);
            if (emailInput) emailInput.value = '';
            if (msgInput) msgInput.value = '';
            formBtn.textContent = 'Sent ✓';
            formBtn.style.background = '#1a6e3a';
            return true;
          } catch (err) {
            console.error('Supabase insert failed', err);
            alert('Failed to send. Please try again later.');
            formBtn.disabled = false;
            formBtn.textContent = 'Contact Us';
            return false;
          }
        }
        return null;
      };

      if (typeof window.addLead !== 'function') {
        const root = window.getProjectRoot();
        if (!document.querySelector(`script[src="${root}js/supabase-init.js"]`)) {
          const s = document.createElement('script');
          s.type = 'module';
          s.src = `${root}js/supabase-init.js`;
          document.head.appendChild(s);
        }

        const start = Date.now();
        while (typeof window.addLead !== 'function' && Date.now() - start < 5000) {
          await new Promise(r => setTimeout(r, 200));
        }
      }

      const result = await trySend();
      if (result === null) {
        formBtn.textContent = 'Sent ✓';
        formBtn.style.background = '#1a6e3a';
      }
    });
  }

}

// Kick off component loading and core site integrations
document.addEventListener('DOMContentLoaded', async () => {
  // Load repeating components
  await loadComponent('#navbar', 'navbar.txt');
  initNavbar();

  await loadComponent('#footer', 'footer.txt');
  initFooter();

  // Scroll animations Intersection Observer (Animate entrance)
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-active');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const animElements = document.querySelectorAll('.feature-card, .step, .section-title, .industries-content');
  animElements.forEach(el => {
    el.classList.add('animate-ready');
    animObserver.observe(el);
  });

  // Reveal scroll observer (Fades in)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Smooth scroll logic for hashes using event delegation
  document.addEventListener('click', function (e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        if (href === '#') {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        } else {
          try {
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({
                behavior: 'smooth'
              });
            }
          } catch (err) {
            console.warn(`Invalid scroll target selector: ${href}`, err);
          }
        }
      }
    }
  });
});
