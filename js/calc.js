/* ========== TAB 1: SIP ========== */
window.calculateSIP = function () {
  const P = parseFloat(document.getElementById('sipAmount').value) || 0;
  const years = parseFloat(document.getElementById('tenureYears').value) || 0;
  const n = years * 12;
  const r = (parseFloat(document.getElementById('returnRate').value) || 0) / 100 / 12;

  if (P <= 0 || n <= 0 || r <= 0) {
    ['totalInvested', 'maturityValue', 'wealthGained', 'realValue']
      .forEach(id => document.getElementById(id).textContent = '—');
    return;
  }

  const fv = P * (1 + r) * (Math.pow(1 + r, n) - 1) / r;
  const invested = P * n;
  const gain = fv - invested;
  const realFV = fv / Math.pow(1 + window.SIP.INFLATION, years);

  document.getElementById('totalInvested').textContent = formatINR(invested);
  document.getElementById('maturityValue').textContent = formatINR(fv);
  document.getElementById('wealthGained').textContent = formatINR(gain);
  document.getElementById('realValue').textContent = formatINR(realFV);

  // Yearly breakdown
  const tbody = document.querySelector('#yearTable1 tbody');
  if (tbody) {
    tbody.innerHTML = '';
    let runningFV = 0, runningInv = 0;
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        runningFV = runningFV * (1 + r) + P;
        runningInv += P;
      }
      const tr = document.createElement('tr');
      tr.innerHTML =
        `<td>Yr ${y}</td><td>${formatCompact(runningInv)}</td>` +
        `<td>${formatCompact(runningFV)}</td><td>${formatCompact(runningFV - runningInv)}</td>`;
      tbody.appendChild(tr);
    }
  }

  window.renderPieChart(invested, gain);
};

/* ========== TAB 2: Target Planner ========== */
window.calculateRequiredSIP = function () {
  const FV = parseFloat(document.getElementById('targetAmount').value) || 0;
  const n = (parseFloat(document.getElementById('targetTenure').value) || 0) * 12;
  const r = (parseFloat(document.getElementById('targetReturn').value) || 0) / 100 / 12;

  if (FV <= 0 || n <= 0 || r <= 0) {
    ['requiredSIP', 'targetInvested', 'targetGain']
      .forEach(id => document.getElementById(id).textContent = '—');
    return;
  }

  const denom = (1 + r) * (Math.pow(1 + r, n) - 1) / r;
  const P = FV / denom;
  const invested = P * n;
  const gain = FV - invested;

  document.getElementById('requiredSIP').textContent = formatINR(P);
  document.getElementById('targetInvested').textContent = formatINR(invested);
  document.getElementById('targetGain').textContent = formatINR(gain);
};

/* ========== TAB 3: Step-up SIP ========== */
window.calculateStepUpSIP = function () {
  let P = parseFloat(document.getElementById('initialSIP').value) || 1000;
  const step = parseFloat(document.getElementById('stepUpPercent').value) || 0;
  const rate = (parseFloat(document.getElementById('stepReturn').value) || 12) / 100;
  const target = parseFloat(document.getElementById('stepTarget').value) || 1000000;

  if (P <= 0 || rate <= 0 || target <= 0) {
    ['stepTenure', 'stepInvested', 'stepCorpus']
      .forEach(id => document.getElementById(id).textContent = '—');
    return;
  }

  const mRate = rate / 12;
  let total = 0, fv = 0, months = 0, current = P;

  while (fv < target && months < 600) {
    for (let i = 0; i < 12; i++) {
      fv = fv * (1 + mRate) + current;
      total += current;
      months++;
      if (fv >= target) break;
    }
    current *= (1 + step / 100);
  }

  const years = Math.floor(months / 12);
  const extra = months % 12;
  const tenure = extra === 0
    ? `${years} Years`
    : `${years} Years ${extra} Month${extra > 1 ? 's' : ''}`;

  document.getElementById('stepTenure').textContent = `≈ ${tenure}`;
  document.getElementById('stepInvested').textContent = formatINR(total);
  document.getElementById('stepCorpus').textContent = formatINR(fv);
};

/* ========== TAB 4: Lumpsum ========== */
window.calculateLumpsum = function () {
  const P = parseFloat(document.getElementById('lumpAmount').value) || 0;
  const years = parseFloat(document.getElementById('lumpTenure').value) || 0;
  const r = (parseFloat(document.getElementById('lumpReturn').value) || 0) / 100;

  if (P <= 0 || years <= 0 || r <= 0) {
    ['lumpInvested', 'lumpMaturity', 'lumpGain']
      .forEach(id => document.getElementById(id).textContent = '—');
    return;
  }

  const fv = P * Math.pow(1 + r, years);
  const gain = fv - P;

  document.getElementById('lumpInvested').textContent = formatINR(P);
  document.getElementById('lumpMaturity').textContent = formatINR(fv);
  document.getElementById('lumpGain').textContent = formatINR(gain);
};