import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { PARTNERS_COPY } from './partners-page.i18n';

@Component({
  selector: 'app-partners-page',
  standalone: true,
  imports: [NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './partners-page.component.html',
  styleUrl: './partners-page.component.css',
})
export class PartnersPageComponent {
  readonly copiedEmail = signal<string | null>(null);

  protected readonly t = pageCopy(PARTNERS_COPY);

  constructor() {
    localizedSeo((lang) => {
      const t = PARTNERS_COPY[lang];
      return {
        title: t.seoTitle,
        description: t.seoDescription,
        path: '/partners',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: t.title,
          inLanguage: lang,
          url: 'https://motify.video/partners',
          description: t.seoDescription,
        },
      };
    });
  }

  async copyEmail(email: string): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(email);
        this.copiedEmail.set(email);
        setTimeout(() => {
          if (this.copiedEmail() === email) {
            this.copiedEmail.set(null);
          }
        }, 2200);
      }
    } catch {
      // ignore clipboard error
    }
  }
}
