import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RESOURCE_CATEGORIES } from '../../shared/data/resource-content.data';
import { RESOURCE_CATEGORIES_KM } from '../../shared/data/resource-content.data.km';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { RESOURCES_COPY } from './resources.i18n';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';

@Component({
  selector: 'app-resources-hub-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resources-hub-page.component.html',
  styleUrl: './resources-hub-page.component.css',
})
export class ResourcesHubPageComponent {
  private readonly lang = inject(I18nService).lang;
  protected readonly t = pageCopy(RESOURCES_COPY);
  readonly categoriesSignal = computed(() => (this.lang() === 'km' ? RESOURCE_CATEGORIES_KM : RESOURCE_CATEGORIES));

  get categories() {
    return this.categoriesSignal();
  }

  constructor() {
    localizedSeo((lang) => ({
      title: RESOURCES_COPY[lang].hub.seoTitle,
      description: RESOURCES_COPY[lang].hub.seoDescription,
      path: '/resources',
    }));
  }
}
