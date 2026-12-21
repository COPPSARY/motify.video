import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { WaitlistService } from '../../services/waitlist.service';

/**
 * One email field and a button. Once someone has joined, it shows their place
 * in line and the link that moves them up when friends join with it.
 */
@Component({
  selector: 'app-waitlist-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (waitlist.spot(); as spot) {
      <div class="wl-done" role="status" aria-live="polite">
        <p class="wl-done__title">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
          {{ spot.alreadyJoined ? m().waitlist.already : m().waitlist.done }}
        </p>
        <p class="wl-done__place">
          <b>#{{ spot.position }}</b>
          <span>{{ m().waitlist.inLine }} · {{ spot.total }} {{ m().waitlist.waiting }}</span>
        </p>
        <p class="wl-done__pitch">{{ m().waitlist.refer }}</p>
        <div class="wl-link">
          <input
            readonly
            [value]="link()"
            [attr.aria-label]="m().waitlist.yourLink"
            (focus)="$any($event.target).select()"
          />
          <button type="button" (click)="copy()">{{ copied() ? m().waitlist.copied : m().waitlist.copy }}</button>
          @if (canShare) {
            <button type="button" class="wl-link__share" (click)="share()">{{ m().waitlist.share }}</button>
          }
        </div>
        <p class="wl-done__count">
          <b>{{ spot.referrals }}</b> {{ spot.referrals === 1 ? m().waitlist.friend : m().waitlist.friends }}
        </p>
        <button type="button" class="wl-done__reset" (click)="waitlist.reset()">{{ m().waitlist.notYou }}</button>
      </div>
    } @else {
      <form class="wl-form" (submit)="submit($event)" novalidate>
        <label class="wl-form__label" [for]="inputId()">{{ m().waitlist.label }}</label>
        <input
          [id]="inputId()"
          type="email"
          name="email"
          autocomplete="email"
          inputmode="email"
          required
          [placeholder]="m().waitlist.placeholder"
          [value]="email()"
          (input)="email.set($any($event.target).value)"
          [attr.aria-invalid]="waitlist.error() === 'invalid'"
          [attr.aria-describedby]="waitlist.error() ? inputId() + '-error' : null"
        />
        <!-- Left empty by people; bots fill it in. -->
        <input class="wl-form__trap" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true" (input)="trap = true" />
        <button type="submit" [disabled]="waitlist.busy()">
          {{ waitlist.busy() ? m().waitlist.joining : m().waitlist.join }}
          @if (!waitlist.busy()) {
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" /></svg>
          }
        </button>
      </form>
      @if (waitlist.error(); as error) {
        <p class="wl-error" role="alert" [id]="inputId() + '-error'">
          {{ error === 'invalid' ? m().waitlist.invalid : m().waitlist.failed }}
        </p>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      width: min(32rem, 100%);
      margin: 0 auto;
      text-align: left;
    }

    svg {
      width: 15px;
      height: 15px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linecap: round;
      stroke-linejoin: round;
      flex: none;
    }

    .wl-form {
      position: relative;
      display: flex;
      gap: 0.4rem;
      padding: 0.4rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      background: #141416;
      transition: border-color 160ms ease;
    }

    .wl-form:focus-within {
      border-color: rgba(124, 157, 255, 0.45);
    }

    .wl-form__label,
    .wl-form__trap {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }

    .wl-form input[type='email'] {
      flex: 1;
      min-width: 0;
      padding: 0 0.75rem;
      border: 0;
      background: none;
      color: #f4f4f5;
      font: inherit;
      font-size: 1rem;
      outline: none;
    }

    .wl-form input::placeholder {
      color: #7d8597;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      min-height: 2.9rem;
      padding: 0 1.1rem;
      border: 0;
      border-radius: 11px;
      background: var(--motify-cobalt, #2758e6);
      color: #fff;
      font: inherit;
      font-size: 0.95rem;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 140ms ease, opacity 140ms ease;
    }

    button:hover {
      background: var(--motify-cobalt-hover, #3a67ee);
    }

    button:disabled {
      opacity: 0.7;
      cursor: progress;
    }

    button:focus-visible,
    .wl-link input:focus-visible {
      outline: 2px solid #7c9dff;
      outline-offset: 2px;
    }

    .wl-error {
      margin: 0.6rem 0.2rem 0;
      color: #fca5a5;
      font-size: 0.86rem;
    }

    .wl-done {
      display: grid;
      gap: 0.75rem;
      padding: 1.25rem;
      border: 1px solid rgba(124, 157, 255, 0.3);
      border-radius: 16px;
      background: #141416;
    }

    .wl-done p {
      margin: 0;
    }

    .wl-done__title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #f4f4f5;
      font-weight: 500;
    }

    .wl-done__title svg {
      color: #4ade80;
    }

    .wl-done__place {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    .wl-done__place b {
      color: #fff;
      font-size: 2.4rem;
      font-weight: 600;
      letter-spacing: -0.03em;
      line-height: 1;
    }

    .wl-done__place span,
    .wl-done__count {
      color: #9097a6;
      font-size: 0.88rem;
    }

    .wl-done__count b {
      color: #f4f4f5;
    }

    .wl-done__pitch {
      color: #c7ccd8;
      font-size: 0.92rem;
      line-height: 1.5;
    }

    .wl-link {
      display: flex;
      gap: 0.4rem;
    }

    .wl-link input {
      flex: 1;
      min-width: 0;
      padding: 0 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 11px;
      background: #0e0e10;
      color: #c7ccd8;
      font: inherit;
      font-size: 0.88rem;
    }

    .wl-link button {
      min-height: 2.6rem;
      padding: 0 0.95rem;
      font-size: 0.88rem;
    }

    .wl-link__share {
      background: rgba(255, 255, 255, 0.08);
    }

    .wl-link__share:hover {
      background: rgba(255, 255, 255, 0.14);
    }

    .wl-done__reset {
      justify-self: start;
      min-height: 0;
      padding: 0;
      background: none;
      color: #6b7280;
      font-size: 0.8rem;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .wl-done__reset:hover {
      background: none;
      color: #9097a6;
    }

    @media (max-width: 520px) {
      .wl-form {
        flex-direction: column;
      }

      .wl-form input[type='email'] {
        min-height: 2.9rem;
      }

      .wl-link {
        flex-wrap: wrap;
      }

      .wl-link input {
        flex-basis: 100%;
        min-height: 2.6rem;
      }
    }
  `,
})
export class WaitlistFormComponent {
  protected readonly waitlist = inject(WaitlistService);
  protected readonly m = inject(I18nService).m;

  /** Distinct per form, so the hero and closing forms don't share label targets. */
  readonly inputId = input('waitlist-email');

  protected readonly email = signal('');
  protected readonly copied = signal(false);
  protected trap = false;
  protected readonly canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  protected readonly link = computed(() => {
    const spot = this.waitlist.spot();
    return spot ? this.waitlist.referralLink(spot.referralCode) : '';
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.trap) return;
    void this.waitlist.join(this.email());
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.link());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // The link stays selectable in the field.
    }
  }

  protected share(): void {
    void navigator.share({ title: 'Motify', text: this.m().waitlist.shareText, url: this.link() }).catch(() => undefined);
  }
}
