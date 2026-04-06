document.addEventListener('DOMContentLoaded', () => {
  const output = document.getElementById('output');

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    try {
      const url = new URL(tabs[0].url);
      analyze(url.hostname, url.protocol);
    } catch {
      output.innerHTML = "Cannot scan this page";
    }
  });

  function analyze(domain, protocol) {
    let score = 0;
    let reasons = [];

    if (protocol !== 'https:') {
      score += 40;
      reasons.push('No HTTPS');
    }

    const suspicious = ['login','verify','secure','account','bank','update'];
    suspicious.forEach(w => {
      if (domain.includes(w)) {
        score += 20;
        reasons.push('Suspicious keyword: ' + w);
      }
    });

    if (domain.length > 25) {
      score += 15;
      reasons.push('Long domain');
    }

    if ((domain.match(/-/g)||[]).length > 2) {
      score += 15;
      reasons.push('Too many hyphens');
    }

    // AI-like heuristic: entropy check
    const entropy = domain.split('').reduce((a,c)=>a+c.charCodeAt(0),0)/domain.length;
    if (entropy > 100) {
      score += 20;
      reasons.push('Random-looking domain');
    }

    fetch(`https://dns.google/resolve?name=${domain}&type=A`)
      .then(r=>r.json())
      .then(d=>{
        const ip = d.Answer ? d.Answer[0].data : 'Unknown';
        render(domain, score, reasons, ip);
      })
      .catch(()=>render(domain, score, reasons, 'Error'));
  }

  function render(domain, score, reasons, ip) {
    let status = 'SAFE';
    let cls = 'safe';

    if (score > 60) { status='DANGER'; cls='danger'; }
    else if (score > 30) { status='SUSPICIOUS'; cls='warn'; }

    output.innerHTML = `
      <b>Domain:</b> ${domain}<br>
      <b>IP:</b> ${ip}<br>
      <b>Score:</b> ${score}<br>
      <b class="${cls}">${status}</b>
      <hr>
      ${reasons.join('<br>') || 'No issues'}
    `;
  }
});


     
