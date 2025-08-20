// Particle background + scroll reveal + helpers
const c = document.getElementById('bg');
const ctx = c.getContext('2d');
let w, h, dpr, particles;

function resize(){
  dpr = window.devicePixelRatio || 1;
  w = c.width = innerWidth * dpr;
  h = c.height = innerHeight * dpr;
  c.style.width = innerWidth + 'px';
  c.style.height = innerHeight + 'px';
  particles = Array.from({length: 120}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 0.6,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
  }));
}
resize();
addEventListener('resize', resize);

function step(){
  ctx.clearRect(0,0,w,h);
  // subtle gradient
  const grad = ctx.createRadialGradient(w*0.7, h*0.3, 0, w*0.7, h*0.3, Math.max(w,h));
  grad.addColorStop(0,'rgba(255,45,85,0.07)');
  grad.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // particles
  ctx.globalCompositeOperation = 'lighter';
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if(p.x<0||p.x>w) p.vx*=-1;
    if(p.y<0||p.y>h) p.vy*=-1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fill();
  });
  // connecting lines
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx=a.x-b.x, dy=a.y-b.y;
      const dist = Math.hypot(dx,dy);
      if(dist < 120){
        ctx.strokeStyle = `rgba(255,255,255,${(1 - dist/120) * 0.18})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }
  ctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(step);
}
requestAnimationFrame(step);

// Scroll reveal
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
},{threshold:0.16});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth'});
    }
  });
});

// Back to top
document.getElementById('toTop')?.addEventListener('click', (e)=>{
  e.preventDefault();
  scrollTo({top:0, behavior:'smooth'});
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();
