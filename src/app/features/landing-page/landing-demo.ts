import { computed, inject, Injectable, signal } from '@angular/core';
import { I18nService } from '../../shared/i18n/i18n.service';
import type { Messages } from '../../shared/i18n/messages.en';

export type LandingDemoId = keyof Messages['demos'];

export interface LandingDemoMedia {
  readonly id: LandingDemoId;
  /** A real video made with Motify, shown in the reel under the hero. */
  readonly video: string;
  readonly poster: string;
}

export interface LandingDemo extends LandingDemoMedia {
  /** Chip label in the hero. */
  readonly label: string;
  /** Typed into the prompt box when the chip is chosen; sendable as is. */
  readonly prompt: string;
  readonly caption: string;
}

/** The hero's examples, a product ad first: what most businesses come to make. Words are in the messages. */
export const LANDING_DEMOS: readonly LandingDemoMedia[] = [
  {
    id: 'ad',
    video: 'assets/showcase/motiks-spicy-curls.webm',
    poster: 'assets/showcase/posters/motiks-spicy-curls.jpg',
  },
  {
    id: 'launch',
    video: 'assets/showcase/tobsar-product-launch.webm',
    poster: 'assets/showcase/posters/tobsar-product-launch.jpg',
  },
  {
    id: 'demo',
    video: 'assets/showcase/morakot-cbs-walkthrough.webm',
    poster: 'assets/showcase/posters/morakot-cbs-walkthrough.jpg',
  },
  {
    id: 'motion',
    video: 'assets/showcase/paper-moon.webm',
    poster: 'assets/showcase/posters/paper-moon.jpg',
  },
];

/** Which demo the hero chips have chosen; the reel under the hero plays it. */
@Injectable()
export class LandingDemoStore {
  private readonly i18n = inject(I18nService);
  private readonly activeId = signal<LandingDemoId>(LANDING_DEMOS[0].id);

  /** The demos in the current language. */
  readonly demos = computed<readonly LandingDemo[]>(() =>
    LANDING_DEMOS.map((demo) => ({ ...demo, ...this.i18n.m().demos[demo.id] })),
  );
  readonly active = computed(() => this.demos().find((demo) => demo.id === this.activeId()) ?? this.demos()[0]);

  select(id: string): LandingDemo {
    const known = LANDING_DEMOS.find((demo) => demo.id === id);
    this.activeId.set(known?.id ?? LANDING_DEMOS[0].id);
    return this.active();
  }
}
