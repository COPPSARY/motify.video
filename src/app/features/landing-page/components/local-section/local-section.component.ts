import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LazyVideoDirective } from '../../../../shared/directives/lazy-video.directive';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';

@Component({
  selector: 'app-local-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LazyVideoDirective, ScrollRevealDirective],
  template: `
    <section id="cambodia" class="local" aria-labelledby="local-title">
      <header class="local__intro">
        <p class="local__eyebrow"><img class="local__flag" src="/assets/cambodia-flag.png" alt="" width="559" height="357" />{{ m().local.eyebrow }}</p>
        <h2 id="local-title" class="lp-title">{{ m().local.title }}<span class="lp-dim">{{ m().local.dim }}</span></h2>
        <p class="local__lead">{{ m().local.lead }}</p>
      </header>

      <ul class="local__points">
        @for (point of m().local.points; track $index; let i = $index) {
          <li [appScrollReveal]="i * 80">
            <span class="local__icon" aria-hidden="true">
              @switch (i) {
                @case (0) { <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h7" /><path d="m15 15 2.5 5 2.5-5m-4.2 3h3.4" /></svg> }
                @case (1) { <svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg> }
                @default { <svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M10 18.5h4" /></svg> }
              }
            </span>
            <h3>{{ point.title }}</h3>
            <p>{{ point.body }}</p>
          </li>
        }
      </ul>

      <div class="local__films" aria-labelledby="local-films-title">
        <header class="local__films-intro">
          <h3 id="local-films-title">{{ m().local.films.title }}</h3>
          <p>{{ m().local.films.lead }}</p>
        </header>
        <ul class="local__reel">
          @for (film of films; track film.slug; let i = $index) {
            <li [appScrollReveal]="i * 90">
              <figure>
                <div class="local__frame">
                  <video
                    [appLazyVideo]="'assets/showcase/' + film.slug + '.webm'"
                    [poster]="'assets/showcase/posters/' + film.slug + '.jpg'"
                    aria-hidden="true"
                    muted
                    [muted]="true"
                    [volume]="0"
                    loop
                    playsinline
                  ></video>
                </div>
                <figcaption>
                  <strong>{{ m().local.films.items[i].title }}</strong>
                  <span>{{ m().local.films.items[i].note }}</span>
                </figcaption>
              </figure>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .local {
      width: min(78rem, calc(100% - 3rem));
      margin: 0 auto;
      padding-top: var(--motify-section-pad);
    }

    .local__intro {
      display: grid;
      gap: 1.25rem;
      max-width: 52rem;
      margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
    }

    .local__eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      margin: 0;
      color: var(--motify-text-quiet);
      font-size: clamp(1.1rem, 1.6vw, 1.35rem);
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    /* Cambodia's flag, as a chip beside the eyebrow. */
    .local__flag {
      display: block;
      width: clamp(2.8rem, 4vw, 3.6rem);
      height: auto;
      aspect-ratio: 559 / 357;
      border-radius: 4px;
      object-fit: cover;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
    }

    .local__lead {
      margin: 0;
      max-width: 44rem;
      color: var(--motify-text-quiet);
      font-size: clamp(1.02rem, 1.4vw, 1.15rem);
      line-height: 1.7;
    }

    .local__points {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
      margin: 0 0 clamp(3rem, 6vw, 4.5rem);
      padding: 0;
      list-style: none;
    }

    .local__points li {
      padding: 1.4rem;
      border: 1px solid var(--motify-border);
      border-radius: var(--motify-radius-lg, 1rem);
      background: var(--motify-surface, rgba(255, 255, 255, 0.02));
    }

    .local__icon {
      display: grid;
      place-items: center;
      width: 2.4rem;
      height: 2.4rem;
      margin-bottom: 1rem;
      border-radius: 0.7rem;
      background: rgba(39, 88, 230, 0.16);
      color: #8fa9ff;
    }

    .local__icon svg {
      width: 1.25rem;
      height: 1.25rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .local__points h3 {
      margin: 0 0 0.45rem;
      font-size: 1.08rem;
    }

    .local__points p {
      margin: 0;
      color: var(--motify-text-quiet);
      font-size: 0.95rem;
      line-height: 1.65;
    }

    /* Four vertical films made for Cambodian occasions, set like phones on a table. */
    .local__films-intro {
      display: grid;
      gap: 0.6rem;
      max-width: 44rem;
      margin-bottom: clamp(1.75rem, 3.5vw, 2.5rem);
    }

    .local__films-intro h3 {
      margin: 0;
      font-size: clamp(1.4rem, 2.4vw, 1.9rem);
      font-weight: 500;
    }

    .local__films-intro p {
      margin: 0;
      color: var(--motify-text-quiet);
      font-size: clamp(0.98rem, 1.3vw, 1.08rem);
      line-height: 1.7;
    }

    .local__reel {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: clamp(0.75rem, 2vw, 1.5rem);
      align-items: start;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    /* Every other film sits a little lower, so the row reads as a set of posts rather than a grid. */
    .local__reel li:nth-child(even) { margin-top: clamp(1.5rem, 4vw, 3rem); }

    .local__reel figure { margin: 0; }

    .local__frame {
      position: relative;
      overflow: hidden;
      aspect-ratio: 9 / 16;
      border: 1px solid var(--motify-border);
      border-radius: clamp(1rem, 2vw, 1.5rem);
      background: var(--motify-surface-solid);
      box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.7);
    }

    .local__frame video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .local__reel figcaption {
      display: grid;
      gap: 0.2rem;
      margin-top: 0.9rem;
    }

    .local__reel strong {
      font-size: 1rem;
      font-weight: 500;
    }

    .local__reel span {
      color: var(--motify-text-quiet);
      font-size: 0.9rem;
    }

    @media (max-width: 860px) {
      .local__points { grid-template-columns: 1fr; }
      .local__reel { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 620px) {
      .local { width: calc(100% - 2rem); }
    }
  `,
})
export class LocalSectionComponent {
  protected readonly m = inject(I18nService).m;
  /** Files in public/assets/showcase, in the order of local.films.items. */
  protected readonly films = [
    { slug: 'khmer-new-year' },
    { slug: 'water-festival' },
    { slug: 'khmer-iced-coffee' },
    { slug: 'christmas-sale' },
  ] as const;
}
