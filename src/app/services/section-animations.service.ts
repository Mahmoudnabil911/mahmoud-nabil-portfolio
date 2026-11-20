import { Injectable } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SectionAnimationConfig {
  sectionSelector: string;
  titleSelector?: string;
  exitEnabled?: boolean;
}

const isMobileScreen = (): boolean =>
  typeof window !== 'undefined' && window.innerWidth <= 768;

@Injectable({
  providedIn: 'root',
})
export class SectionAnimationsService {

  // ──────────────────────────────────────────────────────────────
  // SPLIT TITLE  — wrap each word in a mask for a theatrical reveal
  // ──────────────────────────────────────────────────────────────
  splitTitle(el: HTMLElement): void {
    const words = el.textContent?.trim().split(/\s+/) ?? [];
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="word-mask"><span class="word-inner">${w}</span></span>`
      )
      .join(' ');
  }

  // ──────────────────────────────────────────────────────────────
  // INIT SECTION  — scan-line, split-title reveal, hardware exit
  // ──────────────────────────────────────────────────────────────
  initSectionAnimation(config: SectionAnimationConfig): void {
    const { sectionSelector, titleSelector, exitEnabled = true } = config;

    const section = document.querySelector(sectionSelector) as HTMLElement;
    if (!section) return;

    section.style.position = 'relative';

    const mobile = isMobileScreen();

    // ── inject scan-line (desktop only) ──────────────────────
    if (!mobile) {
      const scanLine = document.createElement('div');
      scanLine.className = 'section-scan-line';
      section.appendChild(scanLine);
      (section as any).__scanLine = scanLine;
    }

    // ── title split + reveal ──────────────────────────────────
    const titleSel = titleSelector ?? `${sectionSelector} .section-title`;
    const titleEl = document.querySelector(titleSel) as HTMLElement;
    if (titleEl) {
      this.splitTitle(titleEl);

      ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const scanLine = (section as any).__scanLine;
          if (scanLine) scanLine.style.animationPlayState = 'running';

          // Animate each word-inner upward out of its mask (GPU transform)
          gsap.to(titleEl.querySelectorAll('.word-inner'), {
            y: 0,
            duration: mobile ? 0.45 : 0.75,
            stagger: mobile ? 0.03 : 0.06,
            ease: 'power3.out',
            force3D: true,
          });

          // Underline grows
          setTimeout(() => titleEl.classList.add('title-visible'), mobile ? 350 : 500);
        },
      });
    }

    // ── exit animation (GPU optimized, zero blur, skip on mobile to prevent scroll stutter) ──
    if (exitEnabled && !mobile) {
      gsap.to(section, {
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'bottom 18%',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }

  // ──────────────────────────────────────────────────────────────
  // STAGGER REVEAL  — generic items rise from below
  // ──────────────────────────────────────────────────────────────
  staggerReveal(
    selector: string,
    trigger: string,
    options: {
      start?: string;
      fromY?: number;
      fromScale?: number;
      duration?: number;
      stagger?: number;
      ease?: string;
    } = {}
  ): void {
    const {
      start = 'top 88%',
      fromY = 60,
      fromScale = 0.9,
      duration = 0.9,
      stagger = 0.12,
      ease = 'power3.out',
    } = options;

    const els = document.querySelectorAll(selector);
    if (!els.length) return;

    gsap.set(els, { y: fromY, scale: fromScale, opacity: 0 });

    ScrollTrigger.create({
      trigger,
      start,
      once: true,
      onEnter: () => {
        gsap.to(els, { y: 0, scale: 1, opacity: 1, duration, stagger, ease });
      },
    });
  }

  // ──────────────────────────────────────────────────────────────
  // ALTERNATING SLIDE  — items slide in from alternating sides
  // ──────────────────────────────────────────────────────────────
  alternatingSlide(selector: string, trigger: string, start = 'top 88%'): void {
    const els = document.querySelectorAll(selector);
    if (!els.length) return;

    els.forEach((el, i) => {
      const dir = i % 2 === 0 ? -80 : 80;
      gsap.set(el, { x: dir, opacity: 0 });
      ScrollTrigger.create({
        trigger,
        start,
        once: true,
        onEnter: () => {
          gsap.to(el, {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
          });
        },
      });
    });
  }
}
