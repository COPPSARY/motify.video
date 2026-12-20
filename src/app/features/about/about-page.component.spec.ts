import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { INITIAL_LANG } from '../../shared/i18n/i18n.service';
import { AboutPageComponent } from './about-page.component';
import { ABOUT_COPY } from './about-page.i18n';

describe('AboutPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPageComponent],
      providers: [{ provide: INITIAL_LANG, useValue: 'km' }, provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  it('renders who Motify is and what people make with it, in Khmer when Khmer is chosen', () => {
    const fixture = TestBed.createComponent(AboutPageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    const copy = ABOUT_COPY.km;
    expect(text).toContain(copy.title);
    expect(text).toContain(copy.heroA);
    for (const use of copy.uses) expect(text).toContain(use.strong);
    expect(text).toContain(copy.aiNote);
    expect(text).toContain(copy.understandingTitle);
    expect(text).toContain(copy.missionCta);
    expect(compiled.querySelectorAll('.about__uses-grid li').length).toBe(4);
    expect(compiled.querySelector<HTMLAnchorElement>('.about__button')?.textContent).toContain(ABOUT_COPY.km.tryIt);
    expect(text).not.toContain('—');
  });

  it('links the CTA to login with the editor return path', () => {
    const fixture = TestBed.createComponent(AboutPageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLAnchorElement>('.about__button');
    expect(button?.getAttribute('href')).toBe('/login?returnUrl=%2Feditor');
  });

  it('renders the COPPSARY team and all six member avatars', () => {
    const fixture = TestBed.createComponent(AboutPageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(ABOUT_COPY.km.teamTitle);
    expect(compiled.querySelectorAll('.about__team-member').length).toBe(6);
  });
});
