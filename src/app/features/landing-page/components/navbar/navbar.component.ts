import { afterNextRender, ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import { I18nService } from '../../../../shared/i18n/i18n.service';
import { LangSwitchComponent } from '../../../../shared/i18n/lang-switch.component';

/**
 * Pre-launch navbar: the page's sections and one call to action, the waitlist.
 * Log in, the account menu and the sale bar are off until the app reopens.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LangSwitchComponent, LucideMenu, LucideX],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  protected readonly m = inject(I18nService).m;
  readonly logoSrc = 'logo.svg';

  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  @HostListener('document:keydown.escape')
  protected closeMenusOnEscape(): void {
    this.closeMenu();
  }

  constructor() {
    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    });
  }
}
