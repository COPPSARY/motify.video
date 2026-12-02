import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PromotionService } from './promotion.service';

const BANNER = {
  id: '8d9e0cb1-0b6b-4f92-a17b-7972050e9433',
  title: 'បញ្ចុះតម្លៃ ៥០% សម្រាប់ ១០០ នាក់ដំបូង!',
  message: 'សូមប្រើកូដ MOTIFY50 នៅពេលទូទាត់ប្រាក់។',
  ctaLabel: 'បញ្ចុះតម្លៃ ៥០%',
  ctaUrl: '/pricing?promo=MOTIFY50',
  endsAt: '2999-12-31T15:15:00.000Z',
};

describe('PromotionService', () => {
  let promo: PromotionService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    window.__MOTIFY_CONFIG__ = { motifyApiUrl: 'https://api.example.test' };
    promo = TestBed.inject(PromotionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    delete window.__MOTIFY_CONFIG__;
    sessionStorage.clear();
  });

  async function serve(banner: object): Promise<void> {
    const loading = promo.load();
    http.expectOne('https://api.example.test/v1/promotions/banner').flush({ data: banner });
    await loading;
  }

  it('applies a claimed code only where the code works, as the API reads it', async () => {
    await serve({ ...BANNER, offer: { code: 'MOTIFY50', percent: 50, interval: 'MONTH', planIds: ['*'] } });
    promo.claim('motify50');
    expect(promo.applied()?.percent).toBe(50);
    expect(promo.appliesTo('starter', 'month')?.code).toBe('MOTIFY50');
    expect(promo.appliesTo('pro', 'month')?.code).toBe('MOTIFY50');
    expect(promo.appliesTo('starter', 'year')).toBeNull();
  });

  it('reads the percent from Khmer digits when the API sends no offer', async () => {
    await serve(BANNER);
    promo.claim('MOTIFY50');
    expect(promo.applied()?.percent).toBe(50);
    expect(promo.appliesTo('pro', 'year')?.code).toBe('MOTIFY50');
  });

  it('keeps a code to the plans it names', async () => {
    await serve({ ...BANNER, offer: { code: 'MOTIFY50', percent: 50, interval: null, planIds: ['pro'] } });
    promo.claim('MOTIFY50');
    expect(promo.appliesTo('pro', 'year')).not.toBeNull();
    expect(promo.appliesTo('starter', 'month')).toBeNull();
  });

  it('applies nothing for a code the live banner does not sell', async () => {
    await serve({ ...BANNER, offer: { code: 'MOTIFY50', percent: 50, interval: 'MONTH', planIds: ['*'] } });
    promo.claim('SOMETHINGELSE');
    expect(promo.applied()).toBeNull();
    expect(promo.appliesTo('starter', 'month')).toBeNull();
  });
});
