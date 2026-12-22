import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LazyVideoDirective } from '../../../../shared/directives/lazy-video.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';
import { WaitlistFormComponent } from '../../../../shared/components/waitlist-form/waitlist-form.component';

/** The editor's left rail, drawn as in the app. */
const RAIL = [
  { id: 'clips', icon: 'M3 3h10v10H3zM3 6h10M3 10h10M6 3v10M10 3v10' },
  { id: 'text', icon: 'M3.5 3.5h9M8 3.5v9' },
  { id: 'audio', icon: 'M6 11.5V3.5l7-1.5v8M6 11.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm7-1.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z' },
  { id: 'settings', icon: 'M2.5 4.5h6m3 0h2M2.5 11.5h2m3 0h6M10 3v3M5.5 10v3' },
] as const;

/** The clips in the mock's media library: raw stock frames stand in for someone's footage. */
const BIN = [
  { id: 'talk-man', name: 'intro.mov', length: '0:14' },
  { id: 'selfie', name: 'take-2.mov', length: '0:18' },
  { id: 'barista', name: 'cafe.mov', length: '0:22' },
  { id: 'street', name: 'street.mov', length: '0:16' },
  { id: 'coffee', name: 'coffee.jpg', length: '0:03' },
  { id: 'market', name: 'market.mov', length: '0:09' },
] as const;

/** The selected clip's motion, as the properties panel shows it; Scale is being keyframed. */
const PROP_ROWS = [
  { id: 'x', value: '0', fill: 50, keyed: false },
  { id: 'y', value: '-4', fill: 46, keyed: false },
  { id: 'scale', value: '115%', fill: 62, keyed: true },
  { id: 'rotate', value: '0°', fill: 50, keyed: false },
  { id: 'opacity', value: '100', fill: 100, keyed: false },
] as const;

/**
 * The page's opening: the problem it solves, the waitlist form, why to join
 * now, and a first look at the editor. The editor is a still mock drawn like
 * the real one: a clip selected, its keyframes, and Edit with AI over it. All motion is CSS, and reduced motion shows the finished state.
 */
@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LazyVideoDirective, WaitlistFormComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  protected readonly m = inject(I18nService).m;
  protected readonly rail = RAIL;
  protected readonly bin = BIN;
  protected readonly propRows = PROP_ROWS;
  protected readonly ruler = ['0:00', '0:05', '0:10', '0:15', '0:20', '0:25', '0:30'];
  /** Widths (%) of the caption blocks after the opening words, so the track reads as a full cut. */
  protected readonly moreWords = [7, 5, 9, 6, 8, 5, 7, 6, 9, 6, 8];
}
