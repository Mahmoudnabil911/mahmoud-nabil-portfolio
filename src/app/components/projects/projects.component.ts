import { Component, AfterViewInit } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionAnimationsService } from '../../services/section-animations.service';
import { PROJECTS_DATA, ProjectItem } from '../../data/projects.data';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements AfterViewInit {
  projects: ProjectItem[] = PROJECTS_DATA;

  constructor(private sectionAnim: SectionAnimationsService) { }

  ngAfterViewInit(): void {
    // ── Section-level enter/exit ──────────────────────────────
    this.sectionAnim.initSectionAnimation({
      sectionSelector: '.projects-section',
      exitEnabled: true,
    });

    // ── Content animations ────────────────────────────────────
    this.animateProjects();
    this.init3DTilt();
  }

  init3DTilt(): void {
    // Only enable on desktop pointer devices — skip on mobile/touch for smooth 60 FPS scrolling
    if (typeof window !== 'undefined' && (window.innerWidth <= 992 || window.matchMedia('(pointer: coarse)').matches)) {
      return;
    }

    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card: any) => {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 1000,
          ease: 'power2.out',
          duration: 0.4,
        });

        const innerContent = card.querySelector('.project-content');
        const innerImage = card.querySelector('.project-image');
        if (innerContent)
          gsap.to(innerContent, { translateZ: 50, duration: 0.4 });
        if (innerImage) gsap.to(innerImage, { translateZ: 30, duration: 0.4 });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          ease: 'elastic.out(1, 0.3)',
          duration: 1.2,
        });
        const innerContent = card.querySelector('.project-content');
        const innerImage = card.querySelector('.project-image');
        if (innerContent)
          gsap.to(innerContent, {
            translateZ: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.3)',
          });
        if (innerImage)
          gsap.to(innerImage, {
            translateZ: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.3)',
          });
      });
    });
  }

  animateProjects(): void {
    const mobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    // Set initial state (2D-only on mobile for 60 FPS scrolling)
    gsap.set(
      '.project-card',
      mobile
        ? { opacity: 0, y: 24 }
        : { scale: 0.75, opacity: 0, y: 60, rotationY: -15 },
    );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.projects-section',
        start: 'top 85%',
        once: true,
      },
    });

    tl.to('.project-card', {
      scale: 1,
      opacity: 1,
      y: 0,
      rotationY: 0,
      duration: mobile ? 0.45 : 0.9,
      stagger: {
        amount: mobile ? 0.25 : 0.8,
        from: 'start',
      },
      ease: mobile ? 'power2.out' : 'back.out(1.3)',
    });

    // Highlight badges pop in after cards
    ScrollTrigger.create({
      trigger: '.projects-grid',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.from('.highlight-badge', {
          scale: 0,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          delay: 0.6,
          ease: 'back.out(2)',
        });
      },
    });
  }
}
