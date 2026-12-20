import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideFilm, LucideWandSparkles } from '@lucide/angular';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/**
 * What the editor does for you, as six plain panels with a line under each.
 * Each panel is a small picture of that moment in the editor, drawn in HTML
 * so it follows the language on screen.
 */
@Component({
  selector: 'app-feature-bento',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollRevealDirective, LucideFilm, LucideWandSparkles],
  templateUrl: './feature-bento.component.html',
  styleUrl: './feature-bento.component.css',
})
export class FeatureBentoComponent {
  protected readonly m = inject(I18nService).m;
}
