import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LazyVideoDirective } from '../../../../shared/directives/lazy-video.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/** Finished edits that float, tilted, on either side of the headline. */
const FLOATS = [{ id: 'vlog' }, { id: 'launch' }, { id: 'paper' }, { id: 'promo' }] as const;

/**
 * The page's opening: the promise, one call to action, and the editor itself.
 * The editor is a still mock around a real edit: the chat that asked for it,
 * the cut playing in the preview, what was removed and added, and a timeline
 * whose playhead runs while the page is in view. All motion is CSS, and
 * reduced motion shows the finished state.
 */
@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LazyVideoDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  protected readonly m = inject(I18nService).m;
  protected readonly floats = FLOATS;
  protected readonly ruler = ['00:00', '00:05', '00:10', '00:15', '00:20', '00:25', '00:30'];
  /** Widths (%) of the caption blocks after the opening words, so the track reads as a full cut. */
  protected readonly moreWords = [7, 5, 9, 6, 8, 5, 7, 6, 9, 6, 8];
}
