import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeroSectionComponent } from './hero-section.component';
import { km } from '../../../../shared/i18n/messages.km';

describe('HeroSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [provideRouter([])],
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
    expect(compiled.querySelector('textarea')).toBeNull();
    expect(compiled.querySelector('a.hero__cta')?.getAttribute('href')).toBe('/signup?returnUrl=%2Feditor');
  });

  it('is plain: no gradient backdrop and no example chips', () => {
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-aurora')).toBeNull();
    expect(compiled.querySelector('.hero__chip')).toBeNull();
  });

  it('says it adds captions, not only Khmer ones', () => {
    expect(km.hero.sub).not.toContain('អក្សររត់ខ្មែរ');
  });
});
