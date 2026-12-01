import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { AuroraComponent } from '../../../../shared/components/aurora/aurora.component';
import { RouterLink } from '@angular/router';
import { LandingDemoStore } from '../../landing-demo';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/**
 * Splits a word into what a reader sees as letters. Khmer letters carry
 * vowels and subscripts that must stay with their base consonant, so this
 * splits by grapheme cluster where the browser can.
 */
export function splitLetters(word: string): string[] {
  const Segmenter = (Intl as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (!Segmenter) return [...word];
  return [...new Segmenter(undefined, { granularity: 'grapheme' }).segment(word)].map((part) => part.segment);
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AuroraComponent, RouterLink],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  /** Ink into the brand cobalt, so the hero glow carries the brand color. */
  readonly auroraColors = ['#081233', '#1f45b0', '#0b1f5c'];
  protected readonly m = inject(I18nService).m;
  /** The headline's key word assembles letter by letter, the page's one entrance moment. */
  readonly letters = computed(() => splitLetters(this.m().hero.word));
  protected readonly store = inject(LandingDemoStore);

  /** Position of the sliding indicator behind the active chip. */
  protected readonly pill = signal({ x: 0, w: 0 });
  private readonly chipRow = viewChild.required<ElementRef<HTMLElement>>('chipRow');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.placePill();
      const onResize = () => this.placePill();
      window.addEventListener('resize', onResize, { passive: true });
      // Web fonts change chip widths after first paint.
      document.fonts?.ready.then(() => this.placePill());
      destroyRef.onDestroy(() => window.removeEventListener('resize', onResize));
    });
  }

  choose(id: string, chip: HTMLElement): void {
    // The chips choose which example plays in the reel under the hero.
    this.store.select(id);
    // Measure the chip that was pressed, not whichever one still carries the class.
    this.placePill(chip);
    // On phones the chip row scrolls sideways; keep the chosen chip fully visible.
    chip.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }

  private placePill(chip?: HTMLElement): void {
    const index = this.store.demos().findIndex((demo) => demo.id === this.store.active().id);
    const target = chip ?? this.chipRow().nativeElement.querySelectorAll<HTMLElement>('.hero__chip')[index];
    if (target) this.pill.set({ x: target.offsetLeft, w: target.offsetWidth });
  }
}
