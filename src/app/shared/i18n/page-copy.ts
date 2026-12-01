import { computed, effect, inject, type Signal } from '@angular/core';
import { SeoService, type PageSeo } from '../services/seo.service';
import { I18nService, type Lang, type Localized } from './i18n.service';

/** A page's own copy in the current language. Call from a field initializer or constructor. */
export function pageCopy<T>(copy: Localized<T>): Signal<T> {
  const i18n = inject(I18nService);
  return computed(() => copy[i18n.lang()]);
}

/** Applies a page's title and description now, and again whenever the language changes. */
export function localizedSeo(build: (lang: Lang) => PageSeo): void {
  const seo = inject(SeoService);
  const i18n = inject(I18nService);
  effect(() => seo.apply(build(i18n.lang())));
}
