import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LazyVideoDirective } from '../../../../shared/directives/lazy-video.directive';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/** The editor's recipes, each shown as a short edit made in its style. */
@Component({
  selector: 'app-recipes-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LazyVideoDirective, ScrollRevealDirective],
  template: `
    <section id="recipes" class="recipes" aria-labelledby="recipes-title">
      <header class="recipes__head">
        <div class="recipes__intro">
          <h2 id="recipes-title" class="lp-title">{{ m().recipes.title }}<span class="lp-dim">{{ m().recipes.dim }}</span></h2>
          <p class="recipes__lead">{{ m().recipes.lead }}</p>
        </div>
        <a class="recipes__cta" routerLink="/signup" [queryParams]="{ returnUrl: '/editor' }">
          {{ m().recipes.cta }}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" /></svg>
        </a>
      </header>

      <ul class="recipes__grid">
        @for (recipe of m().recipes.items; track recipe.id; let i = $index) {
          <li [appScrollReveal]="(i % 4) * 60">
            <a class="recipes__card" routerLink="/signup" [queryParams]="{ returnUrl: '/editor' }">
              <span class="recipes__media" [style.aspect-ratio]="aspect(recipe.id)">
                <video
                  [appLazyVideo]="'/assets/recipes/' + recipe.id + '.mp4?v=6'"
                  [attr.poster]="'/assets/recipes/' + recipe.id + '.jpg?v=6'"
                  aria-hidden="true"
                  muted
                  [muted]="true"
                  loop
                  playsinline
                ></video>
              </span>
              <span class="recipes__title">{{ recipe.title }}</span>
              <span class="recipes__hint">{{ recipe.hint }}</span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .recipes {
      width: min(78rem, calc(100% - 3rem));
      margin: 0 auto;
      padding-top: clamp(1rem, 3vw, 2rem);
    }

    .recipes__head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.5rem 3rem;
      margin-bottom: clamp(2rem, 4vw, 3rem);
    }

    .recipes__intro {
      display: grid;
      gap: 1rem;
      max-width: 48rem;
    }

    .recipes__lead {
      margin: 0;
      max-width: 40rem;
      color: var(--motify-text-quiet);
      font-size: clamp(1rem, 1.3vw, 1.1rem);
      line-height: 1.65;
    }

    .recipes__cta {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.75rem;
      padding: 0 1.2rem;
      border: 1px solid var(--motify-border-strong);
      border-radius: var(--motify-radius-pill);
      color: var(--motify-text-primary);
      font-size: 0.92rem;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      transition: border-color 150ms ease, background-color 150ms ease;
    }

    .recipes__cta svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .recipes__cta:hover {
      border-color: rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.06);
    }

    /* Each edit keeps the shape it was made in, so the cards stack as a masonry. */
    .recipes__grid {
      columns: 4;
      column-gap: 1rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .recipes__grid > li {
      margin-bottom: 2rem;
      break-inside: avoid;
    }

    .recipes__card {
      display: grid;
      gap: 0.3rem;
      color: inherit;
      text-decoration: none;
    }

    .recipes__media {
      position: relative;
      display: block;
      aspect-ratio: 9 / 16;
      margin-bottom: 0.6rem;
      overflow: hidden;
      border: 1px solid var(--motify-border);
      border-radius: 14px;
      background: #141416;
      transition: border-color 200ms ease, transform 200ms var(--motify-ease-premium);
    }

    .recipes__media video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .recipes__card:hover .recipes__media {
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }

    .recipes__card:focus-visible {
      outline: none;
    }

    .recipes__card:focus-visible .recipes__media,
    .recipes__cta:focus-visible {
      outline: 2px solid var(--motify-cobalt-hover);
      outline-offset: 3px;
    }

    .recipes__title {
      color: var(--motify-text-primary);
      font-size: 1rem;
      font-weight: 600;
    }

    .recipes__hint {
      color: var(--motify-text-quiet);
      font-size: 0.9rem;
      line-height: 1.55;
    }

    @media (max-width: 960px) {
      .recipes__grid {
        columns: 2;
      }
    }

    @media (max-width: 620px) {
      .recipes {
        width: calc(100% - 2rem);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .recipes__media {
        transition: none;
      }
    }
  `,
})
export class RecipesSectionComponent {
  protected readonly m = inject(I18nService).m;

  /** The shape each edit was made in; vertical unless listed. */
  protected aspect(id: string): string {
    return RECIPE_ASPECT[id] ?? '9 / 16';
  }
}

const RECIPE_ASPECT: Record<string, string> = { stack: '1 / 1', launch: '16 / 9', montage: '16 / 9', screen: '16 / 9' };
