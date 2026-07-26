(function(){
  const grid = document.getElementById('gallery-grid');
  if(!grid) return;

  // Merge seed data with anything saved locally via admin.html
  function loadItems(){
    const seed = window.PORTFOLIO_DATA || [];
    let local = [];
    try{ local = JSON.parse(localStorage.getItem('zh_portfolio_items') || '[]'); }catch(e){}
    return [...local, ...seed];
  }

  let items = loadItems();
  let activeFilter = 'All';

  function categories(){
    const set = new Set(items.map(i=>i.category || 'General'));
    return ['All', ...Array.from(set)];
  }

  function renderFilters(){
    const row = document.getElementById('filter-row');
    if(!row) return;
    row.innerHTML = categories().map(cat=>`
      <button class="filter-btn ${cat===activeFilter?'active':''}" data-cat="${cat}">${cat}</button>
    `).join('');
    row.querySelectorAll('.filter-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        activeFilter = btn.getAttribute('data-cat');
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid(){
    const list = items.filter(i => activeFilter === 'All' || i.category === activeFilter);
    grid.innerHTML = '';
    if(list.length === 0){
      grid.innerHTML = `<p style="color:var(--text-dim);">No projects in this category yet.</p>`;
      return;
    }
    list.forEach((item, idx)=>{
      const card = document.createElement('div');
      card.className = 'thumb-card';
      card.innerHTML = `
        ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)}">` : `<canvas></canvas>`}
        <div class="thumb-overlay">
          <div class="info">
            <div class="cat">${escapeHtml(item.category || 'General')}</div>
            <h4>${escapeHtml(item.title || 'Untitled')}</h4>
          </div>
        </div>
      `;
      if(!item.image){
        const canvas = card.querySelector('canvas');
        window.drawPlaceholderThumb(canvas, item.title, item.category, item.accent);
      }
      card.addEventListener('click', ()=> openLightbox(item));
      grid.appendChild(card);
    });
  }

  function escapeHtml(str){
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }

  // ---- Lightbox ----
  function openLightbox(item){
    const lb = document.getElementById('lightbox');
    const inner = document.getElementById('lightbox-inner');
    inner.innerHTML = item.image
      ? `<img src="${item.image}" alt="${escapeHtml(item.title)}">`
      : `<canvas></canvas>`;
    if(!item.image){
      window.drawPlaceholderThumb(inner.querySelector('canvas'), item.title, item.category, item.accent);
    }
    lb.classList.add('open');
  }
  const closeBtn = document.getElementById('lightbox-close');
  const lb = document.getElementById('lightbox');
  if(closeBtn) closeBtn.addEventListener('click', ()=> lb.classList.remove('open'));
  if(lb) lb.addEventListener('click', (e)=>{ if(e.target === lb) lb.classList.remove('open'); });

  renderFilters();
  renderGrid();
})();
