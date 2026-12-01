import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { ProductWindowComponent } from '../../shared/components/product-window/product-window.component';
import { I18nService } from '../../shared/i18n/i18n.service';
import { localizedSeo, pageCopy } from '../../shared/i18n/page-copy';
import { SOLUTION_PAGES } from './solution-page.data';
import { SOLUTION_PAGES_KM } from './solution-page.data.km';

const SOLUTION_CHROME = {
  en: {
    home: 'Home',
    beta: 'Beta',
    create: 'Make a video',
    pricing: 'See pricing',
    previewAria: 'How Motify works',
    refine: 'Ask Tiffy to change something…',
    whyAria: 'Why Motify',
    benefitsAria: 'What you get',
    how: 'How it works',
    can: 'What it can do',
    madeFor: 'Good for',
    faq: 'Questions',
    more: 'Other ways to make video',
    ctaTitle: 'Got something to post?',
    ctaBody: 'Start free. No card needed.',
    ctaButton: 'Start free',
  },
  km: {
    home: 'ទំព័រដើម',
    beta: 'បេតា',
    create: 'ធ្វើវីដេអូ',
    pricing: 'មើលតម្លៃ',
    previewAria: 'របៀបដែល Motify ដំណើរការ',
    refine: 'សុំ Tiffy កែអ្វីមួយ…',
    whyAria: 'ហេតុអ្វីប្រើ Motify',
    benefitsAria: 'អ្វីដែលអ្នកទទួលបាន',
    how: 'របៀបដំណើរការ',
    can: 'អ្វីដែលវាធ្វើបាន',
    madeFor: 'សមសម្រាប់',
    faq: 'សំណួរ',
    more: 'វិធីផ្សេងទៀតដើម្បីធ្វើវីដេអូ',
    ctaTitle: 'មានអ្វីចង់ផុសមែនទេ?',
    ctaBody: 'ចាប់ផ្តើមឥតគិតថ្លៃ។ មិនត្រូវការកាត។',
    ctaButton: 'ចាប់ផ្តើមឥតគិតថ្លៃ',
  },
};

@Component({
  selector: 'app-solution-page',
  standalone: true,
  imports: [RouterLink, NavbarComponent, FooterComponent, ProductWindowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './solution-page.component.html',
  styleUrl: './solution-page.component.css',
})
export class SolutionPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly key = (this.route.snapshot.data['solution'] as string) in SOLUTION_PAGES
    ? (this.route.snapshot.data['solution'] as string)
    : 'motion-graphics';
  private readonly lang = inject(I18nService).lang;
  private readonly pages = computed(() => (this.lang() === 'km' ? SOLUTION_PAGES_KM : SOLUTION_PAGES));
  readonly pageSignal = computed(() => this.pages()[this.key]);
  readonly relatedSignal = computed(() => Object.entries(this.pages()).filter(([key]) => key !== this.key).map(([, page]) => page));
  protected readonly c = pageCopy(SOLUTION_CHROME);
  readonly shots = SOLUTION_PAGES[this.key].shot ? [SOLUTION_PAGES[this.key].shot!] : [];

  /** The page in the current language. */
  get page() {
    return this.pageSignal();
  }

  get related() {
    return this.relatedSignal();
  }

  constructor() {
    localizedSeo((lang) => {
      const page = (lang === 'km' ? SOLUTION_PAGES_KM : SOLUTION_PAGES)[this.key];
      return {
        title: page.title,
        description: page.description,
        path: `/${page.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: page.heading,
              inLanguage: lang,
              url: `https://motify.video/${page.slug}`,
              description: page.description,
            },
            {
              '@type': 'SoftwareApplication',
              name: 'Motify',
              applicationCategory: 'MultimediaApplication',
              operatingSystem: 'Web',
              url: 'https://motify.video/',
              description: page.promise,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ],
        },
      };
    });
  }
}
