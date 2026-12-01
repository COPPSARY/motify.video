import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { SeoService } from '../../shared/services/seo.service';
import { pageCopy } from '../../shared/i18n/page-copy';
import { PAGES_COPY } from '../../shared/i18n/pages.i18n';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.css',
})
export class NotFoundPageComponent {
  protected readonly p = pageCopy(PAGES_COPY);
  constructor() {
    inject(SeoService).apply({
      title: PAGES_COPY.km.notFound.seoTitle,
      description: 'The requested page could not be found. Return to Motify or view available pricing plans.',
      path: '/404',
      robots: 'noindex, follow',
    });
  }
}
