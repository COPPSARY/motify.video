import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { EXTERNAL_LINKS } from '../../shared/constants/external-links';
import { I18nService } from '../../shared/i18n/i18n.service';
import { SeoService } from '../../shared/services/seo.service';

/** One screen, two ways to reach the founder: Telegram and email. */
@Component({
  selector: 'app-contact-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NavbarComponent],
  template: `
    <app-navbar />
    <main class="contact" aria-labelledby="contact-title">
      <h1 id="contact-title" class="contact__title">
        {{ m().contactPage.title }}<span>{{ m().contactPage.dim }}</span>
      </h1>

      <div class="contact__cards">
        <a class="card" [href]="telegramUrl" target="_blank" rel="noopener noreferrer">
          <span class="card__icon card__icon--telegram" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M21.5 4.2 2.9 11.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM8.3 14.1l9.6-6c.5-.3.9-.1.5.2l-8.2 7.4-.3 3.4-1.6-5Z" /></svg>
          </span>
          <span class="card__label">{{ m().contactPage.telegram }}</span>
          <span class="card__value">&#64;{{ telegramHandle }}</span>
          <span class="card__action">
            {{ m().contactPage.telegramAction }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" /></svg>
          </span>
        </a>

        <a class="card" [href]="'mailto:' + email">
          <span class="card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="card__stroke"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
          </span>
          <span class="card__label">{{ m().contactPage.email }}</span>
          <span class="card__value">{{ email }}</span>
          <span class="card__action">
            {{ m().contactPage.emailAction }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" /></svg>
          </span>
        </a>
      </div>
    </main>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100svh;
      background: var(--motify-bg, #07080a);
      color: #fff;
    }

    .contact {
      display: grid;
      align-content: center;
      justify-items: center;
      gap: clamp(2rem, 5vh, 3rem);
      min-height: 100svh;
      padding: calc(6rem + var(--promo-bar-h, 0px)) 1.25rem 3rem;
      text-align: center;
    }

    .contact__title {
      margin: 0;
      font-size: clamp(2rem, 5vw, 3.6rem);
      font-weight: 500;
      line-height: 1.08;
      letter-spacing: -0.045em;
    }

    .contact__title span {
      display: block;
    }

    .contact__title:lang(km) {
      font-size: clamp(1.7rem, 4.2vw, 3rem);
      font-weight: 600;
      line-height: 1.35;
      letter-spacing: 0;
    }

    .contact__cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
      width: min(44rem, 100%);
    }

    .card {
      display: grid;
      justify-items: start;
      gap: 0.35rem;
      padding: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 18px;
      background: #111214;
      color: inherit;
      text-align: left;
      text-decoration: none;
      transition: border-color 160ms ease, background-color 160ms ease, transform 160ms ease;
    }

    .card:hover {
      border-color: rgba(124, 157, 255, 0.45);
      background: #15171b;
      transform: translateY(-2px);
    }

    .card:focus-visible {
      outline: 2px solid #7c9dff;
      outline-offset: 3px;
    }

    .card__icon {
      display: grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      margin-bottom: 0.75rem;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.06);
      color: #f4f4f5;
    }

    .card__icon--telegram {
      background: #229ed9;
      color: #fff;
    }

    .card__icon svg {
      width: 1.35rem;
      height: 1.35rem;
      fill: currentColor;
    }

    .card__icon .card__stroke {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .card__label {
      color: #9097a6;
      font-size: 0.85rem;
    }

    .card__value {
      max-width: 100%;
      overflow-wrap: anywhere;
      font-size: 1.15rem;
      font-weight: 500;
    }

    .card__action {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: 0.9rem;
      color: #7c9dff;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .card__action svg {
      width: 15px;
      height: 15px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (max-width: 600px) {
      .contact__cards {
        grid-template-columns: minmax(0, 1fr);
      }

      .card {
        padding: 1.2rem;
      }

      .card__icon {
        margin-bottom: 0.4rem;
      }

      .card__action {
        margin-top: 0.5rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .card {
        transition: none;
      }

      .card:hover {
        transform: none;
      }
    }
  `,
})
export class ContactPageComponent {
  protected readonly m = inject(I18nService).m;
  protected readonly telegramUrl = EXTERNAL_LINKS.founderTelegram;
  protected readonly telegramHandle = EXTERNAL_LINKS.founderTelegram.split('/').pop();
  protected readonly email = EXTERNAL_LINKS.founderEmail;

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const copy = this.m().contactPage;
      seo.apply({ title: copy.seoTitle, description: copy.seoDescription, path: '/contacts' });
    });
  }
}
