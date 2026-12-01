import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { ABOUT_COPY } from './about-page.i18n';

const COPPSARY_MEMBERS = ['Reaksa', 'Davann', 'Ilong', 'Panha', 'Sophanith', 'Heang'] as const;

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.css',
})
export class AboutPageComponent {
  readonly members = COPPSARY_MEMBERS.map((name) => ({
    name,
    avatar: `assets/team/${name.toLowerCase()}.webp`,
  }));

  protected readonly t = pageCopy(ABOUT_COPY);

  constructor() {
    localizedSeo((lang) => {
      const t = ABOUT_COPY[lang];
      return {
        title: t.seoTitle,
        description: t.seoDescription,
        path: '/about',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: t.title,
          inLanguage: lang,
          url: 'https://motify.video/about',
          description: t.seoDescription,
          publisher: {
            '@type': 'Organization',
            name: 'Motify',
            url: 'https://motify.video/',
            sameAs: ['https://www.linkedin.com/company/motifyai/'],
          },
        },
      };
    });
  }
}
