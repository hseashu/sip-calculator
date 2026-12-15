window.shareResults = async function (tab) {
  let message = 'SIP Calculator by Tech_Ashu\n\n';

  if (tab === 1) {
    message += `Monthly SIP: ${document.getElementById('sipValue').textContent}\n`;
    message += `Period: ${document.getElementById('tenureValue').textContent}\n`;
    message += `Return: ${document.getElementById('returnValue').textContent}\n\n`;
    message += `Total Invested: ${document.getElementById('totalInvested').textContent}\n`;
    message += `Maturity Value: ${document.getElementById('maturityValue').textContent}\n`;
    message += `Wealth Gained: ${document.getElementById('wealthGained').textContent}\n`;
  } else if (tab === 2) {
    message += `Target: ${document.getElementById('targetValue').textContent}\n`;
    message += `Period: ${document.getElementById('targetTenureValue').textContent}\n`;
    message += `Return: ${document.getElementById('targetReturnValue').textContent}\n\n`;
    message += `Required SIP: ${document.getElementById('requiredSIP').textContent}\n`;
    message += `Total Invested: ${document.getElementById('targetInvested').textContent}\n`;
    message += `Gain: ${document.getElementById('targetGain').textContent}\n`;
  } else if (tab === 3) {
    message += `Initial SIP: ${document.getElementById('initialSIPValue').textContent}\n`;
    message += `Step-up: ${document.getElementById('stepUpValue').textContent}\n`;
    message += `Return: ${document.getElementById('stepReturnValue').textContent}\n`;
    message += `Target: ${document.getElementById('stepTargetValue').textContent}\n\n`;
    message += `Tenure: ${document.getElementById('stepTenure').textContent}\n`;
    message += `Total Invested: ${document.getElementById('stepInvested').textContent}\n`;
    message += `Final Corpus: ${document.getElementById('stepCorpus').textContent}\n`;
  } else if (tab === 4) {
    message += `Lumpsum: ${document.getElementById('lumpValue').textContent}\n`;
    message += `Period: ${document.getElementById('lumpTenureValue').textContent}\n`;
    message += `Return: ${document.getElementById('lumpReturnValue').textContent}\n\n`;
    message += `Invested: ${document.getElementById('lumpInvested').textContent}\n`;
    message += `Maturity: ${document.getElementById('lumpMaturity').textContent}\n`;
    message += `Gain: ${document.getElementById('lumpGain').textContent}\n`;
  }

  message += '\nhttps://siptechashu.blogspot.com/';

  // Prefer native share on mobile
  if (navigator.share) {
    try {
      await navigator.share({ title: 'SIP Calculator', text: message });
      return;
    } catch (err) {
      // user cancelled — fall through to copy
    }
  }

  try {
    await navigator.clipboard.writeText(message);
    showToast('Result copied to clipboard!');
  } catch {
    showToast("Couldn't copy. Please copy manually.");
  }
};