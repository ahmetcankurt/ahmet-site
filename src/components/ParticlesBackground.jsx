import React, { useEffect, useRef } from 'react';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Code symbols to float around
    const codeSymbols = [
      '{}', '[]', '</>', 'const', 'let', 'function', '=>', 'import',
      'export', '&&', '||', '===', 'React', 'JS', 'TS', 'Node', 'API',
      'HTML', 'CSS', 'git', 'npm', ';', '++', '?', ':', 'map', 'filter'
    ];

    // Particle Classes
    class TextParticle {
      constructor() {
        this.reset();
        // Stagger initial Y position across screen
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 50; // start below screen
        this.text = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
        this.fontSize = Math.floor(Math.random() * 12) + 10; // 10px to 22px
        this.speedY = -(Math.random() * 0.5 + 0.15); // float up slow
        this.speedX = (Math.random() * 0.4 - 0.2); // drift side-to-side
        this.opacity = 0;
        this.maxOpacity = Math.random() * 0.25 + 0.05; // soft max opacity (5% to 30%)
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.fadeState = 'in'; // 'in', 'stable', 'out'
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() * 0.01 - 0.005);
        
        // Colors from theme: teal, violet, slate-400
        const colors = [
          'rgba(45, 212, 191, ', // teal-400
          'rgba(139, 92, 246, ', // violet-500
          'rgba(148, 163, 184, ', // slate-400
          'rgba(16, 185, 129, ', // emerald-500
        ];
        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        // Manage fading
        if (this.fadeState === 'in') {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= this.maxOpacity) {
            this.opacity = this.maxOpacity;
            this.fadeState = 'stable';
          }
        } else if (this.fadeState === 'stable') {
          // Slowly drift out of stable state when getting high up
          if (this.y < height * 0.2 || Math.random() < 0.001) {
            this.fadeState = 'out';
          }
        } else if (this.fadeState === 'out') {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0) {
            this.reset();
          }
        }

        // Reset if goes off-screen
        if (this.y < -50 || this.x < -100 || this.x > width + 100) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `600 ${this.fontSize}px 'JetBrains Mono', 'Fira Code', monospace`;
        ctx.fillStyle = `${this.colorBase}${this.opacity})`;
        
        // Subtle glow effect for larger text particles
        if (this.fontSize > 16 && this.opacity > 0.15) {
          ctx.shadowColor = this.colorBase.replace(', ', ')');
          ctx.shadowBlur = 8;
        }
        
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
      }
    }

    class DotParticle {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.5 + 0.5; // tiny dots
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * 0.2 - 0.1;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseDir = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Pulse opacity
        this.opacity += this.pulseSpeed * this.pulseDir;
        if (this.opacity >= 0.6) {
          this.opacity = 0.6;
          this.pulseDir = -1;
        } else if (this.opacity <= 0.1) {
          this.opacity = 0.1;
          this.pulseDir = 1;
        }

        // Wrap around boundaries
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45, 212, 191, ${this.opacity * 0.5})`; // teal dots
        ctx.fill();
      }
    }

    // Initialize arrays
    const textParticles = Array.from({ length: 25 }, () => new TextParticle());
    const dotParticles = Array.from({ length: 45 }, () => new DotParticle());

    // Handle mouse movement for mild interactivity
    let mouse = { x: null, y: null, radius: 120 };
    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw and update dots
      dotParticles.forEach((dot) => {
        dot.update();
        dot.draw();
      });

      // Draw lines between close dots
      for (let i = 0; i < dotParticles.length; i++) {
        for (let j = i + 1; j < dotParticles.length; j++) {
          const dx = dotParticles[i].x - dotParticles[j].x;
          const dy = dotParticles[i].y - dotParticles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.08;
            ctx.beginPath();
            ctx.moveTo(dotParticles[i].x, dotParticles[i].y);
            ctx.lineTo(dotParticles[j].x, dotParticles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`; // violet lines
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw and update text particles
      textParticles.forEach((particle) => {
        // Interactive mouse force
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            // Push away gently
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            particle.x += Math.cos(angle) * force * 1.5;
            particle.y += Math.sin(angle) * force * 1.5;
            
            // Temporary boost opacity when mouse is close
            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation);
            ctx.font = `600 ${particle.fontSize + 2}px monospace`;
            ctx.fillStyle = `rgba(45, 212, 191, ${Math.min(particle.opacity + 0.3, 0.7)})`;
            ctx.shadowColor = 'rgba(45, 212, 191, 0.5)';
            ctx.shadowBlur = 10;
            ctx.fillText(particle.text, 0, 0);
            ctx.restore();
            
            particle.update();
            return;
          }
        }

        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Reinitialize particles to fit new canvas size nicely
      textParticles.forEach((p) => p.reset());
      dotParticles.forEach((d) => d.reset());
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
