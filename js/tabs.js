document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

      document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
      document.getElementById(`tab${btn.dataset.tab}`).style.display = 'block';
      window.updateCalculations();
    });
  });
});

window.syncInputSlider = function (inputId, sliderId, displayId, formatter = v => v, suffix = '') {
  const input = document.getElementById(inputId);
  const slider = document.getElementById(sliderId);
  const display = document.getElementById(displayId);
  if (!input || !slider) return;

  const update = () => {
    let val = parseFloat(input.value);
    if (isNaN(val)) val = parseFloat(slider.value);
    if (val < parseFloat(slider.min)) val = parseFloat(slider.min);
    if (val > parseFloat(slider.max)) val = parseFloat(slider.max);
    input.value = val;
    slider.value = val;
    display.textContent = formatter(val) + suffix;
  };

  input.addEventListener('input', update);
  slider.addEventListener('input', () => { input.value = slider.value; update(); });
  update();
};