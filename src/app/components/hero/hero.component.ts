import { Component, OnInit, OnDestroy, AfterViewInit, NgZone } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** True on small mobile screens */
const isMobile = (): boolean =>
  typeof window !== 'undefined' && window.innerWidth <= 768;

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy, AfterViewInit {
  typedText = '';
  fullText =
    'Building high-performance React, React Native, and Angular applications with modern UI/UX and scalable frontend architecture.';
  typingInterval: any;
  private rafId: number | null = null;
  private resizeHandler?: () => void;
  private intersectionObserver?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  ngOnInit(): void {
    this.animateHero();
    this.startTypingAnimation();
  }

  ngAfterViewInit(): void {
    this.initParallax();
    // Neural-network particle constellation — run outside NgZone for 60 FPS
    this.zone.runOutsideAngular(() => {
      this.initHeroParticleCanvas();
    });
    this.initHeroExit();
  }

  ngOnDestroy(): void {
    if (this.typingInterval) clearInterval(this.typingInterval);
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.resizeHandler) window.removeEventListener('resize', this.resizeHandler);
    this.intersectionObserver?.disconnect();
  }

  // ── Entrance ─────────────────────────────────────────────────
  animateHero(): void {
    const mobile = isMobile();

    // On mobile: no blur filter (GPU cost), shorter delay
    const fromProps = mobile
      ? { opacity: 0, y: 30 }
      : { opacity: 0, y: 50, filter: 'blur(8px)' };

    const toBase = (extra: object) =>
      mobile
        ? { opacity: 1, y: 0, ...extra }
        : { opacity: 1, y: 0, filter: 'blur(0px)', ...extra };

    gsap.set(
      [
        '.hero-title',
        '.hero-subtitle',
        '.hero-location',
        '.hero-description',
        '.hero-cta',
      ],
      fromProps,
    );

    // Mobile: shorter delay (no preloader wait needed — preloader is instant)
    const delay = mobile ? 0.8 : 2.4;
    const tl = gsap.timeline({ delay });

    tl.to(
      '.hero-title',
      toBase({ duration: mobile ? 0.6 : 1, ease: 'power3.out' }),
    )
      .to(
        '.hero-subtitle',
        toBase({ duration: mobile ? 0.5 : 0.9, ease: 'power3.out' }),
        '-=0.35',
      )
      .to(
        '.hero-location',
        toBase({ duration: mobile ? 0.4 : 0.7, ease: 'power3.out' }),
        '-=0.3',
      )
      .to(
        '.hero-description',
        toBase({ duration: mobile ? 0.4 : 0.7, ease: 'power3.out' }),
        '-=0.25',
      )
      .to(
        '.hero-cta',
        toBase({ duration: mobile ? 0.4 : 0.8, ease: 'back.out(1.5)' }),
        '-=0.2',
      );

    // CTA button pulse — desktop only
    if (!mobile) {
      tl.to('.btn-primary', {
        boxShadow: '0 8px 30px rgba(184, 111, 82, 0.28)',
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    // Blob pulse — desktop only (animating scale on blur(80px) causes heavy mobile jank)
    if (!mobile) {
      gsap.to('.blob', {
        scale: 1.25,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });
    }
  }

  // ── Parallax — disabled on mobile (scroll jank) ──────────────
  initParallax(): void {
    if (isMobile()) return; // skip entirely on touch devices

    document.querySelectorAll('.float-el').forEach((el: any) => {
      gsap.to(el, {
        y: (Math.random() > 0.5 ? -1 : 1) * (120 + Math.random() * 80),
        rotation: Math.random() * 60 - 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });

    document.querySelectorAll('.blob').forEach((blob: any, i) => {
      gsap.to(blob, {
        y: -(180 + i * 60),
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  // ── Exit animation — desktop only (scrub on mobile fights touch scroll) ──
  initHeroExit(): void {
    if (isMobile()) return;

    gsap.to('.hero-content', {
      opacity: 0,
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'center top',
        end: 'bottom top',
        scrub: 1.2,
      },
    });

    gsap.to('.hero-background', {
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'bottom 70%',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }

  // ── Neural-network canvas — reliable across all devices ─────
  initHeroParticleCanvas(): void {
    const hero = document.querySelector('.hero') as HTMLElement;
    if (!hero) return;

    // Remove existing canvas if any
    const oldCanvas = hero.querySelector('.hero-particle-canvas');
    if (oldCanvas) oldCanvas.remove();

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-particle-canvas';
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
    
    // Insert into hero background or beginning of hero
    const bg = hero.querySelector('.hero-background');
    if (bg) {
      bg.appendChild(canvas);
    } else {
      hero.prepend(canvas);
    }

    const ctx = canvas.getContext('2d')!;
    const resize = () => {
      const w = hero.offsetWidth || window.innerWidth;
      const h = hero.offsetHeight || window.innerHeight;
      canvas.width = w > 0 ? w : window.innerWidth;
      canvas.height = h > 0 ? h : window.innerHeight;
    };
    resize();
    this.resizeHandler = resize;
    window.addEventListener('resize', resize, { passive: true });

    const mobile = isMobile();
    const count = mobile ? 22 : 44; // optimized count
    const nodes = Array.from({ length: count }, () => {
      const w = canvas.width > 0 ? canvas.width : window.innerWidth;
      const h = canvas.height > 0 ? canvas.height : window.innerHeight;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1.5 + Math.random() * 2,
      };
    });

    let mx = -9999, my = -9999;
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    });

    hero.addEventListener('mouseleave', () => {
      mx = -9999;
      my = -9999;
    });

    let isVisible = true;
    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { threshold: 0.02 }
      );
      this.intersectionObserver.observe(hero);
    }

    const draw = () => {
      this.rafId = requestAnimationFrame(draw);

      // Save CPU/GPU — pause animation loop when hero is off-screen
      if (!isVisible) return;
      
      // Auto-recheck dimensions if initialized before layout
      if (canvas.width <= 0 || canvas.height <= 0) {
        resize();
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const maxDist = mobile ? 100 : 135;

      nodes.forEach((n) => {
        // Re-anchor if out of bounds on resize
        if (n.x < 0 || n.x > canvas.width) n.x = Math.random() * canvas.width;
        if (n.y < 0 || n.y > canvas.height) n.y = Math.random() * canvas.height;

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        // Interactive mouse gravity
        if (mx > 0 && my > 0) {
          const dx = n.x - mx;
          const dy = n.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 0) {
            n.vx += (dx / dist) * 0.08;
            n.vy += (dy / dist) * 0.08;
          }
        }

        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (speed > 1.8) {
          n.vx = (n.vx / speed) * 1.8;
          n.vy = (n.vy / speed) * 1.8;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(184, 111, 82, 0.55)';
        ctx.fill();
      });

      // Connecting lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(169, 154, 136, ${0.22 * (1 - d / maxDist)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };
    draw();
  }

  // ── Typing ───────────────────────────────────────────────────
  startTypingAnimation(): void {
    let i = 0;
    const speed = isMobile() ? 35 : 45; // slightly faster on mobile
    this.typingInterval = setInterval(() => {
      if (i < this.fullText.length) {
        this.typedText = this.fullText.substring(0, i + 1);
        i++;
      } else {
        clearInterval(this.typingInterval);
      }
    }, speed);
  }

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = 'assets/cv/Mn.Cv2027.pdf';
    link.download = 'Mahmoud_Nabil_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  scrollToProjects(): void {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
