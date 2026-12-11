import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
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
  imports: [RouterLink],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  protected readonly m = inject(I18nService).m;
  /** The headline's key word assembles letter by letter, the page's one entrance moment. */
  readonly letters = computed(() => splitLetters(this.m().hero.word));
}
