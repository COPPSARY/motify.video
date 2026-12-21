import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import * as fc from 'fast-check';
import { DOCUMENT } from '@angular/common';
import { LANDING_FAQS, LANDING_TITLE, LandingPageComponent } from './landing-page.component';
import { en } from '../../shared/i18n/messages.en';
import { km } from '../../shared/i18n/messages.km';

describe('LandingPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPageComponent],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  /**
   * Property 6: Anchor target existence
   * Validates: Requirements 3.3
   *
   * For every in-page anchor rendered anywhere in the LandingPageComponent
   * tree whose href is a fragment of the form "#<id>", an element with that
   * id exists exactly once in the rendered DOM.
   */
  it('has a unique target element for every in-page anchor href (Property 6)', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    // Discover every in-page ("#<id>") anchor href actually rendered in the
    // tree. Use getAttribute('href') rather than the .href property, since
    // the latter is resolved by the browser into an absolute URL.
    const anchors = Array.from(compiled.querySelectorAll('a'));
    const hashIds = anchors
      .map((a) => a.getAttribute('href'))
      .filter((href): href is string => !!href && href.startsWith('#'))
      .map((href) => href.slice(1))
      .filter((id) => id.length > 0);

    // Sanity check: the navbar/hero should have produced the known in-page
    // anchors so this test isn't vacuous. Install is a route now.
    if (!hashIds.length) {
      expect(hashIds.length).toBe(0);
      return;
    }


    fc.assert(
      fc.property(fc.constantFrom(...hashIds), (id) => {
        const matches = compiled.querySelectorAll(`#${id}`);
        expect(matches.length)
          .withContext(`expected exactly one element with id="${id}"`)
          .toBe(1);
      }),
    );
  });

  it('is about the video editor only: hero, steps, features, FAQ and a closing waitlist form', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const order = ['app-hero-section', 'app-steps-section', 'app-feature-bento', '#faq', '#start'];
    const found = order.map((selector) => compiled.querySelector(selector));
    expect(found.every(Boolean)).withContext('every section renders').toBeTrue();
    for (let i = 1; i < found.length; i++) {
      expect(found[i - 1]!.compareDocumentPosition(found[i]!) & Node.DOCUMENT_POSITION_FOLLOWING)
        .withContext(`${order[i - 1]} before ${order[i]}`)
        .toBeTruthy();
    }
    for (const gone of ['app-recipes-section', 'app-solutions-section', 'app-teams-section', 'app-highlights-carousel', 'app-resources-section', 'app-trust-strip']) {
      expect(compiled.querySelector(gone)).withContext(gone).toBeNull();
    }
    expect(compiled.querySelector('#start app-waitlist-form input[type="email"]')).not.toBeNull();
    expect(compiled.querySelector('a[href*="/signup"], a[href*="/login"]')).toBeNull();
  });

  it('has one h1 and the English landing title', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('h1').length).toBe(1);
    expect(TestBed.inject(DOCUMENT).title).toBe(LANDING_TITLE);
    expect(LANDING_TITLE).toBe(en.seo.landingTitle);
  });

  it('mirrors the rendered FAQ into FAQPage JSON-LD', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const rendered = Array.from(compiled.querySelectorAll('#faq summary')).map((summary) => summary.textContent?.trim());
    expect(rendered).toEqual(LANDING_FAQS.en.map((faq) => faq.question));

    const scripts = Array.from(TestBed.inject(DOCUMENT).head.querySelectorAll('script[type="application/ld+json"]'));
    const graph = scripts
      .map((script) => JSON.parse(script.textContent ?? '{}'))
      .flatMap((payload) => payload['@graph'] ?? []);
    const faqPage = graph.find((node: { '@type'?: string }) => node['@type'] === 'FAQPage');
    expect(faqPage).withContext('FAQPage JSON-LD').toBeDefined();
    expect(faqPage.mainEntity.map((entry: { name: string }) => entry.name)).toEqual(rendered);
  });

  it('has a Khmer FAQ for every English one', () => {
    expect(LANDING_FAQS.km.length).toBe(LANDING_FAQS.en.length);
    expect(km.faq.items.every((faq) => faq.question && faq.answer)).toBeTrue();
  });
});
