import { afterNextRender, ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../shared/services/seo.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { HeroReelComponent } from './components/hero-reel/hero-reel.component';
import { TrustStripComponent } from './components/trust-strip/trust-strip.component';
import { HighlightsCarouselComponent } from './components/highlights-carousel/highlights-carousel.component';
import { SolutionsSectionComponent } from './components/solutions-section/solutions-section.component';
import { FeatureBentoComponent } from './components/feature-bento/feature-bento.component';
import { TeamsSectionComponent } from './components/teams-section/teams-section.component';
import { ResourcesSectionComponent } from './components/resources-section/resources-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { LazyVideoDirective } from '../../shared/directives/lazy-video.directive';
import previews from '../templates/template-previews.generated.json';
import { LandingDemoStore } from './landing-demo';
import { LocalSectionComponent } from './components/local-section/local-section.component';
import { I18nService, type Localized } from '../../shared/i18n/i18n.service';
import { en } from '../../shared/i18n/messages.en';
import { km } from '../../shared/i18n/messages.km';

export interface FeaturedTemplate {
  readonly slug: string;
  readonly title: string;
  readonly video: string;
  /** CSS `aspect-ratio` of the preview. */
  readonly aspect: string;
}

export interface LandingFaq {
  readonly question: string;
  readonly answer: string;
}

const templatePreviews: readonly Pick<FeaturedTemplate, 'slug' | 'video'>[] = previews;

/**
 * A mix of formats from the template library. Titles and aspect ratios are a
 * light copy so the prompt library stays out of the landing bundle; the video
 * comes from the small previews file built from the backend. The spec checks
 * both against the library. Each card opens `/templates/:slug`.
 */
const featured = [
  { slug: 'moticrm-chaos-to-clarity', title: 'Customer Chaos to Clarity', aspect: '16 / 9' },
  { slug: 'kept-every-coin', title: 'Every Coin Has a Place', aspect: '9 / 16' },
  { slug: 'living-poster', title: 'Living Poster', aspect: '4 / 5' },
  { slug: 'tempo-feature-announcement', title: 'Introducing Auto-Schedule', aspect: '1 / 1' },
  { slug: 'codeloom-red-to-green', title: 'Red to Green', aspect: '16 / 9' },
  { slug: 'motiks-retro-editorial', title: 'Playful Retro Editorial', aspect: '4 / 5' },
  { slug: 'say-it-louder', title: 'Say It Louder', aspect: '9 / 16' },
  { slug: 'northwind-logo-reveal', title: 'Mark in Motion', aspect: '1 / 1' },
] as const;

const previewVideo = (slug: string) => templatePreviews.find((preview) => preview.slug === slug)?.video ?? '';

// A template the build could not read has no preview, so its card is left out.
export const FEATURED_TEMPLATES: readonly FeaturedTemplate[] = featured
  .map((template) => ({ ...template, video: previewVideo(template.slug) }))
  .filter((template) => template.video);

/** Rendered on the page and mirrored into FAQPage JSON-LD, so the two never drift. */
export const LANDING_FAQS: Localized<readonly LandingFaq[]> = { en: en.faq.items, km: km.faq.items };

/** The prerendered (Khmer) title; the English one replaces it when a visitor switches. */
export const LANDING_TITLE = km.seo.landingTitle;
const SITE = 'https://motify.video/';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    HeroReelComponent,
    TrustStripComponent,
    LocalSectionComponent,
    HighlightsCarouselComponent,
    SolutionsSectionComponent,
    FeatureBentoComponent,
    TeamsSectionComponent,
    ResourcesSectionComponent,
    FooterComponent,
    LazyVideoDirective,
    RouterLink,
  ],
  providers: [LandingDemoStore],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {
  readonly featuredTemplates = FEATURED_TEMPLATES;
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
              applicationSubCategory: 'AI video generator',
              operatingSystem: 'Web',
              url: SITE,
              inLanguage: ['km', 'en'],
              image: 'https://motify.video/social-preview.jpg?v=2',
              description,
              audience: { '@type': 'BusinessAudience', audienceType: 'Small and medium businesses, marketing teams, and agencies in Cambodia' },
              featureList: [
                'AI video generation from a text prompt, in Khmer or English',
                'Khmer on-screen text, captions, and voiceover',
                'Local styles: Khmer New Year, street food, Angkor tourism, cosmetics, clothing, food, real estate',
                'Vertical 9:16 export for TikTok and Facebook Reels, plus 4:5, 1:1, and 16:9',
                'Brand DNA: brand colors, type, logo, and voice applied automatically',
                'Refine videos by chatting',
                'AI video editor that cuts your own footage into promo videos (beta)',
                'PSD to Video: animate Photoshop designs layer by layer (beta)',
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
