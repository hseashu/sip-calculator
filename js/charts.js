(function () {
  let pieChart = null;

  window.renderPieChart = function (invested, gain) {
    const canvas = document.getElementById('pieChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const ctx = canvas.getContext('2d');

    if (pieChart) pieChart.destroy();
    pieChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Invested', 'Returns'],
        datasets: [{
          data: [invested, gain],
          backgroundColor: ['#a78bfa', '#7c3aed'],
          borderColor: isDark ? '#1e293b' : '#fff',
          borderWidth: 3,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        animation: { animateRotate: true, animateScale: true, duration: 800 },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: isDark ? '#cbd5e1' : '#475569',
              padding: 16,
              font: { weight: '700', size: 12 },
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            padding: 12,
            cornerRadius: 8,
            titleFont: { weight: '700' },
            bodyFont: { weight: '600' },
            callbacks: {
              label: (c) => `${c.label}: ${window.formatCompact(c.raw)}`
            }
          }
        }
      }
    });
  };

  window.refreshChart = function () {
    const active = document.querySelector('.tab-btn.active');
    if (active && active.dataset.tab === '1') {
      window.calculateSIP && window.calculateSIP();
    }
  };
})();