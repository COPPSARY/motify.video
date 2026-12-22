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

  it('leads with one h1, a plain subhead, and the waitlist form', async () => {
    const compiled = await render('en');

    const headings = compiled.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(`${en.hero.title}${en.hero.dim}`.trim());
    expect(compiled.textContent).toContain(en.hero.sub);
    const email = compiled.querySelector<HTMLInputElement>('#waitlist input[type="email"]');
    expect(email?.getAttribute('placeholder')).toBe(en.waitlist.placeholder);
    expect(compiled.querySelector('#waitlist button[type="submit"]')?.textContent?.trim()).toBe(en.waitlist.join);
    expect(compiled.querySelector('.hero__scene')?.getAttribute('alt')).toBe('');
  });

  it('sends nobody to sign-up or the app', async () => {
    const compiled = await render('en');
    expect(compiled.querySelector('a[href*="/signup"], a[href*="/login"], a[href*="/editor"]')).toBeNull();
  });

  it('shows the editor as it looks: media, preview, a keyframed clip, Edit with AI and the timeline', async () => {
    const compiled = await render('en');

    expect(compiled.querySelector('.app[role="img"]')?.getAttribute('aria-label')).toBe(en.hero.app.aria);
    expect(compiled.querySelectorAll('.bin__clip').length).toBe(6);
    expect(compiled.querySelector('.app__phone video')).not.toBeNull();
    expect(compiled.querySelectorAll('.prop').length).toBe(5);
    expect(compiled.querySelector('.prop--keyed .prop__name')?.textContent).toBe(en.hero.app.props.rows['scale']);
    expect(compiled.querySelector('.ask__head')?.textContent).toContain(en.hero.app.ai.title);
    expect(compiled.querySelectorAll('.tl__row').length).toBe(4);
    expect(compiled.querySelectorAll('.clip.is-on .key').length).toBe(3);
  });

  it('follows the language on screen', async () => {
    const compiled = await render('km');
    expect(compiled.querySelector('h1')?.textContent).toContain(km.hero.dim);
    expect(compiled.textContent).toContain(km.platforms.label);
  });
});
