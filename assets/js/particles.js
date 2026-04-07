(function () {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;
  
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    hero.prepend(canvas);
  
    const ctx = canvas.getContext('2d');
    let W, H;
  
    function resize() {
      W = canvas.width  = hero.offsetWidth;
      H = canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);
  
    const COLORS = [
      'rgba(76,255,0,',
      'rgba(57,255,20,',
      'rgba(0,255,180,',
      'rgba(180,255,0,',
    ];
  
    function rand(min, max) { return Math.random() * (max - min) + min; }
  
    function Particle() {
      this.reset = function () {
        this.x       = rand(0, W);
        this.y       = rand(H * 0.4, H);   
        this.r       = rand(1, 3.5);
        this.dx      = rand(-0.3, 0.3);
        this.dy      = rand(-0.65, -0.18); 
        this.life    = 0;
        this.maxLife = rand(130, 300);
        this.color   = COLORS[Math.floor(Math.random() * COLORS.length)];
      };
      this.reset();
      this.life = rand(0, this.maxLife); 
    }
  
    const particles = Array.from({ length: 75 }, () => new Particle());
  
    function draw() {
      ctx.clearRect(0, 0, W, H);
  
      particles.forEach(p => {
       
        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.7;
  
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + alpha + ')';
        ctx.fill();
  
        p.x    += p.dx;
        p.y    += p.dy;
        p.life += 1;
  
        if (p.life >= p.maxLife) p.reset();
      });
  
      requestAnimationFrame(draw);
    }
  
    draw();
  })();