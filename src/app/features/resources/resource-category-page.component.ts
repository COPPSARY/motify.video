import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  resourceCategory,
  type ResourceCategoryId,
} from '../../shared/data/resource-content.data';
import { RESOURCE_CATEGORIES_KM } from '../../shared/data/resource-content.data.km';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { RESOURCES_COPY } from './resources.i18n';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';

@Component({
  selector: 'app-resource-category-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resource-category-page.component.html',
  styleUrl: './resource-category-page.component.css',
})
export class ResourceCategoryPageComponent {
  private readonly id = inject(ActivatedRoute).snapshot.data['category'] as ResourceCategoryId;
  private readonly lang = inject(I18nService).lang;
  protected readonly t = pageCopy(RESOURCES_COPY);
  private readonly current = computed(() =>
    this.lang() === 'km' ? RESOURCE_CATEGORIES_KM.find((item) => item.id === this.id) ?? resourceCategory(this.id) : resourceCategory(this.id),
  );

  get category() {
    return this.current();
  }

  constructor() {
    localizedSeo((lang) => {
      const category = lang === 'km' ? RESOURCE_CATEGORIES_KM.find((item) => item.id === this.id) ?? resourceCategory(this.id) : resourceCategory(this.id);
      return {
        title: `${category.title} ${RESOURCES_COPY[lang].category.seoSuffix}`,
        description: category.description,
        path: `/resources/${category.id}`,
      };
    });
  }
}
