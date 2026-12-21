import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from './i18n.service';

/** EN | ខ្មែរ, each with its flag. The language not in use is the one offered. */
@Component({
  selector: 'app-lang-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lang" role="group" [attr.aria-label]="i18n.m().lang.label">
      <button
        type="button"
        lang="en"
        [class.is-active]="i18n.lang() === 'en'"
        [attr.aria-pressed]="i18n.lang() === 'en'"
        (click)="i18n.use('en')"
      ><img class="flag" src="/assets/flags/gb.svg" alt="" width="18" height="12" />EN</button>
      <button
        type="button"
        lang="km"
        [class.is-active]="i18n.lang() === 'km'"
        [attr.aria-pressed]="i18n.lang() === 'km'"
        (click)="i18n.use('km')"
      ><img class="flag" src="/assets/flags/kh.png" alt="" width="18" height="12" />ខ្មែរ</button>
    </div>
  `,
  styles: `
    :host { display: inline-flex; }
    .lang {
      display: inline-flex;
      align-items: center;
      gap: 0.15rem;
      padding: 0.2rem;
      border: 1px solid var(--motify-border, rgba(255, 255, 255, 0.12));
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.03);
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      min-width: 2.4rem;
      min-height: 1.9rem;
      padding: 0 0.6rem;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: var(--motify-text-quiet, rgba(255, 255, 255, 0.6));
      font: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease;
    }
    button[lang='km'] { font-family: 'Kantumruy Pro Variable', var(--motify-font-sans); }
    button:hover { color: var(--motify-text-primary, #fff); }
    button.is-active {
      background: rgba(255, 255, 255, 0.12);
      color: var(--motify-text-primary, #fff);
    }
.flag {
      flex: none;
      width: 18px;
      height: 12px;
      border-radius: 2px;
      object-fit: cover;
      outline: 1px solid rgba(255, 255, 255, 0.14);
      outline-offset: -1px;
      opacity: 0.7;
      transition: opacity 150ms ease;
    }
    button:hover .flag,
    button.is-active .flag { opacity: 1; }
    button:focus-visible { outline: 2px solid var(--motify-accent, #2758e6); outline-offset: 1px; }
  `,
})
export class LangSwitchComponent {
  protected readonly i18n = inject(I18nService);
}
