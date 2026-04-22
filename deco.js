/* ── Falling petals ── */
  const canvas = document.getElementById('petal-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, petals = [], animId;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function rand(a, b) { return a + Math.random() * (b - a); }

  function createPetal(burst = false) {
    return {
      x: burst ? rand(W*.3, W*.7) : rand(-20, W + 20),
      y: burst ? rand(H*.1, H*.5) : rand(-60, -10),
      r: rand(4, 9),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-.04, .04),
      vx: rand(-1.2, 1.2),
      vy: rand(burst ? -5 : .8, burst ? -1 : 2.2),
      opacity: burst ? rand(.7, 1) : rand(.55, .85),
      color: Math.random() > .3 ? '#c0293a' : '#e8566a',
      gravity: rand(.04, .09),
      life: 1,
      decay: burst ? rand(.008, .016) : 0,
    };
  }

  /* Seed initial petals */
  for (let i = 0; i < 22; i++) {
    const p = createPetal();
    p.y = rand(0, H); // spread across screen on load
    petals.push(p);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Spawn new petal occasionally
    if (Math.random() < .04 && petals.filter(p => !p.decay).length < 30) {
      petals.push(createPetal());
    }

    petals = petals.filter(p => p.life > 0 && p.y < H + 40);

    for (const p of petals) {
      p.x   += p.vx;
      p.y   += p.vy;
      p.vy  += p.gravity;
      p.rot += p.rotSpeed;
      p.vx  += Math.sin(Date.now() * .001 + p.y * .02) * .02;
      if (p.decay) p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity * p.life;
      ctx.fillStyle   = p.color;
      // Petal shape
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    animId = requestAnimationFrame(draw);
  }
  draw();

  /* ── Burst on button click ── */
  function llancaPetals() {
    for (let i = 0; i < 40; i++) {
      setTimeout(() => petals.push(createPetal(true)), i * 30);
    }
    // Pulse animation on the card
    document.querySelector('.card').style.animation = 'none';
    document.querySelector('.card').style.transform = 'scale(1.015)';
    setTimeout(() => {
      document.querySelector('.card').style.transform = '';
      document.querySelector('.card').style.transition = 'transform .4s ease';
    }, 150);
  }