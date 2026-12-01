import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '../../../../shared/i18n/i18n.service';
import { RouterLink } from '@angular/router';
import { ProductWindowComponent } from '../../../../shared/components/product-window/product-window.component';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import {
  MOTION_GRAPHICS_SHOT,
  type ProductShot,
  PSD_TO_VIDEO_SHOT,
  VIDEO_EDITOR_SHOT,
} from '../../../../shared/data/product-shots';

export interface SolutionFeature {
  readonly title: string;
  readonly body: string;
}

export interface LandingSolutionMedia {
  readonly id: 'motion-graphics' | 'video-editor' | 'psd-to-video';
  readonly beta: boolean;
  /** The solution page that explains the feature in depth. */
  readonly link: string;
  readonly accent: string;
  readonly shot: ProductShot;
}

export interface LandingSolution extends LandingSolutionMedia {
  readonly name: string;
  readonly title: string;
  /** Follows the product name in the paragraph beside the title. */
  readonly body: string;
  readonly features: readonly SolutionFeature[];
  readonly cta: string;
  readonly linkLabel: string;
}

/** Motify's three products, in the order a new visitor meets them. Screenshots are the real editor; words are in the messages. */
export const LANDING_SOLUTIONS: readonly LandingSolutionMedia[] = [
  { id: 'motion-graphics', beta: false, link: '/ai-motion-graphics-generator', accent: '#2758e6', shot: MOTION_GRAPHICS_SHOT },
  { id: 'video-editor', beta: true, link: '/ai-video-editor', accent: '#e8a317', shot: VIDEO_EDITOR_SHOT },
  { id: 'psd-to-video', beta: true, link: '/psd-to-video', accent: '#8b5cf6', shot: PSD_TO_VIDEO_SHOT },
];

/**
 * Motify's three solutions, stacked: each is a block with a statement title, a
 * short paragraph, the real editor, and three features in a row. Everything is
 * visible as you scroll; nothing has to be clicked open.
 */
@Component({
  selector: 'app-solutions-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductWindowComponent, ScrollRevealDirective],
  templateUrl: './solutions-section.component.html',
  styleUrl: './solutions-section.component.css',
})
export class SolutionsSectionComponent {
  protected readonly m = inject(I18nService).m;
  readonly solutions = computed<readonly LandingSolution[]>(() =>
    LANDING_SOLUTIONS.map((item) => ({ ...item, ...this.m().solutions.items[item.id] })),
  );

}
