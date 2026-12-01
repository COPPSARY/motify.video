import { fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeroSectionComponent } from './hero-section.component';
import { LANDING_DEMOS, LandingDemoStore } from '../../landing-demo';
import { km } from '../../../../shared/i18n/messages.km';

describe('HeroSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [provideRouter([]), LandingDemoStore],
    }).compileComponents();
  });

  it('leads with one h1, a subhead, and a sign-up call to action instead of a prompt box', () => {
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const headings = compiled.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(`${km.hero.lead}${km.hero.word}${km.hero.rest} ${km.hero.dim}`);
    expect(compiled.textContent).toContain(km.hero.sub);
    expect(compiled.querySelector('app-aurora')).not.toBeNull();
    expect(compiled.querySelector('textarea')).toBeNull();
    expect(compiled.querySelector('a.hero__cta')?.getAttribute('href')).toBe('/signup?returnUrl=%2Feditor');
  });

  it('offers one chip per example, with the first one pressed', () => {
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    const chips = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.hero__chip'));

    expect(chips.map((chip) => chip.textContent?.trim())).toEqual(LANDING_DEMOS.map((demo) => km.demos[demo.id].label));
    expect(chips.map((chip) => chip.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false', 'false']);
  });

  it('choosing a chip selects the example the reel plays', fakeAsync(() => {
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    // The second example, so choosing it changes the selection. Khmer is the default language.
    const ad = km.demos.launch;

    Array.from(element.querySelectorAll<HTMLButtonElement>('.hero__chip'))
      .find((chip) => chip.textContent?.trim() === ad.label)!
      .click();
    tick(3000);
    flush();
    fixture.detectChanges();
    tick();

    expect(TestBed.inject(LandingDemoStore).active().id).toBe('launch');
    expect(element.querySelector('.hero__chip.is-active')?.textContent?.trim()).toBe(ad.label);
  }));
});
