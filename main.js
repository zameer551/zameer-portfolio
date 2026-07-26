(function(){
  const cfg = window.SITE_CONFIG || {};

  document.querySelectorAll('[data-cfg]').forEach(el=>{
    const key = el.getAttribute('data-cfg');
    if(cfg[key] !== undefined) el.textContent = cfg[key];
  });

  function buildWaLink(message){
    const msg = encodeURIComponent(message || cfg.whatsappDefaultMessage || 'Hello!');
    return `https://wa.me/${cfg.whatsappNumber}?text=${msg}`;
  }
  window.buildWaLink = buildWaLink;

  document.querySelectorAll('[data-wa-link]').forEach(el=>{
    el.setAttribute('href', buildWaLink());
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('[data-upwork-link]').forEach(el=>{
    el.setAttribute('href', cfg.upworkUrl || '#');
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  const waFloat = document.getElementById('wa-float');
  if(waFloat){
    waFloat.setAttribute('href', buildWaLink());
    waFloat.setAttribute('target', '_blank');
    waFloat.setAttribute('rel', 'noopener');
    waFloat.setAttribute('aria-label', 'Chat with ' + (cfg.name || 'us') + ' on WhatsApp');
  }

  const yearEl = document.getElementById('footer-year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Stat strip (happy clients / response time / fast delivery) ----
  const statStrip = document.getElementById('stat-strip-row');
  if(statStrip && Array.isArray(cfg.stats)){
    statStrip.innerHTML = cfg.stats.map(s=>`
      <div class="stat">
        <span class="num">${s.num}</span>
        <span class="label">${s.label}</span>
      </div>
    `).join('');
  }
})();
