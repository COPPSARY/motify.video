import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeroSectionComponent } from './hero-section.component';
import { en } from '../../../../shared/i18n/messages.en';
import { km } from '../../../../shared/i18n/messages.km';
import { INITIAL_LANG } from '../../../../shared/i18n/i18n.service';

describe('HeroSectionComponent', () => {
  const render = async (lang: 'en' | 'km') => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [{ provide: INITIAL_LANG, useValue: lang }, provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('leads with one h1, a plain subhead, and a sign-up call to action', async () => {
    const compiled = await render('en');

    const headings = compiled.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(`${en.hero.title}${en.hero.dim}`.trim());
    expect(compiled.textContent).toContain(en.hero.sub);
    expect(compiled.querySelector('textarea')).toBeNull();
    expect(compiled.querySelector('a.hero__btn--primary')?.getAttribute('href')).toBe('/signup?returnUrl=%2Feditor');
    expect(compiled.querySelector('a.hero__btn--quiet')?.getAttribute('href')).toBe('#how');
  });

  it('shows the editor itself: chat, preview, what was done, and a timeline', async () => {
    const compiled = await render('en');

    expect(compiled.querySelector('.app[role="img"]')?.getAttribute('aria-label')).toBe(en.hero.app.aria);
    expect(compiled.querySelectorAll('.app__did li').length).toBe(en.hero.app.edits.length);
    expect(compiled.querySelector('.app__phone video')).not.toBeNull();
    expect(compiled.querySelectorAll('.tl__row').length).toBe(4);
  });

  it('follows the language on screen', async () => {
    const compiled = await render('km');
    expect(compiled.querySelector('h1')?.textContent).toContain(km.hero.dim);
    expect(compiled.textContent).toContain(km.platforms.label);
  });
});
