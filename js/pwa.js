/* ============================================================
   PWA — Service Worker + Install Prompt
   Fix: proper manifest + PNG icons + beforeinstallprompt
   ============================================================ */

let deferredPrompt = null;

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .then((reg) => console.log('SW registered:', reg.scope))
      .catch((err) => console.warn('SW failed:', err));
  });
}

// Capture install prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById('installBtn');
  if (btn) btn.hidden = false;
});

// Install button click
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('installBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    if (!deferredPrompt) {
      showToast('Install not available — open in Chrome/Edge');
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('App installed! 🎉');
    }
    deferredPrompt = null;
    btn.hidden = true;
  });
});

// When installed, hide button
window.addEventListener('appinstalled', () => {
  const btn = document.getElementById('installBtn');
  if (btn) btn.hidden = true;
  showToast('SIP Calculator installed! 🎉');
});