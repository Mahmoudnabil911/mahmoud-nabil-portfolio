import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  isScrolled = false;
  scrollProgress = 0;
  isDarkMode = true;
  isMenuOpen = false;

  private themeSub!: Subscription;
  private scrollListener?: () => void;
  private resizeListener?: () => void;

  constructor(
    public themeService: ThemeService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.themeSub = this.themeService.darkMode$.subscribe((isDark) => {
      this.isDarkMode = isDark;
      this.cdr.markForCheck();
    });

    // Run high-frequency scroll listener outside Angular Zone to prevent scroll lag
    this.zone.runOutsideAngular(() => {
      let ticking = false;
      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight =
              document.documentElement.scrollHeight -
              document.documentElement.clientHeight;
            const scrolled = scrollTop > 50;
            const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

            // Direct DOM update for smooth progress bar without CD cycles
            const progressBar = document.querySelector('.scroll-progress') as HTMLElement;
            if (progressBar) {
              progressBar.style.width = progress + '%';
            }

            // Only trigger Angular Change Detection when the scrolled state changes
            if (this.isScrolled !== scrolled) {
              this.zone.run(() => {
                this.isScrolled = scrolled;
                this.cdr.markForCheck();
              });
            }
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      this.scrollListener = () => window.removeEventListener('scroll', onScroll);

      const onResize = () => {
        if (window.innerWidth > 768 && this.isMenuOpen) {
          this.zone.run(() => {
            this.isMenuOpen = false;
            this.cdr.markForCheck();
          });
        }
      };
      window.addEventListener('resize', onResize, { passive: true });
      this.resizeListener = () => window.removeEventListener('resize', onResize);
    });
  }

  ngOnDestroy(): void {
    this.themeSub?.unsubscribe();
    this.scrollListener?.();
    this.resizeListener?.();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  scrollToSection(sectionId: string): void {
    this.closeMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
