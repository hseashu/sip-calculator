/* Shared constants + helpers */
window.SIP = window.SIP || {};
window.SIP.INFLATION = 0.06;

window.formatINR = function (amount) {
  if (amount == null || isNaN(amount)) return '—';
  return '₹' + Math.round(amount).toLocaleString('en-IN');
};

window.formatCompact = function (amount) {
  if (amount == null || isNaN(amount)) return '—';
  if (amount >= 1e7) return '₹' + (amount / 1e7).toFixed(2) + ' Cr';
  if (amount >= 1e5) return '₹' + (amount / 1e5).toFixed(2) + ' L';
  return '₹' + Math.round(amount).toLocaleString('en-IN');
};

let _toastTimer;
window.showToast = function (msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
};