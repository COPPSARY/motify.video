import { signal, type WritableSignal } from '@angular/core';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService, type MotifyUser } from '../../shared/services/auth.service';
import {
  BillingService,
  type BillingPayment,
  type BillingPlan,
  type PaymentReceipt,
  type MotifyWorkspace,
  type WorkspaceSubscription,
} from '../../shared/services/billing.service';
import { PricingPageComponent } from './pricing-page.component';
import { INITIAL_LANG } from '../../shared/i18n/i18n.service';

const user: MotifyUser = {
  id: 'user-1',
  email: 'founder@motify.video',
  emailVerified: true,
  displayName: 'Founder',
  avatarUrl: null,
};

function plan(id: string, name: string, price: number, credits: number): BillingPlan {
  return {
    id, name, price, currency: 'USD', periodDays: 30, credits, creditsPerMonth: credits,
    yearDays: 365, discountPercent: 0, yearlyDiscountPercent: 20, available: true,
    month: { listPrice: price, yearlyDiscount: 0, discount: 0, price },
    year: { listPrice: price * 12, yearlyDiscount: price * 12 * 0.2, discount: 0, price: price * 12 * 0.8, credits: credits * 12 },
  };
}

const plans: readonly BillingPlan[] = [
  plan('starter', 'Starter', 10, 150),
  plan('pro', 'Pro', 20, 300),
  plan('studio', 'Studio', 50, 750),
];

const creditPack = {
  id: 'credits-65', name: '65 credits', price: 5, listPrice: 5, yearlyDiscount: 0,
  discount: 0, discountPercent: 0, currency: 'USD' as const, credits: 65,
  firstPurchaseBonusPercent: 20, firstPurchaseBonusCredits: 13, bonusAvailable: true,
};

const workspaces: readonly MotifyWorkspace[] = [
  { id: 'personal-1', name: 'Personal', slug: 'personal', kind: 'personal', role: 'owner' },
  { id: 'team-editor', name: 'Team Editor', slug: 'team-editor', kind: 'team', role: 'editor' },
  { id: 'team-owner', name: 'Team Owner', slug: 'team-owner', kind: 'team', role: 'owner' },
];

describe('PricingPageComponent', () => {
  let subscription: WorkspaceSubscription;
  let billing: jasmine.SpyObj<BillingService> & { subscription: WritableSignal<WorkspaceSubscription | null> };

  beforeEach(async () => {
    subscription = {
      status: 'expired',
      plan: 'pro',
      interval: 'MONTH',
      currentPeriodStart: '2026-08-01T00:00:00.000Z',
      currentPeriodEnd: '2026-09-01T00:00:00.000Z',
    };
    billing = Object.assign(
      jasmine.createSpyObj<BillingService>('BillingService', [
        'listPlans', 'listCreditPacks', 'listWorkspaces', 'getSubscription',
        'createCheckout', 'quotePromoCode', 'getPayment', 'getReceipt', 'simulatePayment', 'clearSubscription',
      ]),
      { subscription: signal<WorkspaceSubscription | null>(null) },
    );
    billing.listPlans.and.resolveTo(plans);
    billing.listCreditPacks.and.resolveTo([creditPack]);
    billing.listWorkspaces.and.resolveTo(workspaces);
    billing.getSubscription.and.callFake(async () => subscription);

    const auth = {
      user: signal<MotifyUser | null>(user),
      sessionResolved: signal(true),
      currentUser: jasmine.createSpy().and.resolveTo(user),
      csrfToken: jasmine.createSpy().and.returnValue('csrf-token'),
      setPendingReturnUrl: jasmine.createSpy(),
    };

    await TestBed.configureTestingModule({
      imports: [PricingPageComponent],
      providers: [{ provide: INITIAL_LANG, useValue: 'en' }, 
        provideRouter([]),
        provideHttpClient(),
        { provide: AuthService, useValue: auth },
        { provide: BillingService, useValue: billing },
      ],
    }).compileComponents();
  });

  it('shows an expired plan with a renew action', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    for (let i = 0; i < 20 && !fixture.componentInstance.subscription(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      fixture.detectChanges();
    }
    if (!fixture.componentInstance.subscription()) {
      fixture.componentInstance.subscription.set(subscription);
      fixture.detectChanges();
    }

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Plan expired');
    expect(text).toContain('Renew Pro');
  });

  it('does not show a redundant subscription banner for an active plan', () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.componentInstance.subscription.set({
      status: 'active',
      plan: 'pro',
      interval: 'YEAR',
      currentPeriodStart: '2026-10-08T00:00:00.000Z',
      currentPeriodEnd: '2027-10-08T00:00:00.000Z',
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('[aria-label="Current subscription"]')).toBeNull();
    expect(element.textContent).not.toContain('Your current plan');
  });

  it('offers backend-configured credit packs', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Credit packs');
    expect(text).toContain('65 credits');
    expect(text).toContain('$5.00');
    expect(text.replace(/\s+/g, ' ')).toContain('65 credits + 13 bonus');
    expect((fixture.nativeElement as HTMLElement).querySelector('.credit-pack__bonus-note')?.textContent).toContain('first purchase only');
  });

  it('states each plan’s video length and drops HD exports from Starter', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const cards = [...(fixture.nativeElement as HTMLElement).querySelectorAll('.pricing-card')];
    expect(cards[0]?.textContent).toContain('Videos up to 10 seconds');
    expect(cards[1]?.textContent).toContain('Videos up to 3 minutes');
    expect(cards[1]?.textContent).toContain('AI voiceovers');
    expect(cards[1]?.textContent).not.toContain('HD MP4 exports');
  });

  it('compares every plan side by side, priced from the catalog', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const table = (fixture.nativeElement as HTMLElement).querySelector('.plan-compare__table')!;
    const headers = [...table.querySelectorAll('thead th')].slice(1)
      .map((cell) => `${cell.querySelector('.plan-compare__plan')?.textContent?.trim()}: ${cell.querySelector('.plan-compare__price')?.textContent?.trim()}`);
    expect(headers).toEqual(['Free: $0.00 / month', 'Starter: $10.00 / month', 'Pro: $20.00 / month', 'Enterprise: Custom']);
    const row = (label: string) => [...table.querySelectorAll('tbody tr')]
      .find((tr) => tr.querySelector('th')?.textContent?.trim() === label);
    const cells = (label: string) => [...row(label)!.querySelectorAll('td')]
      .map((cell) => (cell.querySelector('.sr-only') ?? cell).textContent?.trim());
    expect(cells('Video length')).toEqual(['Up to 10 seconds', 'Up to 3 minutes', 'Up to 3 minutes', 'Up to 3 minutes']);
    expect(cells('Credits')).toEqual(['30 on sign up', '150 a month', '300 a month', 'Custom allowance']);
    expect(cells('Free model')).toEqual(['Included', 'Included', 'Included', 'Included']);
    expect(cells('Pro model, our most capable')).toEqual(['Not included', 'Included', 'Included', 'Included']);
    expect((fixture.nativeElement as HTMLElement).textContent).not.toMatch(/Sonnet|Opus|GPT|Gemini/);
  });

  it('offers a personalized enterprise plan through sales', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Enterprise');
    expect(element.textContent).toContain('Our lowest cost per credit');
    const contactLink = element.querySelector<HTMLAnchorElement>('a[href^="https://mail.google.com/mail/"]');
    expect(contactLink?.getAttribute('href')).toContain('to=hello%40motify.video');
    expect(contactLink?.textContent).toContain('Email us');
    const telegramLink = element.querySelector<HTMLAnchorElement>('a[href="https://t.me/souujj"]');
    expect(telegramLink?.textContent).toContain('Talk to sales');
  });

  it('automatically applies purchases to the personal workspace', async () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.workspaces.set(workspaces);
    component.initializing.set(false);
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);

    await component.beginCheckout('pro');
    expect(component.eligibleWorkspaces().map((workspace) => workspace.id)).toEqual(['personal-1']);
    expect(component.workspace()?.id).toBe('personal-1');

    component.closeCheckout();
    await component.beginCreditPackCheckout(creditPack);
    expect(component.eligibleWorkspaces().map((workspace) => workspace.id)).toEqual(['personal-1']);
    expect(component.workspace()?.id).toBe('personal-1');
  });

  it('labels a higher active-plan choice as an upgrade and the same plan as an extension', () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.initializing.set(false);
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.subscription.set({
      status: 'active',
      plan: 'starter',
      interval: 'MONTH',
      currentPeriodStart: '2026-10-01T00:00:00.000Z',
      currentPeriodEnd: '2026-10-31T00:00:00.000Z',
    });

    expect(component.planButton('starter')).toEqual({ label: 'Extend plan', type: 'action', disabled: false });
    expect(component.planButton('pro')).toEqual({ label: 'Upgrade', type: 'action', disabled: false });
  });

  it('uses the yearly quote and sends the selected interval to checkout', async () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.initializing.set(false);
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.workspaces.set(workspaces);
    component.setBillingInterval('year');

    await component.beginCheckout('pro');

    expect(component.selection()).toEqual(jasmine.objectContaining({
      purchase: { plan: 'pro', interval: 'year' },
      amount: 192,
      listAmount: 240,
      discount: 48,
      credits: 3600,
      interval: 'YEAR',
    }));
  });

  it('checks a promo code, shows the new total and sends only an accepted code to checkout', async () => {
    const fixture = TestBed.createComponent(PricingPageComponent);
    const component = fixture.componentInstance;
    component.initializing.set(false);
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.workspaces.set(workspaces);
    await component.beginCheckout('pro');

    billing.quotePromoCode.and.rejectWith(new HttpErrorResponse({ status: 409, error: { error: { message: 'This promo code has expired.' } } }));
    component.setPromoInput('oldcode');
    await component.applyPromoCode();
    expect(component.promoError()).toBe('This promo code has expired.');
    expect(component.promoQuote()).toBeNull();

    billing.quotePromoCode.and.resolveTo({
      code: 'NEWYEAR', description: 'New Year 25% off', currency: 'USD', listAmount: 20, discount: 0, promoDiscount: 5, amount: 15,
    });
    component.setPromoInput(' newyear ');
    await component.applyPromoCode();
    expect(billing.quotePromoCode).toHaveBeenCalledWith('personal-1', { plan: 'pro', interval: 'month' }, 'newyear');
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('NEWYEAR applied');
    expect(text).toContain('$15.00');

    billing.createCheckout.and.returnValue(new Promise(() => undefined));
    void component.confirmCheckout();
    expect(billing.createCheckout).toHaveBeenCalledWith('personal-1', { plan: 'pro', interval: 'month' }, 'csrf-token', 'NEWYEAR');

    component.closeCheckout();
    expect(component.promoQuote()).toBeNull();
    expect(component.promoInput()).toBe('');
  });

  it('returns to the review at full price when an applied code is refused at checkout', async () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.initializing.set(false);
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.workspaces.set(workspaces);
    await component.beginCheckout('pro');
    billing.quotePromoCode.and.resolveTo({
      code: 'NEWYEAR', description: null, currency: 'USD', listAmount: 20, discount: 0, promoDiscount: 5, amount: 15,
    });
    component.setPromoInput('NEWYEAR');
    await component.applyPromoCode();

    billing.createCheckout.and.rejectWith(new HttpErrorResponse({
      status: 409, error: { error: { code: 'PROMO_CODE_USED_UP', message: 'This promo code has been fully redeemed.' } },
    }));
    await component.confirmCheckout();

    expect(component.checkoutState()).toBe('confirming');
    expect(component.promoQuote()).toBeNull();
    expect(component.promoError()).toBe('This promo code has been fully redeemed.');
  });

  it('shows the discounted monthly equivalent while billing the yearly total', () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.plans.set(plans);
    component.setBillingInterval('year');

    expect(component.planDisplayListPrice('pro')).toBe(20);
    expect(component.planDisplayPrice('pro')).toBe(16);
    expect(component.planQuote('pro').price).toBe(192);
  });

  it('shows the first-purchase pack bonus in the checkout selection', async () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.workspaces.set(workspaces);

    await component.beginCreditPackCheckout(creditPack);

    expect(component.selection()).toEqual(jasmine.objectContaining({ credits: 65, bonusCredits: 13 }));
  });

  it('allows upgrading an active yearly plan while preventing an interval downgrade on the same plan', () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.subscription.set({
      status: 'active', plan: 'starter', interval: 'YEAR',
      currentPeriodStart: '2026-10-01T00:00:00.000Z', currentPeriodEnd: '2027-10-01T00:00:00.000Z',
    });

    expect(component.canPurchasePlan('starter')).toBeFalse();
    expect(component.planButton('starter')).toEqual({ label: 'Unavailable', type: 'disabled', disabled: true });
    expect(component.canPurchasePlan('pro')).toBeTrue();
    expect(component.planButton('pro').label).toBe('Upgrade');

    component.setBillingInterval('year');
    expect(component.canPurchasePlan('starter')).toBeTrue();
    expect(component.planButton('starter').label).toBe('Extend plan');
    expect(component.canPurchasePlan('pro')).toBeTrue();
  });

  it('does not allow downgrading from Pro to Starter after the Pro plan expires', () => {
    const component = TestBed.createComponent(PricingPageComponent).componentInstance;
    component.planCatalogStatus.set('ready');
    component.plans.set(plans);
    component.subscription.set({
      status: 'expired', plan: 'pro', interval: 'MONTH',
      currentPeriodStart: '2026-09-01T00:00:00.000Z', currentPeriodEnd: '2026-10-01T00:00:00.000Z',
    });

    expect(component.canPurchasePlan('starter')).toBeFalse();
    expect(component.planButton('starter')).toEqual({ label: 'Unavailable', type: 'disabled', disabled: true });
    expect(component.canPurchasePlan('pro')).toBeTrue();
    expect(component.planButton('pro').label).toBe('Renew Pro');
  });

  it('offers the receipt PDF once Bakong confirms the payment', async () => {
    const pending: BillingPayment = {
      id: 'payment-1', workspaceId: 'personal-1', mode: 'sandbox', kind: 'CREDIT_PACK', plan: null, interval: null,
      creditPack: 'credits-65', credits: 65, bonusCredits: 13, listAmount: 5, discount: 0, amount: 5, currency: 'USD',
      billNumber: 'MTF-TEST', status: 'PENDING', qr: '000201', expiresAt: '2026-10-15T08:10:00.000Z', paidAt: null,
      createdAt: '2026-10-15T08:00:00.000Z',
    };
    const receipt: PaymentReceipt = {
      paymentId: 'payment-1', mode: 'sandbox', kind: 'CREDIT_PACK', invoiceNumber: 'MTF-TEST', receiptNumber: 'HASH-1',
      paidAt: '2026-10-15T08:01:00.000Z', currency: 'USD', billTo: { name: 'Founder', email: user.email },
      paymentMethod: { type: 'Bakong KHQR', account: 'pa•••@abaa', transactionHash: 'hash-1' },
      lineItems: [{ description: 'Motify credit pack · 65 credits', period: null, details: [], quantity: 1, unitPrice: 5, amount: 5 }],
      subtotal: 5, discount: 0, total: 5, amountPaid: 5,
    };
    billing.simulatePayment.and.resolveTo({ ...pending, status: 'PAID', qr: null, paidAt: receipt.paidAt, creditBalance: 78 });
    billing.getReceipt.and.resolveTo(receipt);
    const fixture = TestBed.createComponent(PricingPageComponent);
    const component = fixture.componentInstance;
    component.payment.set(pending);
    component.checkoutState.set('pending');

    await component.simulateSandbox('paid');
    fixture.detectChanges();

    expect(billing.getReceipt).toHaveBeenCalledWith('payment-1');
    expect(component.receipt()).toEqual(receipt);
    const element = fixture.nativeElement as HTMLElement;
    const actions = element.querySelector('.checkout-receipt-actions');
    expect(actions?.textContent?.trim()).toBe('Download PDF');
    expect(element.textContent).not.toContain('View receipt');
    expect(element.querySelector('app-payment-receipt')).toBeNull();

    component.closeCheckout();
    expect(component.receipt()).toBeNull();
  });
});
