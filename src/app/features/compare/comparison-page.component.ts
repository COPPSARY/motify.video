import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { COMPARISON_PAGES } from './comparison-page.data';
import { COMPARISON_PAGES_KM } from './comparison-page.data.km';

const COMPARE_CHROME = {
  en: {
    home: 'Home', compare: 'Compare', eyebrow: 'Side by side', tryIt: 'Try Motify', pricing: 'See pricing',
    short: 'Short answer', choicesAria: 'Which one should I pick?', chooseMotify: 'Pick Motify when', choose: 'Pick', when: 'when',
    glance: 'At a glance', table: 'How they work', decision: 'Question', bottom: 'Bottom line',
    explore: 'Look around', moreTitle: 'See what Motify makes',
    editor: 'AI video editor', motion: 'AI motion graphics', product: 'AI product videos',
    ctaNote: 'Start free. No card needed.', ctaTitle: 'Make a video you can keep changing.', ctaButton: 'Start free',
  },
  km: {
    home: 'ទំព័រដើម', compare: 'ប្រៀបធៀប', eyebrow: 'ប្រៀបធៀបគ្នា', tryIt: 'សាកប្រើ Motify', pricing: 'មើលតម្លៃ',
    short: 'ចម្លើយខ្លី', choicesAria: 'តើខ្ញុំគួរជ្រើសមួយណា?', chooseMotify: 'ជ្រើស Motify ពេល', choose: 'ជ្រើស', when: 'ពេល',
    glance: 'មើលរហ័ស', table: 'របៀបដែលវាធ្វើការ', decision: 'សំណួរ', bottom: 'សរុបមក',
    explore: 'មើលបន្ថែម', moreTitle: 'មើលថា Motify ធ្វើអ្វីបាន',
    editor: 'កាត់តវីដេអូដោយ AI', motion: 'ក្រាហ្វិកចលនាដោយ AI', product: 'វីដេអូផលិតផលដោយ AI',
    ctaNote: 'ចាប់ផ្តើមឥតគិតថ្លៃ។ មិនត្រូវការកាត។', ctaTitle: 'ធ្វើវីដេអូដែលអ្នកកែបានរហូត។', ctaButton: 'ចាប់ផ្តើមឥតគិតថ្លៃ',
  },
};

@Component({
  selector: 'app-comparison-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './comparison-page.component.html',
  styleUrl: './comparison-page.component.css',
})
export class ComparisonPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly key = (this.route.snapshot.data['comparison'] as string) in COMPARISON_PAGES
    ? (this.route.snapshot.data['comparison'] as string)
    : 'after-effects';
  private readonly lang = inject(I18nService).lang;
  private readonly current = computed(() => (this.lang() === 'km' ? COMPARISON_PAGES_KM : COMPARISON_PAGES)[this.key]);
  protected readonly c = pageCopy(COMPARE_CHROME);

  /** The page in the current language. */
  get page() {
    return this.current();
  }

  constructor() {
    localizedSeo((lang) => {
      const page = (lang === 'km' ? COMPARISON_PAGES_KM : COMPARISON_PAGES)[this.key];
      return {
        title: page.title,
        description: page.description,
        path: `/compare/${page.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: page.heading,
          inLanguage: lang,
          url: `https://motify.video/compare/${page.slug}`,
          description: page.description,
          about: [
            { '@type': 'SoftwareApplication', name: 'Motify', url: 'https://motify.video/' },
            { '@type': 'Thing', name: page.alternativeName },
          ],
        },
      };
    });
  }
}
