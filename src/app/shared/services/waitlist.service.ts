import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { supabaseConfig } from '../config/runtime-config';
import { I18nService } from '../i18n/i18n.service';

export interface WaitlistSpot {
  readonly email: string;
  readonly referralCode: string;
  readonly position: number;
  readonly referrals: number;
  readonly total: number;
  readonly alreadyJoined: boolean;
}

export type WaitlistError = 'invalid' | 'failed';

const SPOT_KEY = 'motify.waitlist';
const REF_KEY = 'motify.waitlist.ref';
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * The pre-launch waitlist. Sign-ups go straight to Supabase's REST API: the
 * `join_waitlist` function adds the email (or finds it) and returns a referral
 * code, a place in line and how many friends have joined with that code. The
 * table itself is closed to the browser.
 *
 * Every form on the page shares this state, so joining in the hero also shows
 * the result in the closing section. A returning visitor sees their own spot,
 * refreshed, instead of the form.
 */
@Injectable({ providedIn: 'root' })
export class WaitlistService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly i18n = inject(I18nService);

  readonly spot = signal<WaitlistSpot | null>(null);
  readonly busy = signal(false);
  readonly error = signal<WaitlistError | null>(null);

  constructor() {
    if (!this.browser) return;
    this.captureReferral();
    const saved = this.read<WaitlistSpot>(SPOT_KEY);
    if (saved?.email && saved.referralCode) {
      this.spot.set(saved);
      void this.call(saved.email).catch(() => undefined);
    }
  }

  /** The link that credits this visitor when a friend joins with it. */
  referralLink(code: string): string {
    const origin = this.browser ? window.location.origin : 'https://motify.video';
    return `${origin}/?ref=${encodeURIComponent(code)}`;
  }

  async join(rawEmail: string): Promise<void> {
    const email = rawEmail.trim().toLowerCase();
    this.error.set(null);
    if (!EMAIL.test(email) || email.length > 254) {
      this.error.set('invalid');
      return;
    }
    if (this.busy()) return;
    this.busy.set(true);
    try {
      await this.call(email);
    } catch (error) {
      this.error.set(error instanceof Error && error.message === 'invalid_email' ? 'invalid' : 'failed');
    } finally {
      this.busy.set(false);
    }
  }

  /** Forget this browser's spot, so someone else on it can join. */
  reset(): void {
    this.spot.set(null);
    this.error.set(null);
    if (this.browser) localStorage.removeItem(SPOT_KEY);
  }

  private async call(email: string): Promise<void> {
    const supabase = supabaseConfig();
    if (!supabase) throw new Error('waitlist_not_configured');

    const response = await fetch(`${supabase.url}/rest/v1/rpc/join_waitlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabase.anonKey,
        Authorization: `Bearer ${supabase.anonKey}`,
      },
      body: JSON.stringify({
        p_email: email,
        p_referred_by: this.read<string>(REF_KEY),
        p_locale: this.i18n.lang(),
        p_source: this.source(),
      }),
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) throw new Error(body?.message ?? `http_${response.status}`);

    const row = Array.isArray(body) ? body[0] : body;
    if (!row?.referral_code) throw new Error('unexpected_response');
    const spot: WaitlistSpot = {
      email,
      referralCode: row.referral_code,
      position: Number(row.position),
      referrals: Number(row.referrals),
      total: Number(row.total),
      alreadyJoined: Boolean(row.already_joined),
    };
    this.spot.set(spot);
    localStorage.setItem(SPOT_KEY, JSON.stringify(spot));
  }

  /** A `?ref=` code in the address is kept until this visitor joins. */
  private captureReferral(): void {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref')?.trim().toLowerCase();
    if (ref && /^[a-z0-9]{4,32}$/.test(ref)) localStorage.setItem(REF_KEY, JSON.stringify(ref));

    const source = params.get('utm_source')?.trim() || (document.referrer ? this.hostOf(document.referrer) : '');
    if (source && !sessionStorage.getItem('motify.waitlist.source')) {
      sessionStorage.setItem('motify.waitlist.source', source.slice(0, 200));
    }
  }

  private source(): string | null {
    return sessionStorage.getItem('motify.waitlist.source');
  }

  private hostOf(url: string): string {
    try {
      const host = new URL(url).hostname;
      return host === window.location.hostname ? '' : host;
    } catch {
      return '';
    }
  }

  private read<T>(key: string): T | null {
    try {
      const value = localStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch {
      return null;
    }
  }
}
