(function(){
  const cfg = window.SITE_CONFIG || {};
  const gate = document.getElementById('admin-gate');
  const panel = document.getElementById('admin-panel');
  const loginForm = document.getElementById('admin-login-form');
  const loginMsg = document.getElementById('login-msg');

  // ---- Simple client-side gate (see note in config.js) ----
  if(sessionStorage.getItem('zh_admin_ok') === '1'){
    showPanel();
  }

  if(loginForm){
    loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const val = document.getElementById('admin-pass').value;
      if(val === cfg.adminPassword){
        sessionStorage.setItem('zh_admin_ok', '1');
        showPanel();
      } else {
        loginMsg.textContent = 'Incorrect password.';
        loginMsg.className = 'form-msg err';
      }
    });
  }

  function showPanel(){
    if(gate) gate.style.display = 'none';
    if(panel) panel.style.display = 'block';
    renderItems();
  }

  // ---- Add item form ----
  const form = document.getElementById('add-item-form');
  const fileInput = document.getElementById('item-image');
  const preview = document.getElementById('admin-preview');
  let imageDataUrl = null;

  if(fileInput){
    fileInput.addEventListener('change', ()=>{
      const file = fileInput.files[0];
      if(!file) return;
      if(!file.type.startsWith('image/')){
        setMsg('Please choose an image file.', 'err');
        fileInput.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = (e)=>{
        imageDataUrl = e.target.result;
        preview.src = imageDataUrl;
        preview.style.display = 'block';
      };
      reader.readAsDataURL(file);
    });
  }

  function loadLocal(){
    try{ return JSON.parse(localStorage.getItem('zh_portfolio_items') || '[]'); }catch(e){ return []; }
  }
  function saveLocal(list){
    localStorage.setItem('zh_portfolio_items', JSON.stringify(list));
  }

  function setMsg(text, type){
    const box = document.getElementById('add-item-msg');
    box.textContent = text;
    box.className = 'form-msg ' + type;
  }

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const title = document.getElementById('item-title').value.trim();
      const category = document.getElementById('item-category').value.trim() || 'General';
      const client = document.getElementById('item-client').value.trim();

      if(!title){
        setMsg('Please give the project a title.', 'err');
        return;
      }

      const list = loadLocal();
      list.unshift({
        title, category, client,
        image: imageDataUrl,
        accent: list.length % 2 === 0 ? 'magenta' : 'cyan'
      });
      saveLocal(list);

      setMsg('Project added. It now shows on your live portfolio on this browser.', 'ok');
      form.reset();
      imageDataUrl = null;
      preview.style.display = 'none';
      renderItems();
    });
  }

  function renderItems(){
    const holder = document.getElementById('admin-item-list');
    if(!holder) return;
    const list = loadLocal();
    if(list.length === 0){
      holder.innerHTML = '<p style="color:var(--text-dim); font-size:0.88rem;">No projects added yet — use the form above.</p>';
      return;
    }
    holder.innerHTML = list.map((item, i)=>`
      <div class="admin-item-row">
        <div class="meta">
          <div class="cat">${escapeHtml(item.category)}</div>
          <div>${escapeHtml(item.title)}${item.client ? ' — ' + escapeHtml(item.client) : ''}</div>
        </div>
        <button data-idx="${i}" class="del-btn">Remove</button>
      </div>
    `).join('');
    holder.querySelectorAll('.del-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const list = loadLocal();
        list.splice(idx, 1);
        saveLocal(list);
        renderItems();
      });
    });
  }

  function escapeHtml(str){
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }

  // ---- Export to portfolio-data.js (for permanent publishing) ----
  const exportBtn = document.getElementById('export-btn');
  if(exportBtn){
    exportBtn.addEventListener('click', ()=>{
      const local = loadLocal();
      const seed = window.PORTFOLIO_DATA || [];
      const all = [...local, ...seed];
      const fileContents =
`/* Auto-exported from admin.html on ${new Date().toLocaleString()}.
   Replace your existing data/portfolio-data.js with this file,
   then re-upload your site so every visitor sees these projects. */
window.PORTFOLIO_DATA = ${JSON.stringify(all, null, 2)};
`;
      const blob = new Blob([fileContents], {type:'text/javascript'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'portfolio-data.js';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ---- Logout ----
  const logoutBtn = document.getElementById('admin-logout');
  if(logoutBtn){
    logoutBtn.addEventListener('click', ()=>{
      sessionStorage.removeItem('zh_admin_ok');
      location.reload();
    });
  }
})();
