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
          backgroundColor: ['#a5b4fc', '#6366f1'],
          borderColor: isDark ? '#1e293b' : '#fff',
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: isDark ? '#cbd5e1' : '#475569',
              padding: 14,
              font: { weight: '600' }
            }
          },
          tooltip: {
            callbacks: {
              label: (c) => `${c.label}: ${window.formatCompact(c.raw)}`
            }
          }
        }
      }
    });
  };

  // Called from theme.js when theme flips
  window.refreshChart = function () {
    const active = document.querySelector('.tab-btn.active');
    if (active && active.dataset.tab === '1') {
      window.calculateSIP && window.calculateSIP();
    }
  };
})();