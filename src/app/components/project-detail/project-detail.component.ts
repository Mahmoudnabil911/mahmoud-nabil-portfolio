import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA, ProjectItem } from '../../data/projects.data';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-project-detail',
  standalone: false,
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  project: ProjectItem | null = null;
  lightboxSrc: string | null = null;
  private routeSub?: Subscription;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = PROJECTS_DATA.find((p) => p.slug === slug);

      if (!found) {
        this.router.navigate(['/']);
        return;
      }

      if (found.slug === 'aredo-hr') {
        this.router.navigate(['/projects/aredo-hr']);
        return;
      }

      this.project = found;
      this.lightboxSrc = null;
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.scrollTo({ top: 0, behavior: 'instant' });

      setTimeout(() => {
        this.runPageEnter();
        this.animateOnScroll();
      }, 40);
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }

  openLightbox(src: string): void {
    this.lightboxSrc = src;
  }

  closeLightbox(): void {
    this.lightboxSrc = null;
  }

  goBack(): void {
    gsap.to('.project-detail-page', {
      opacity: 0,
      y: -30,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        this.router.navigate(['/']).then(() => {
          setTimeout(() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 300);
        });
      },
    });
  }

  private runPageEnter(): void {
    const tl = gsap.timeline();
    tl.from('.pd-hero-bg', {
      scaleX: 0,
      duration: 0.85,
      ease: 'expo.out',
      transformOrigin: 'left',
    })
      .from(
        '.pd-hero-badge',
        { y: -16, opacity: 0, duration: 0.45, ease: 'power3.out' },
        '-=0.55',
      )
      .from(
        '.pd-hero-title',
        { y: 32, opacity: 0, duration: 0.65, ease: 'power4.out' },
        '-=0.35',
      )
      .from(
        '.pd-hero-subtitle',
        { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.4',
      )
      .from(
        '.pd-tech-badge',
        { scale: 0.85, opacity: 0, stagger: 0.04, duration: 0.35, ease: 'back.out(1.6)' },
        '-=0.3',
      )
      .from(
        '.pd-hero-actions',
        { y: 16, opacity: 0, duration: 0.45, ease: 'power3.out' },
        '-=0.2',
      );
  }

  private animateOnScroll(): void {
    if (document.querySelector('.pd-gallery-item')) {
      gsap.from('.pd-gallery-item', {
        scrollTrigger: { trigger: '.pd-screenshots', start: 'top 80%', once: true },
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
      });
    }

    if (document.querySelector('.pd-overview-card')) {
      gsap.from('.pd-overview-card', {
        scrollTrigger: { trigger: '.pd-overview', start: 'top 80%', once: true },
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.65,
        ease: 'power3.out',
      });
    }

    if (document.querySelector('.pd-feature-card')) {
      gsap.from('.pd-feature-card', {
        scrollTrigger: { trigger: '.pd-features', start: 'top 80%', once: true },
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power3.out',
      });
    }
  }
}

