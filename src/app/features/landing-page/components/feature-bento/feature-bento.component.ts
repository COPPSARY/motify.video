import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LucideFilm } from '@lucide/angular';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/** The four things the editor does for you, in the order they happen. */
const ITEMS = ['transcript', 'captions', 'khmer', 'broll'] as const;

/**
 * What the editor does for you, one thing at a time: a numbered list on the
 * left, and on the right a large picture of the chosen one, drawn in HTML so
 * it follows the language on screen.
 *
 * On wide screens the section pins while the page scrolls through it, and the
 * scroll picks the feature, a quarter of the track each. Clicking a row scrolls
 * to its quarter. Where the track is not pinned (narrow or short screens, see
 * the CSS) the rows are plain buttons.
 */
@Component({
  selector: 'app-feature-bento',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideFilm],
  templateUrl: './feature-bento.component.html',
  styleUrl: './feature-bento.component.css',
})
export class FeatureBentoComponent {
  protected readonly m = inject(I18nService).m;
  protected readonly items = ITEMS;
  protected readonly active = signal(0);
  /** How far through the active feature's quarter the scroll is, 0 to 1. */
  protected readonly step = signal(0);

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly pin = viewChild.required<ElementRef<HTMLElement>>('pin');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let frame = 0;
      const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          this.follow();
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      this.follow();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }

  protected choose(index: number): void {
    const range = this.range();
    if (!range) {
      this.active.set(index);
      return;
    }
    // Into the middle of that feature's quarter, so it settles on it.
    const at = range.top + ((index + 0.35) / ITEMS.length) * range.span;
    window.scrollTo({ top: at, behavior: 'smooth' });
  }

  /** The track's scroll range in page pixels, or null where it is not pinned. */
  private range(): { top: number; span: number; offset: number } | null {
    const track = this.track().nativeElement;
    const pin = this.pin().nativeElement;
    if (getComputedStyle(pin).position !== 'sticky') return null;
    const offset = parseFloat(getComputedStyle(pin).top) || 0;
    const span = track.offsetHeight - pin.offsetHeight;
    if (span <= 0) return null;
    const top = track.getBoundingClientRect().top + window.scrollY - offset;
    return { top, span, offset };
  }

  private follow(): void {
    const range = this.range();
    if (!range) {
      this.step.set(0);
      return;
    }
    const progress = Math.min(1, Math.max(0, (window.scrollY - range.top) / range.span));
    const exact = progress * ITEMS.length;
    const index = Math.min(ITEMS.length - 1, Math.floor(exact));
    if (index !== this.active()) this.active.set(index);
    this.step.set(Math.min(1, exact - index));
  }
}
