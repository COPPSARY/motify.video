import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { getHelpTopic, HELP_TOPICS, type HelpTopic } from '../../shared/data/help-topics.data';
import { HELP_TOPICS_KM } from '../../shared/data/help-topics.data.km';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { RESOURCES_COPY } from './resources.i18n';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';

@Component({
  selector: 'app-help-topic-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './help-topic-page.component.html',
  styleUrl: './help-topic-page.component.css',
})
export class HelpTopicPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly lang = inject(I18nService).lang;
  protected readonly t = pageCopy(RESOURCES_COPY);

  private readonly found = getHelpTopic(
    this.route.snapshot.paramMap.get('topic') ?? (this.route.snapshot.data['topic'] as string | undefined) ?? 'account',
  );

  readonly allTopics = computed(() => (this.lang() === 'km' ? HELP_TOPICS_KM : HELP_TOPICS));

  readonly topic = computed<HelpTopic>(() => {
    const id = this.found?.id ?? HELP_TOPICS[0].id;
    return this.allTopics().find((topic) => topic.id === id) ?? HELP_TOPICS[0];
  });

  readonly otherTopics = computed(() => {
    const currentId = this.topic().id;
    return this.allTopics().filter((t) => t.id !== currentId);
  });

  constructor() {
    if (!this.found) void this.router.navigate(['/help']);
    localizedSeo((lang) => {
      const id = this.found?.id ?? HELP_TOPICS[0].id;
      const topic = (lang === 'km' ? HELP_TOPICS_KM : HELP_TOPICS).find((item) => item.id === id) ?? HELP_TOPICS[0];
      return {
        title: `${topic.title} ${RESOURCES_COPY[lang].help.seoTopicSuffix}`,
        description: topic.overview,
        path: `/help/${topic.slug}`,
      };
    });
  }
}
