import { afterNextRender, ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../shared/services/seo.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { RecipesSectionComponent } from './components/recipes-section/recipes-section.component';
import { StepsSectionComponent } from './components/steps-section/steps-section.component';
import { FeatureBentoComponent } from './components/feature-bento/feature-bento.component';
import { FooterComponent } from './components/footer/footer.component';
import { I18nService, type Localized } from '../../shared/i18n/i18n.service';
import { en } from '../../shared/i18n/messages.en';
import { km } from '../../shared/i18n/messages.km';

export interface LandingFaq {
  readonly question: string;
  readonly answer: string;
}

/** Rendered on the page and mirrored into FAQPage JSON-LD, so the two never drift. */
export const LANDING_FAQS: Localized<readonly LandingFaq[]> = { en: en.faq.items, km: km.faq.items };

/** The prerendered (English) title; the Khmer one replaces it when a visitor switches. */
export const LANDING_TITLE = en.seo.landingTitle;
const SITE = 'https://motify.video/';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    RecipesSectionComponent,
    StepsSectionComponent,
    FeatureBentoComponent,
    FooterComponent,
    RouterLink,
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {
  private readonly i18n = inject(I18nService);
  protected readonly m = this.i18n.m;

  constructor() {
    const seo = inject(SeoService);
    // Title, description, and FAQ schema follow the language on screen.
    effect(() => {
      const lang = this.i18n.lang();
      const messages = this.m();
      const description = messages.seo.landingDescription;
      seo.apply({
        title: messages.seo.landingTitle,
        description,
        path: '/',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: 'Motify',
              applicationCategory: 'MultimediaApplication',
              applicationSubCategory: 'AI video editor',
              operatingSystem: 'Web',
              url: SITE,
              inLanguage: ['en', 'km'],
              image: 'https://motify.video/social-preview.jpg?v=2',
              description,
              featureList: [
                'AI video editor that turns phone footage into finished short videos',
                'Removes pauses, filler words and retakes, cutting between words',
                'Word-by-word captions in English, Khmer, or both',
                'B-roll, titles and transitions placed by editing recipes',
                'Edit by chatting, or by hand on the timeline',
                'Vertical 1080×1920 MP4 export for TikTok, Instagram Reels, YouTube Shorts and Facebook',
              ],
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              creator: {
                '@type': 'Organization',
                name: 'Motify',
                url: 'https://motify.video/',
                sameAs: [
                  'https://www.linkedin.com/company/motifyai/',
                  'https://facebook.com/motify.video/',
                  'https://www.tiktok.com/@motify855',
                ],
              },
            },
            {
              '@type': 'FAQPage',
              inLanguage: lang,
              mainEntity: LANDING_FAQS[lang].map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ],
        },
      });
    });

    afterNextRender(() => {
      // Do not restore an old anchor position when the landing page is refreshed.
      if (window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }
}
