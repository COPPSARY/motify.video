import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { INITIAL_LANG } from '../../shared/i18n/i18n.service';
import { PartnersPageComponent } from './partners-page.component';
import { PARTNERS_COPY } from './partners-page.i18n';

describe('PartnersPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnersPageComponent],
      providers: [{ provide: INITIAL_LANG, useValue: 'km' }, provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  it('renders all partnership content with direct email copy actions', async () => {
    const fixture = TestBed.createComponent(PartnersPageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    const copy = PARTNERS_COPY.km;
    expect(text).toContain(copy.title);
    expect(text).toContain(copy.enterpriseTitle);
    expect(compiled.querySelector('a[href*="subject=Motify%20Enterprise%20for%20my%20startup"]')).not.toBeNull();
    expect(text).toContain(copy.generalTitle);
    expect(text).toContain('hello@motify.video');
    expect(text).toContain(copy.founderTitle);
    expect(text).toContain('sereyreaksa.prom@motify.video');
    for (const pillar of copy.pillars) expect(text).toContain(pillar.title);

    const main = compiled.querySelector('.partners');
    expect(main).not.toBeNull();

    const component = fixture.componentInstance;
    await component.copyEmail('hello@motify.video');
  });
});
