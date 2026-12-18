// Page-specific JS: /js/pages/industries.js

function switchTab(id, btn) {
  document.querySelectorAll('.industry-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const section = document.getElementById('tab-' + id);
  if (section) {
    section.classList.add('active');
  }
  btn.classList.add('active');

  // Sync title text with animation replay
  const mobileTitle = document.getElementById('mobile-active-tab-title');
  if (mobileTitle) {
    // Force CSS animation to replay on every title change
    mobileTitle.style.animation = 'none';
    mobileTitle.textContent = btn.textContent;
    // Trigger reflow so the browser registers the animation reset
    void mobileTitle.offsetWidth;
    mobileTitle.style.animation = '';
  }
}

function cycleMobileTab(direction) {
  const desktopButtons = Array.from(document.querySelectorAll('.tabs-wrapper .tab-btn'));
  let activeIndex = desktopButtons.findIndex(btn => btn.classList.contains('active'));
  if (activeIndex === -1) activeIndex = 0;

  let newIndex = activeIndex + direction;
  if (newIndex < 0) {
    newIndex = desktopButtons.length - 1;
  } else if (newIndex >= desktopButtons.length) {
    newIndex = 0;
  }

  const targetBtn = desktopButtons[newIndex];
  if (targetBtn) {
    targetBtn.click();
  }
}

function handleHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const id = hash.substring(1);
  if (['trucking', 'coldchain', 'passenger', 'construction', 'rental'].includes(id)) {
    const btn = document.querySelector(`button[onclick*="'${id}'"]`);
    if (btn) {
      btn.click();
      const section = document.getElementById('tab-' + id);
      if (section) {
        setTimeout(() => {
          const offset = 120;
          const elementPosition = section.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  }
}

// Expose switchTab globally for HTML onclick triggers
window.switchTab = switchTab;
window.cycleMobileTab = cycleMobileTab;

window.addEventListener('hashchange', handleHash);
window.addEventListener('DOMContentLoaded', handleHash);
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  handleHash();
}
