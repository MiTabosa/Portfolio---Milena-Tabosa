(() => {
  
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initParticles() {
    const hero = document.querySelector('.Hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-particles';
    hero.insertAdjacentElement('afterbegin', canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    let w, h, particles;

    const palette = [
      'rgba(255,0,77,0.9)',   
      'rgba(162,0,255,0.85)', 
      'rgba(0,224,255,0.85)'  
    ];

    function resize() {
      const rect = hero.getBoundingClientRect();
      w = Math.max(window.innerWidth, rect.width);
      h = Math.max(rect.height, window.innerHeight * 0.6);
      canvas.width = w * devicePixelRatio;
      canvas.height = h * devicePixelRatio;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    function createParticles() {
      particles = Array.from({length: Math.floor((w*h) / 60000) + 24}, () => {
        const size = (Math.random() * 2.6) + 0.6;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.6,
          size,
          hue: palette[Math.floor(Math.random() * palette.length)],
          life: Math.random() * 160 + 60,
          maxLife: Math.random() * 160 + 160,
          tw: Math.random() * Math.PI * 2
        };
      });
    }

    function draw(t) {
      ctx.clearRect(0,0,w,h);
      const g = ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0, 'rgba(255,255,255,0.02)');
      g.addColorStop(1, 'rgba(0,0,0,0.06)');
      ctx.fillStyle = g;
      ctx.fillRect(0,0,w,h);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy + Math.sin((p.tw + t/600) * 0.6) * 0.15;
        p.tw += 0.01;

        if (p.x < -50) p.x = w + 20;
        if (p.x > w + 50) p.x = -20;
        if (p.y < -50) p.y = h + 20;
        if (p.y > h + 50) p.y = -20;

        ctx.beginPath();
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 14);
        grd.addColorStop(0, p.hue);
        grd.addColorStop(0.08, p.hue.replace('0.','0.12'));
        grd.addColorStop(0.3, 'rgba(0,0,0,0.0)');
        ctx.fillStyle = grd;
        ctx.arc(p.x, p.y, p.size * 8, 0, Math.PI * 2);
        ctx.fill();

        
        ctx.beginPath();
        ctx.fillStyle = p.hue;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

       
        p.life++;
        if (p.life > p.maxLife) {
          p.x = Math.random() * w;
          p.y = Math.random() * h;
          p.vx = (Math.random() - 0.5) * 0.3;
          p.vy = (Math.random() - 0.5) * 0.6;
          p.size = (Math.random() * 2.2) + 0.6;
          p.life = 0;
          p.maxLife = Math.random() * 260 + 120;
          p.hue = palette[Math.floor(Math.random() * palette.length)];
        }
      });
    }

    let rafId;
    function loop(ts) {
      if (!reduced) draw(ts);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      resize();
      createParticles();
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
    }

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    start();
  }

 
  function initTilt() {
    const cards = document.querySelectorAll('.card');
    if (!cards.length) return;
    cards.forEach(card => {
      const rect = () => card.getBoundingClientRect();

      function handleMove(e) {
        if (reduced) return;
        const r = rect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (py - 0.5) * -12; 
        const ry = (px - 0.5) * 12;  
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
        
        card.style.boxShadow = `0 10px 40px rgba(0,0,0,0.6), ${Math.sin(px*3.14)*8}px ${Math.sin(py*3.14)*8}px 40px rgba(162,0,255,0.12)`;
      }
      function reset() {
        card.style.transform = '';
        card.style.boxShadow = '';
      }
      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', reset);
      card.addEventListener('touchstart', () => {}); 
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    if (!targets.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach(t => {
      t.classList.add('reveal-init');
      io.observe(t);
    });
  }

  function initNeonHover() {
    const neonables = document.querySelectorAll('.cta, .card button, .icon');
    neonables.forEach(el => {
      el.addEventListener('mouseenter', () => el.classList.add('neon-active'));
      el.addEventListener('mouseleave', () => el.classList.remove('neon-active'));
    });
  }

  function initAll() {
    initParticles();
    initTilt();
    initScrollReveal();
    initNeonHover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

})();
