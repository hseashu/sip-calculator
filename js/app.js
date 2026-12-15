/* Main init + orchestration */

window.updateCalculations = function () {
  const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  if (!activeTab) return;

  if (activeTab === '1') window.calculateSIP();
  else if (activeTab === '2') window.calculateRequiredSIP();
  else if (activeTab === '3') window.calculateStepUpSIP();
  else if (activeTab === '4') window.calculateLumpsum();
};

window.resetForm = function (tab) {
  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };

  if (tab === 'tab1') {
    set('sipAmount', 10000); set('sipSlider', 10000);
    set('tenureYears', 10); set('tenureSlider', 10);
    set('returnRate', 12); set('returnSlider', 12);
  } else if (tab === 'tab2') {
    set('targetAmount', 5000000); set('targetSlider', 5000000);
    set('targetTenure', 15); set('targetTenureSlider', 15);
    set('targetReturn', 12); set('targetReturnSlider', 12);
  } else if (tab === 'tab3') {
    set('initialSIP', 10000); set('initialSIPSlider', 10000);
    set('stepUpPercent', 10); set('stepUpSlider', 10);
    set('stepReturn', 12); set('stepReturnSlider', 12);
    set('stepTarget', 10000000); set('stepTargetSlider', 10000000);
  } else if (tab === 'tab4') {
    set('lumpAmount', 100000); set('lumpSlider', 100000);
    set('lumpTenure', 10); set('lumpTenureSlider', 10);
    set('lumpReturn', 12); set('lumpReturnSlider', 12);
  }
  window.updateCalculations();
};

window.addEventListener('load', () => {
  // Tab 1
  syncInputSlider('sipAmount', 'sipSlider', 'sipValue', v => `₹${v.toLocaleString('en-IN')}`);
  syncInputSlider('tenureYears', 'tenureSlider', 'tenureValue', v => `${v} Years`);
  syncInputSlider('returnRate', 'returnSlider', 'returnValue', v => `${v}%`);
  // Tab 2
  syncInputSlider('targetAmount', 'targetSlider', 'targetValue', v => `₹${(v / 1e7).toFixed(1)} Cr`);
  syncInputSlider('targetTenure', 'targetTenureSlider', 'targetTenureValue', v => `${v} Years`);
  syncInputSlider('targetReturn', 'targetReturnSlider', 'targetReturnValue', v => `${v}%`);
  // Tab 3
  syncInputSlider('initialSIP', 'initialSIPSlider', 'initialSIPValue', v => `₹${v.toLocaleString('en-IN')}`);
  syncInputSlider('stepUpPercent', 'stepUpSlider', 'stepUpValue', v => `${v}%`);
  syncInputSlider('stepReturn', 'stepReturnSlider', 'stepReturnValue', v => `${v}%`);
  syncInputSlider('stepTarget', 'stepTargetSlider', 'stepTargetValue', v => `₹${(v / 1e7).toFixed(1)} Cr`);
  // Tab 4
  syncInputSlider('lumpAmount', 'lumpSlider', 'lumpValue', v => `₹${v.toLocaleString('en-IN')}`);
  syncInputSlider('lumpTenure', 'lumpTenureSlider', 'lumpTenureValue', v => `${v} Years`);
  syncInputSlider('lumpReturn', 'lumpReturnSlider', 'lumpReturnValue', v => `${v}%`);

  document.querySelectorAll('input[type="number"], input[type="range"]').forEach(el => {
    el.addEventListener('input', window.updateCalculations);
  });

  window.updateCalculations();

  // Register service worker (PWA) — optional
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});