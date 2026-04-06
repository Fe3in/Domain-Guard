
// ===================== content.js =====================
(function(){
  const domain = location.hostname;

  const suspicious = ['login','verify','secure','account','bank'];
  let risk = suspicious.some(w=>domain.includes(w));

  if (location.protocol !== 'https:') risk = true;

  if (risk) {
    const banner = document.createElement('div');
    banner.innerText = '⚠️ Warning: This site may be unsafe';
    banner.style = `
      position:fixed;top:0;left:0;width:100%;
      background:red;color:white;text-align:center;
      padding:10px;z-index:999999;font-weight:bold;`;
    document.body.prepend(banner);
  }
})();

