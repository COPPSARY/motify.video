import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LazyVideoDirective } from '../../../../shared/directives/lazy-video.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';
import { editorReturnPath } from '../../../../shared/config/runtime-config';

/** The editor's left rail, drawn as in the app. */
const RAIL = [
  { id: 'selected', icon: 'M3 4.5h6m3 0h1M3 8h2m3 0h5M3 11.5h7M10.5 3v3M6.5 6.5v3' },
  { id: 'clips', icon: 'M3 3h10v10H3zM3 6h10M3 10h10M6 3v10M10 3v10' },
  { id: 'text', icon: 'M3.5 3.5h9M8 3.5v9' },
  { id: 'audio', icon: 'M6 11.5V3.5l7-1.5v8M6 11.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm7-1.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z' },
] as const;

/** The clips in the mock's bin: raw stock frames stand in for someone's footage. */
const BIN = [
  { id: 'talk-man', name: 'intro.mov', length: '0:14' },
  { id: 'selfie', name: 'take-2.mov', length: '0:18' },
  { id: 'barista', name: 'cafe.mov', length: '0:22' },
  { id: 'street', name: 'street.mov', length: '0:16' },
] as const;

/**
 * The page's opening: the promise, the same composer as the app's home, and
 * the editor itself. What someone types goes through sign-up to the app's
 * home composer, where it waits unsent; nothing is generated for them.
 * The editor is a still mock drawn like the real one. All motion is CSS, and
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
  private readonly router = inject(Router);
  protected readonly m = inject(I18nService).m;
  protected readonly rail = RAIL;
  protected readonly bin = BIN;
  protected readonly prompt = signal('');
  protected readonly ruler = ['0:00', '0:05', '0:10', '0:15', '0:20', '0:25', '0:30'];
  /** Widths (%) of the caption blocks after the opening words, so the track reads as a full cut. */
  protected readonly moreWords = [7, 5, 9, 6, 8, 5, 7, 6, 9, 6, 8];

  /** Enter sends; Shift+Enter makes a new line. */
  protected enter(event: Event): void {
    if ((event as KeyboardEvent).shiftKey) return;
    this.start(event);
  }

  protected start(event: Event): void {
    event.preventDefault();
    void this.router.navigate(['/signup'], {
      queryParams: { returnUrl: editorReturnPath(this.prompt()) },
    });
  }
}
