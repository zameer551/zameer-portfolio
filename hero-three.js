(function(){
  const holder = document.getElementById('hero-stage');
  if(!holder || typeof THREE === 'undefined') return;

  const width = holder.clientWidth;
  const height = holder.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width/height, 0.1, 100);
  camera.position.set(0, 0.3, 8);

  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.id = 'hero-canvas';
  holder.appendChild(canvas);

  scene.add(new THREE.AmbientLight(0x334455, 1.6));
  const l1 = new THREE.PointLight(0xff3d7f, 2.4, 20); l1.position.set(4,3,5); scene.add(l1);
  const l2 = new THREE.PointLight(0x00d4ff, 2.4, 20); l2.position.set(-4,-2,5); scene.add(l2);

  // ---- Build canvas textures for each card (mini thumbnails) ----
  const cardData = [
    {title:'GAMING', accent:'#FF3D7F'},
    {title:'VLOG', accent:'#00D4FF'},
    {title:'TECH', accent:'#FF3D7F'},
    {title:'PODCAST', accent:'#00D4FF'},
    {title:'REACTION', accent:'#FF3D7F'},
    {title:'TUTORIAL', accent:'#00D4FF'}
  ];

  function makeTexture(label, accent){
    const c = document.createElement('canvas');
    c.width = 512; c.height = 288;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0,0,512,288);
    grad.addColorStop(0, '#0B0D12');
    grad.addColorStop(1, accent + '33');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,512,288);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(3,3,506,282);
    // play button
    ctx.beginPath();
    ctx.arc(256,130,46,0,Math.PI*2);
    ctx.fillStyle='rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(240,108); ctx.lineTo(240,152); ctx.lineTo(278,130);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.font = '700 30px sans-serif';
    ctx.fillStyle = '#F1F3F6';
    ctx.textAlign = 'center';
    ctx.fillText(label, 256, 230);
    return new THREE.CanvasTexture(c);
  }

  const group = new THREE.Group();
  scene.add(group);

  const radius = 3.1;
  const cards = [];
  cardData.forEach((d, i)=>{
    const tex = makeTexture(d.title, d.accent);
    const geo = new THREE.PlaneGeometry(2.4, 1.35);
    const mat = new THREE.MeshBasicMaterial({map:tex, side:THREE.DoubleSide, transparent:true});
    const mesh = new THREE.Mesh(geo, mat);
    const angle = (i / cardData.length) * Math.PI * 2;
    mesh.position.set(Math.cos(angle)*radius, Math.sin(angle*0.6)*0.6, Math.sin(angle)*radius);
    mesh.lookAt(0,0,0);
    group.add(mesh);
    cards.push({mesh, angle});
  });

  let targetRotY = 0, targetRotX = 0;
  window.addEventListener('mousemove', (e)=>{
    targetRotY = ((e.clientX/window.innerWidth) - 0.5) * 0.8;
    targetRotX = ((e.clientY/window.innerHeight) - 0.5) * 0.3;
  });

  let t = 0;
  function animate(){
    requestAnimationFrame(animate);
    t += 0.0035;
    group.rotation.y += (targetRotY - group.rotation.y) * 0.04 + 0.0025;
    group.rotation.x += (targetRotX - 0.1 - group.rotation.x) * 0.04;

    cards.forEach((c, i)=>{
      c.mesh.position.y = Math.sin(t*1.4 + i) * 0.25 + Math.sin(c.angle)*0.4;
      c.mesh.lookAt(camera.position);
    });

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', ()=>{
    const w = holder.clientWidth, h = holder.clientHeight;
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h);
  });
})();
