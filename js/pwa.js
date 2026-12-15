/* PWA — only Service Worker registration.
   Install prompt browser ke native UI se aayega. */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .then((reg) => console.log('SW registered:', reg.scope))
      .catch((err) => console.warn('SW failed:', err));
  });
}

window.addEventListener('appinstalled', () => {
  if (window.showToast) showToast('SIP Calculator installed! 🎉');
});