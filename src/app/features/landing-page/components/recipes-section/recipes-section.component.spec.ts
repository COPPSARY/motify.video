import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RecipesSectionComponent } from './recipes-section.component';
import { km } from '../../../../shared/i18n/messages.km';
import { en } from '../../../../shared/i18n/messages.en';

describe('RecipesSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesSectionComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows one card per recipe, each with its edit and a way into the editor', () => {
    const fixture = TestBed.createComponent(RecipesSectionComponent);
    fixture.detectChanges();
    const cards = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.recipes__card'));

    expect(cards.length).toBe(km.recipes.items.length);
    expect(cards.map((card) => card.querySelector('.recipes__title')?.textContent?.trim())).toEqual(km.recipes.items.map((item) => item.title));
    for (const card of cards) {
      expect(card.getAttribute('href')).toBe('/signup?returnUrl=%2Feditor');
      expect(card.querySelector('video')?.getAttribute('poster')).toMatch(/^\/assets\/recipes\/[a-z]+\.jpg\?v=\d+$/);
    }
  });

  it('lists the same recipes in both languages', () => {
    expect(km.recipes.items.map((item) => item.id)).toEqual(en.recipes.items.map((item) => item.id));
  });
});
