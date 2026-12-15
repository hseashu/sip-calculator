/* ============================================================
   Premium PDF & Image Export
   - Beautiful branded export card
   - Uses html2canvas + jsPDF
   ============================================================ */

window.__buildExportCard = function (tab) {
  const titles = {
    1: 'SIP Returns',
    2: 'Target Planner',
    3: 'Step-up SIP',
    4: 'Lumpsum'
  };
  const title = titles[tab] || 'SIP Calculation';
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  // Read result values from DOM
  let rows = [];
  if (tab === 1) {
    rows = [
      ['Monthly SIP', document.getElementById('sipValue').textContent],
      ['Investment Period', document.getElementById('tenureValue').textContent],
      ['Expected Return', document.getElementById('returnValue').textContent],
      ['Total Invested', document.getElementById('totalInvested').textContent],
      ['Maturity Value', document.getElementById('maturityValue').textContent],
      ['Wealth Gained', document.getElementById('wealthGained').textContent],
      ['Real (Inflation-Adj.)', document.getElementById('realValue').textContent]
    ];
  } else if (tab === 2) {
    rows = [
      ['Target Corpus', document.getElementById('targetValue').textContent],
      ['Investment Period', document.getElementById('targetTenureValue').textContent],
      ['Expected Return', document.getElementById('targetReturnValue').textContent],
      ['Required Monthly SIP', document.getElementById('requiredSIP').textContent],
      ['Total Invested', document.getElementById('targetInvested').textContent],
      ['Wealth Gained', document.getElementById('targetGain').textContent]
    ];
  } else if (tab === 3) {
    rows = [
      ['Initial SIP', document.getElementById('initialSIPValue').textContent],
      ['Annual Step-up', document.getElementById('stepUpValue').textContent],
      ['Expected Return', document.getElementById('stepReturnValue').textContent],
      ['Target Corpus', document.getElementById('stepTargetValue').textContent],
      ['Required Tenure', document.getElementById('stepTenure').textContent],
      ['Total Invested', document.getElementById('stepInvested').textContent],
      ['Final Corpus', document.getElementById('stepCorpus').textContent]
    ];
  } else if (tab === 4) {
    rows = [
      ['Lumpsum Amount', document.getElementById('lumpValue').textContent],
      ['Investment Period', document.getElementById('lumpTenureValue').textContent],
      ['Expected Return', document.getElementById('lumpReturnValue').textContent],
      ['Total Invested', document.getElementById('lumpInvested').textContent],
      ['Maturity Value', document.getElementById('lumpMaturity').textContent],
      ['Wealth Gained', document.getElementById('lumpGain').textContent]
    ];
  }

  const bg = isDark
    ? 'linear-gradient(135deg, #0b1020 0%, #1a0f2e 50%, #0a1a2e 100%)'
    : 'linear-gradient(135deg, #eef2ff 0%, #fce7f3 50%, #e0f2fe 100%)';
  const cardBg = isDark ? 'rgba(22,27,51,0.92)' : 'rgba(255,255,255,0.95)';
  const textColor = isDark ? '#f1f5f9' : '#0f172a';
  const softColor = isDark ? '#cbd5e1' : '#475569';
  const borderColor = isDark ? 'rgba(124,58,237,0.35)' : 'rgba(124,58,237,0.15)';

  const rowsHtml = rows.map(([k, v]) => `
    <div style="display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px dashed ${borderColor};font-size:14px;">
      <span style="color:${softColor};font-weight:500;">${k}</span>
      <span style="font-weight:800;background:linear-gradient(90deg,#7c3aed,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">${v}</span>
    </div>
  `).join('');

  const date = new Date().toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  const html = `
    <div id="exportCard" style="
      width:720px;
      padding:36px;
      background:${bg};
      font-family:'Inter',system-ui,-apple-system,sans-serif;
      color:${textColor};
      box-sizing:border-box;
    ">
      <div style="
        background:${cardBg};
        border-radius:22px;
        padding:32px;
        border:1px solid ${borderColor};
        box-shadow:0 20px 60px rgba(124,58,237,0.25);
      ">
        <div style="text-align:center;margin-bottom:26px;">
          <div style="
            font-size:30px;font-weight:900;
            background:linear-gradient(135deg,#7c3aed,#a855f7,#ec4899);
            -webkit-background-clip:text;-webkit-text-fill-color:transparent;
            background-clip:text;letter-spacing:-0.02em;margin-bottom:6px;
          ">${title}</div>
          <div style="font-size:13px;color:${softColor};font-weight:600;">
            SIP Calculator · By Tech_Ashu
          </div>
        </div>

        <div style="
          background:linear-gradient(135deg,rgba(124,58,237,0.08),rgba(236,72,153,0.06));
          border:1px solid ${borderColor};
          border-radius:16px;
          padding:20px 22px;
          margin-bottom:22px;
          position:relative;
          overflow:hidden;
        ">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#7c3aed,#a855f7,#ec4899);"></div>
          ${rowsHtml}
        </div>

        <div style="text-align:center;font-size:11px;color:${softColor};margin-top:20px;">
          Generated on ${date}
        </div>
        <div style="text-align:center;font-size:11px;color:${softColor};margin-top:6px;">
          siptechashu.blogspot.com
        </div>
      </div>
      <div style="text-align:center;font-size:10px;color:${softColor};margin-top:14px;font-style:italic;">
        *Returns shown are estimates, not guaranteed. Investments are subject to market risks.
      </div>
    </div>
  `;

  // Render offscreen
  const wrap = document.createElement('div');
  wrap.style.position = 'fixed';
  wrap.style.left = '-99999px';
  wrap.style.top = '0';
  wrap.innerHTML = html;
  document.body.appendChild(wrap);
  return wrap.firstElementChild;
};

/* ---------- IMAGE EXPORT ---------- */
window.exportAsImage = async function (tab) {
  if (typeof html2canvas === 'undefined') {
    showToast('Image library loading... try again');
    return;
  }
  try {
    showToast('Generating image...');
    const card = window.__buildExportCard(tab);
    const canvas = await html2canvas(card, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      logging: false
    });
    card.parentElement.remove();

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const titles = { 1: 'SIP-Returns', 2: 'Target-Planner', 3: 'Stepup-SIP', 4: 'Lumpsum' };
      a.href = url;
      a.download = `SIP-${titles[tab] || 'Calculation'}-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Image downloaded! ✅');
    }, 'image/png');
  } catch (err) {
    console.error(err);
    showToast('Export failed. Please try again.');
  }
};

/* ---------- PDF EXPORT ---------- */
window.exportAsPDF = async function (tab) {
  if (typeof html2canvas === 'undefined' || !window.jspdf) {
    showToast('PDF library loading... try again');
    return;
  }
  try {
    showToast('Generating PDF...');
    const card = window.__buildExportCard(tab);
    const canvas = await html2canvas(card, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      logging: false
    });
    card.parentElement.remove();

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgRatio = canvas.height / canvas.width;

    // Fit image to A4 with margin
    const margin = 40;
    const maxW = pageWidth - margin * 2;
    const maxH = pageHeight - margin * 2;
    let imgW = maxW;
    let imgH = imgW * imgRatio;
    if (imgH > maxH) {
      imgH = maxH;
      imgW = imgH / imgRatio;
    }
    const x = (pageWidth - imgW) / 2;
    const y = (pageHeight - imgH) / 2;

    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', x, y, imgW, imgH);

    const titles = { 1: 'SIP-Returns', 2: 'Target-Planner', 3: 'Stepup-SIP', 4: 'Lumpsum' };
    pdf.save(`SIP-${titles[tab] || 'Calculation'}-${Date.now()}.pdf`);
    showToast('PDF downloaded! ✅');
  } catch (err) {
    console.error(err);
    showToast('Export failed. Please try again.');
  }
};