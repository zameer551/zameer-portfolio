/* Generates a placeholder "thumbnail" graphic on a canvas so the
   portfolio gallery looks complete before real client work is added.
   Replace items in data/portfolio-data.js (or use admin.html) with
   real image uploads to override these. */
window.drawPlaceholderThumb = function(canvas, title, category, accent){
  const ctx = canvas.getContext('2d');
  const w = canvas.width = 640;
  const h = canvas.height = 360;

  const c1 = accent === 'cyan' ? '#00D4FF' : '#FF3D7F';
  const c2 = accent === 'cyan' ? '#0B1622' : '#1A0B14';

  const grad = ctx.createLinearGradient(0,0,w,h);
  grad.addColorStop(0, c2);
  grad.addColorStop(1, '#0B0D12');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // diagonal accent stripes
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = c1;
  for(let i=-2;i<8;i++){
    ctx.fillRect(i*110 - 60, 0, 40, h);
  }
  ctx.restore();

  // play button
  ctx.save();
  ctx.translate(w/2, h/2 - 20);
  ctx.beginPath();
  ctx.arc(0,0,54,0,Math.PI*2);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.strokeStyle = c1;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-14,-24);
  ctx.lineTo(-14,24);
  ctx.lineTo(26,0);
  ctx.closePath();
  ctx.fillStyle = c1;
  ctx.fill();
  ctx.restore();

  // category tag
  ctx.font = '600 20px monospace';
  ctx.fillStyle = c1;
  ctx.textAlign = 'center';
  ctx.fillText((category||'SAMPLE').toUpperCase(), w/2, h/2 + 70);

  // title
  ctx.font = '700 26px sans-serif';
  ctx.fillStyle = '#F1F3F6';
  ctx.fillText(title || 'Sample Thumbnail', w/2, h/2 + 100);

  ctx.font = '400 13px monospace';
  ctx.fillStyle = 'rgba(241,243,246,0.4)';
  ctx.fillText('PLACEHOLDER — REPLACE WITH REAL WORK', w/2, h - 18);
};
