import { TestBed } from '@angular/core/testing';
import { StepsSectionComponent } from './steps-section.component';
import { km } from '../../../../shared/i18n/messages.km';
import { en } from '../../../../shared/i18n/messages.en';

describe('StepsSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [StepsSectionComponent] }).compileComponents();
  });

  it('walks through three steps, each with its own little scene', () => {
    const fixture = TestBed.createComponent(StepsSectionComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const steps = Array.from(element.querySelectorAll('.steps__list > li'));

    expect(steps.length).toBe(3);
    expect(steps.map((step) => step.querySelector('h3')?.textContent?.trim())).toEqual(km.steps.items.map((item) => item.title));
    for (const step of steps) expect(step.querySelector('.steps__stage')?.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelector('.drop__prompt')?.textContent?.trim()).toBe(km.steps.prompt);
    expect(element.querySelectorAll('.post__chip').length).toBe(km.steps.platforms.length);
  });

  it('has the same shape in both languages', () => {
    expect(km.steps.items.length).toBe(en.steps.items.length);
    expect(km.steps.caption.length).toBe(en.steps.caption.length);
  });
});
