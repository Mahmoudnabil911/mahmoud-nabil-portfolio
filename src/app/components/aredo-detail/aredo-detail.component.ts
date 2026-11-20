import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-aredo-detail',
  standalone: false,
  templateUrl: './aredo-detail.component.html',
  styleUrl: './aredo-detail.component.scss',
})
export class AredoDetailComponent implements AfterViewInit, OnDestroy {
  screenshots = [
    { src: '/assets/aredo.png', },
    { src: '/assets/aredo 2.png', },
    { src: '/assets/aredo 3.png', },
  ];

  features = [
    {
      icon: '🔐',
      title: 'Biometric Authentication',
      desc: 'Native fingerprint on Android & Face ID on iOS, followed by live face capture verified by backend liveness detection.',
    },
    {
      icon: '📍',
      title: 'Geofencing Attendance',
      desc: 'Haversine distance check for location-based check-in/out. Out-of-range triggers an approval request flow to manager.',
    },
    {
      icon: '🔗',
      title: 'Device Binding',
      desc: 'Secure device UID stored in encrypted storage and sent with every request — one account per registered device, with a re-bind approval flow.',
    },
    {
      icon: '📡',
      title: 'API Integration',
      desc: 'Axios interceptors handle auth tokens, device headers & session-error handling. TanStack Query manages caching, retries & polling.',
    },
    {
      icon: '👤',
      title: 'Employee Screens',
      desc: 'Dashboard, leaves, salary advance, payslips, monthly report, notifications — full employee workflow.',
    },
    {
      icon: '🧑‍💼',
      title: 'Manager Screens',
      desc: 'Team attendance, approvals, payroll, account requests — complete department-manager workflow.',
    },
  ];

  technologies = [
    'React Native (Expo)',
    'TypeScript',
    'React Navigation',
    'TanStack Query',
    'Axios',
    'Biometric Auth',
    'Geolocation',
    'Secure Storage',
    'REST APIs',
  ];

  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.runPageEnter();
    this.animateOnScroll();
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }

  goBack(): void {
    gsap.to('.aredo-page', {
      opacity: 0,
      y: -40,
      duration: 0.45,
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

  // ── Entrance ─────────────────────────────────────────────
  private runPageEnter(): void {
    const tl = gsap.timeline();

    // Hero backdrop
    tl.from('.ap-hero-bg', { scaleX: 0, duration: 0.9, ease: 'expo.out', transformOrigin: 'left' })
      .from('.ap-back-btn', { x: -30, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, '-=0.3')
      .from('.ap-hero-title', { y: 60, opacity: 0, duration: 0.8, ease: 'power4.out' }, '-=0.4')
      .from('.ap-hero-subtitle', { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .from('.ap-tech-badge', { scale: 0, opacity: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(2)' }, '-=0.3')
      .from('.ap-scroll-hint', { opacity: 0, y: 10, duration: 0.5, ease: 'power2.out' }, '-=0.1');
  }

  // ── Scroll-triggered sections ────────────────────────────
  private animateOnScroll(): void {
    // Screenshots
    gsap.from('.ap-phone-mockup', {
      scrollTrigger: { trigger: '.ap-screenshots', start: 'top 80%', once: true },
      y: 80,
      opacity: 0,
      scale: 0.85,
      duration: 0.9,
      stagger: 0.18,
      ease: 'back.out(1.4)',
    });

    // Section headings
    gsap.utils.toArray<Element>('.ap-section-title').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        x: -50,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      });
    });

    // Feature cards
    gsap.from('.ap-feature-card', {
      scrollTrigger: { trigger: '.ap-features-grid', start: 'top 82%', once: true },
      y: 60,
      opacity: 0,
      scale: 0.9,
      duration: 0.7,
      stagger: 0.1,
      ease: 'back.out(1.5)',
    });

    // Hover glow on feature cards
    document.querySelectorAll('.ap-feature-card').forEach((card: any) => {
      card.addEventListener('mouseenter', () =>
        gsap.to(card, { y: -6, duration: 0.3, ease: 'power2.out' })
      );
      card.addEventListener('mouseleave', () =>
        gsap.to(card, { y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      );
    });
  }
}
