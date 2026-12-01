import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HELP_TOPICS } from '../../shared/data/help-topics.data';
import { HELP_TOPICS_KM } from '../../shared/data/help-topics.data.km';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { RESOURCES_COPY } from './resources.i18n';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';

@Component({
  selector: 'app-help-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './help-page.component.html',
  styleUrl: './help-page.component.css',
})
export class HelpPageComponent {
  private readonly lang = inject(I18nService).lang;
  protected readonly t = pageCopy(RESOURCES_COPY);
  private readonly current = computed(() => (this.lang() === 'km' ? HELP_TOPICS_KM : HELP_TOPICS));

  get topics() {
    return this.current();
  }

  constructor() {
    localizedSeo((lang) => ({
      title: RESOURCES_COPY[lang].help.seoTitle,
      description: RESOURCES_COPY[lang].help.seoDescription,
      path: '/help',
    }));
  }
}
