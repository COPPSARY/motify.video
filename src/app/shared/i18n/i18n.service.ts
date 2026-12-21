import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ApplicationRef, computed, inject, Injectable, InjectionToken, PLATFORM_ID, signal } from '@angular/core';
import { en } from './messages.en';
import { km } from './messages.km';
import type { Messages } from './messages.en';

export type Lang = 'km' | 'en';

/** Every piece of copy that changes with the language, one value per language. */
export type Localized<T> = Readonly<Record<Lang, T>>;

/** Motify is English first: a visitor sees English until they choose Khmer. */
export const DEFAULT_LANG: Lang = 'en';
export const LANGS: readonly Lang[] = ['en', 'km'];

/**
 * Shared with the app (app.motify.video) through a cookie on the parent domain,
 * so a language picked on the site is the one the editor opens in.
 */
export const LANG_COOKIE = 'motify_lang';
const ONE_YEAR_S = 60 * 60 * 24 * 365;

const MESSAGES: Localized<Messages> = { en, km };

/** The language pages render in before a visitor's choice applies. Tests written against Khmer copy provide 'km'. */
export const INITIAL_LANG = new InjectionToken<Lang>('INITIAL_LANG', {
  providedIn: 'root',
  factory: () => DEFAULT_LANG,
});

export function isLang(value: unknown): value is Lang {
  return value === 'km' || value === 'en';
}

/**
 * The site's language. Pages are prerendered in English; a visitor's saved choice
 * (`?lang=`, then the cookie, then localStorage) is applied once the page has
 * hydrated, so the server HTML and the first client render always match.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly initial = inject(INITIAL_LANG);
  readonly lang = signal<Lang>(this.initial);
  /** The current language's copy. Read it in templates as `m().section.key`. */
  readonly m = computed(() => MESSAGES[this.lang()]);
  readonly isKhmer = computed(() => this.lang() === 'km');

  constructor() {
    this.applyToDocument(this.initial);
    if (!this.browser) return;
    const saved = this.readSaved();
    if (!saved || saved === this.initial) return;
    void inject(ApplicationRef)
      .whenStable()
      .then(() => this.use(saved, { persist: false }));
  }

  use(lang: Lang, options: { readonly persist?: boolean } = {}): void {
    this.lang.set(lang);
    this.applyToDocument(lang);
    if (this.browser && options.persist !== false) this.save(lang);
  }

  toggle(): void {
    this.use(this.lang() === 'en' ? 'km' : 'en');
  }

  private applyToDocument(lang: Lang): void {
    this.document.documentElement?.setAttribute('lang', lang);
  }

  private readSaved(): Lang | null {
    try {
      const fromQuery = new URLSearchParams(window.location.search).get('lang');
      if (isLang(fromQuery)) return fromQuery;
      const fromCookie = this.document.cookie
        .split('; ')
        .find((part) => part.startsWith(`${LANG_COOKIE}=`))
        ?.split('=')[1];
      if (isLang(fromCookie)) return fromCookie;
      const fromStorage = window.localStorage.getItem(LANG_COOKIE);
      return isLang(fromStorage) ? fromStorage : null;
    } catch {
      return null;
    }
  }

  private save(lang: Lang): void {
    try {
      window.localStorage.setItem(LANG_COOKIE, lang);
    } catch {
      // Private mode: the cookie below is enough.
    }
    const host = window.location.hostname;
    const domain = host === 'motify.video' || host.endsWith('.motify.video') ? '; domain=.motify.video' : '';
    this.document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${ONE_YEAR_S}; samesite=lax${domain}`;
  }
}
