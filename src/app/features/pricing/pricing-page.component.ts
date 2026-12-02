import { HttpErrorResponse } from '@angular/common/http';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FooterComponent } from '../landing-page/components/footer/footer.component';
import { NavbarComponent } from '../landing-page/components/navbar/navbar.component';
import { RECEIPT_SELLER } from '../../shared/config/receipt-seller';
import { AuthService, type MotifyUser } from '../../shared/services/auth.service';
import {
  BillingService,
  type BillingInterval,
  type BillingPayment,
  type BillingPlan,
  type CheckoutInterval,
  type CreditPack,
  type MotifyWorkspace,
  type PaymentReceipt,
  type PlanId,
  type PromoQuote,
  type Purchase,
  type SandboxOutcome,
  type WorkspaceSubscription,
} from '../../shared/services/billing.service';
import { SeoService } from '../../shared/services/seo.service';
import { PromotionService, type ActivePromotion } from '../../shared/services/promotion.service';
import { PromoHeroComponent } from '../../shared/components/promo-hero/promo-hero.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { downloadReceiptPdf } from '../../shared/utils/receipt-pdf';
import { I18nService } from '../../shared/i18n/i18n.service';

type CheckoutState = 'idle' | 'confirming' | 'creating' | 'pending' | 'paid' | 'expired' | 'failed' | 'error';
type CatalogStatus = 'loading' | 'ready' | 'unavailable';
type PaymentMethodId = 'bakong-khqr';
export type PlanButtonType = 'action' | 'disabled';

export interface PlanButtonState {
  readonly label: string;
  readonly type: PlanButtonType;
  readonly disabled: boolean;
}

interface CheckoutSelection {
  readonly purchase: Purchase;
  readonly kind: 'PLAN' | 'CREDIT_PACK';
  readonly label: string;
  readonly amount: number;
  readonly listAmount: number;
  readonly discount: number;
  readonly currency: 'USD';
  readonly credits: number;
  readonly bonusCredits: number;
  readonly periodDays: number | null;
  readonly interval: BillingInterval | null;
}

type KnownPlanId = 'starter' | 'pro' | 'studio';

/** One plan's cell in the comparison: included, not included, or what it gets. */
export type ComparisonCell = boolean | string;

export interface ComparisonRow {
  readonly label: string;
  /** Free, Starter, Pro, Enterprise. */
  readonly cells: readonly [ComparisonCell, ComparisonCell, ComparisonCell, ComparisonCell];
}

export interface ComparisonSection {
  readonly title: string;
  readonly rows: readonly ComparisonRow[];
}

export interface ComparisonColumn {
  readonly id: 'free' | KnownPlanId | 'enterprise';
  readonly name: string;
  readonly price: string;
}

const PLAN_IDS: readonly KnownPlanId[] = ['starter', 'pro', 'studio'];

function fallbackPlan(id: KnownPlanId, name: string, price: number, credits: number, available: boolean): BillingPlan {
  return {
    id, name, price, currency: 'USD', periodDays: 30, credits, creditsPerMonth: credits,
    yearDays: 365, discountPercent: 0, yearlyDiscountPercent: 20, available,
    month: { listPrice: price, yearlyDiscount: 0, discount: 0, price },
    year: { listPrice: price * 12, yearlyDiscount: price * 12 * 0.2, discount: 0, price: price * 12 * 0.8, credits: credits * 12 },
  };
}

const FALLBACK_PLANS: readonly BillingPlan[] = [
  fallbackPlan('starter', 'Starter', 10, 150, true),
  fallbackPlan('pro', 'Pro', 20, 300, true),
  fallbackPlan('studio', 'Studio', 50, 750, false),
];

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink, PromoHeroComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pricing-page.component.html',
  styleUrl: './pricing-page.component.css',
})
export class PricingPageComponent implements OnDestroy {
  private readonly auth = inject(AuthService);
  private readonly billing = inject(BillingService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly promo = inject(PromotionService);
  private readonly i18n = inject(I18nService);
  /** The pricing page's copy in the current language. */
  protected readonly p = computed(() => this.i18n.m().pricing);

  readonly plans = signal<readonly BillingPlan[]>(FALLBACK_PLANS);
  readonly planCatalogStatus = signal<CatalogStatus>('loading');
  readonly creditPacks = signal<readonly CreditPack[]>([]);
  readonly packCatalogStatus = signal<CatalogStatus>('loading');
  readonly user = signal<MotifyUser | null>(null);
  readonly workspaces = signal<readonly MotifyWorkspace[]>([]);
  readonly workspace = signal<MotifyWorkspace | null>(null);
  readonly subscription = signal<WorkspaceSubscription | null>(null);
  readonly initializing = signal(true);
  readonly checkoutState = signal<CheckoutState>('idle');
  readonly selection = signal<CheckoutSelection | null>(null);
  readonly payment = signal<BillingPayment | null>(null);
  readonly qrDataUrl = signal('');
  readonly secondsRemaining = signal(0);
  readonly checkoutError = signal('');
  readonly pollingNotice = signal('');
  readonly selectedPaymentMethod = signal<PaymentMethodId>('bakong-khqr');
  readonly billingInterval = signal<CheckoutInterval>('month');
  readonly simulating = signal(false);
  /** What the buyer typed in the promo code field, the quote once a code is accepted, and why one was not. */
  readonly promoInput = signal('');
  readonly promoQuote = signal<PromoQuote | null>(null);
  readonly promoError = signal('');
  readonly promoChecking = signal(false);
  /** The paid payment's receipt, for its PDF; null until it loads, and when it cannot be loaded. */
  readonly receipt = signal<PaymentReceipt | null>(null);

  private pollTimer?: number;
  private countdownTimer?: number;
  private destroyed = false;

  constructor() {
    inject(SeoService).apply({
      title: 'AI Video Generator Pricing | Motify',
      description:
        'Compare Motify plans for creating animated ads, product animations, explainer videos, social content, and campaign variations.',
      path: '/pricing',
    });
    afterNextRender(() => void this.initialize());
    // A sale banner link (/pricing?promo=CODE) claims its code for the cards and checkout.
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const code = params.get('promo')?.trim();
      if (code) this.promo.claim(code);
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stopPolling();
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.checkoutState() !== 'idle') this.closeCheckout();
  }

  plan(id: KnownPlanId): BillingPlan {
    return this.plans().find((plan) => plan.id === id)
      ?? FALLBACK_PLANS.find((plan) => plan.id === id)!;
  }

  isActivePlan(id: KnownPlanId): boolean {
    return this.subscription()?.status === 'active' && this.subscription()?.plan === id;
  }

  planButton(id: KnownPlanId): PlanButtonState {
    if (this.planCatalogStatus() === 'loading') {
      return { label: this.p().buttons.loading, type: 'disabled', disabled: true };
    }
    if (this.planCatalogStatus() === 'unavailable') {
      return { label: this.p().buttons.unavailablePricing, type: 'disabled', disabled: true };
    }
    if (!this.canPurchasePlan(id)) {
      return { label: this.p().buttons.unavailable, type: 'disabled', disabled: true };
    }

    const subscription = this.subscription();
    const buttons = this.p().buttons;
    let label = buttons.select;
    if (subscription?.status === 'expired' && subscription.plan === id) {
      label = `${buttons.renew} ${this.plan(id).name}`;
    } else if (this.isActivePlan(id)) {
      label = buttons.extend;
    } else if (this.isUpgrade(id)) {
      label = buttons.upgrade;
    }

    const disabled = this.initializing() || this.checkoutState() === 'creating';
    return { label, type: disabled ? 'disabled' : 'action', disabled };
  }

  setBillingInterval(interval: CheckoutInterval): void {
    this.billingInterval.set(interval);
  }

  selectedBillingInterval(): BillingInterval {
    return this.billingInterval() === 'year' ? 'YEAR' : 'MONTH';
  }

  planQuote(id: KnownPlanId) {
    const plan = this.plan(id);
    return this.billingInterval() === 'year' ? plan.year : plan.month;
  }

  planDisplayPrice(id: KnownPlanId): number {
    const quote = this.planQuote(id);
    return this.billingInterval() === 'year' ? quote.price / 12 : quote.price;
  }

  planDisplayListPrice(id: KnownPlanId): number {
    const quote = this.planQuote(id);
    return this.billingInterval() === 'year' ? quote.listPrice / 12 : quote.listPrice;
  }

  /** The card price with the claimed sale code taken off; the API prices the real checkout. */
  planPromoPrice(id: KnownPlanId): number {
    return this.withPromo(id, this.planDisplayPrice(id));
  }

  planPromoTotal(id: KnownPlanId): number {
    return this.withPromo(id, this.planQuote(id).price);
  }

  /** The claimed sale code when it takes something off this plan in the billing period shown. */
  planPromo(id: KnownPlanId): ActivePromotion | null {
    return this.promo.appliesTo(id, this.billingInterval());
  }

  /** Where the claimed code does work, for a card it does not discount, e.g. "MOTIFY50 works on monthly plans". */
  promoElsewhere(): string {
    const applied = this.promo.applied();
    if (!applied) return '';
    const p = this.p();
    const where = applied.interval === 'MONTH' ? p.promoMonthlyOnly : applied.interval === 'YEAR' ? p.promoYearlyOnly : p.promoOtherPlans;
    return `${applied.code} ${where}`;
  }

  private withPromo(id: KnownPlanId, amount: number): number {
    const applied = this.planPromo(id);
    return applied ? Math.round(amount * (100 - applied.percent)) / 100 : amount;
  }

  onPromoClaimed(): void {
    document.querySelector('.pricing-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  planCredits(id: KnownPlanId): number {
    const plan = this.plan(id);
    return this.billingInterval() === 'year' ? plan.year.credits : plan.creditsPerMonth;
  }

  planPeriodLabel(id: KnownPlanId): string {
    const plan = this.plan(id);
    return this.billingInterval() === 'year' ? `${plan.yearDays} days` : `${plan.periodDays} days`;
  }

  canPurchasePlan(id: KnownPlanId): boolean {
    return this.plan(id).available && !this.isDowngrade(id) && !this.activeYearlyPlanBlocksIntervalChange(id);
  }

  private activeYearlyPlanBlocksIntervalChange(id: KnownPlanId): boolean {
    const subscription = this.subscription();
    if (subscription?.status !== 'active' || subscription.interval !== 'YEAR') return false;
    return subscription.plan === id && this.billingInterval() !== 'year';
  }

  private isUpgrade(id: KnownPlanId): boolean {
    const currentPlan = this.subscription()?.plan;
    if (!this.subscription() || this.subscription()?.status === 'none' || !currentPlan) return false;
    return this.planRank(id) > this.planRank(currentPlan);
  }

  private isDowngrade(id: KnownPlanId): boolean {
    const subscription = this.subscription();
    if (!subscription || subscription.status === 'none' || !subscription.plan) return false;
    return this.planRank(id) < this.planRank(subscription.plan);
  }

  private planRank(id: PlanId): number {
    return PLAN_IDS.indexOf(id as KnownPlanId);
  }

  subscriptionEnd(): string {
    const end = this.subscription()?.currentPeriodEnd;
    return end ? this.formatDate(end) : '';
  }

  subscriptionPlanName(): string {
    const id = this.subscription()?.plan;
    return id ? this.plans().find((plan) => plan.id === id)?.name ?? id : '';
  }

  countdownLabel(): string {
    const seconds = this.secondsRemaining();
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
  }

  /** The comparison table's plans, priced for the billing period shown above it. */
  comparisonColumns(): readonly ComparisonColumn[] {
    const p = this.p();
    const price = (id: KnownPlanId) => this.planCatalogStatus() === 'ready'
      ? `${this.formatMoney(this.planPromoPrice(id), this.plan(id).currency)} ${p.perMonth}`
      : '—';
    return [
      { id: 'free', name: p.free, price: `${this.formatMoney(0, 'USD')} ${p.perMonth}` },
      { id: 'starter', name: this.plan('starter').name, price: price('starter') },
      { id: 'pro', name: this.plan('pro').name, price: price('pro') },
      { id: 'enterprise', name: p.enterprise, price: p.custom },
    ];
  }

  /** What each plan includes, kept in step with the cards above it. */
  comparisonSections(): readonly ComparisonSection[] {
    const c = this.p().compare;
    const monthly = (id: KnownPlanId) => `${this.plan(id).creditsPerMonth} ${c.aMonth}`;
    return [
      {
        title: c.making,
        rows: [
          { label: c.credits, cells: [c.freeCredits, monthly('starter'), monthly('pro'), c.customAllowance] },
          { label: c.length, cells: [c.freeLength, c.paidLength, c.paidLength, c.paidLength] },
          { label: c.videoEditor, cells: [true, true, true, true] },
          { label: c.voiceovers, cells: [false, true, true, true] },
        ],
      },
      {
        title: c.models,
        rows: [
          { label: c.freeModel, cells: [true, true, true, true] },
          { label: c.proModel, cells: [false, true, true, true] },
        ],
      },
      {
        title: c.brand,
        rows: [
          { label: 'Brand DNA', cells: [false, true, true, c.multiple] },
          { label: c.versions, cells: [false, true, true, true] },
          { label: c.templates, cells: [false, false, true, true] },
          { label: c.site, cells: [false, false, true, true] },
        ],
      },
      {
        title: c.exportsTitle,
        rows: [
          { label: c.exports, cells: [c.unlimited, c.unlimited, c.unlimited, c.unlimited] },
          { label: c.quality, cells: [c.upTo4k, c.upTo4k, c.upTo4k, c.upTo4k] },
          { label: c.watermark, cells: [false, true, true, true] },
          { label: c.multiFormat, cells: [false, false, true, true] },
        ],
      },
      {
        title: c.support,
        rows: [
          { label: c.support, cells: [c.standard, c.priority, c.priority, c.priorityTeam] },
          { label: c.onboarding, cells: [false, false, false, true] },
          { label: c.lowest, cells: [false, false, false, true] },
        ],
      },
    ];
  }

  planCatalogMessage(): string {
    const buttons = this.p().buttons;
    return this.planCatalogStatus() === 'loading' ? buttons.loading : buttons.unavailablePricing;
  }

  formatMoney(amount: number, currency: string): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
  }

  eligibleWorkspaces(): readonly MotifyWorkspace[] {
    return this.workspaces().filter((workspace) => workspace.kind === 'personal' && workspace.role === 'owner');
  }

  async beginCheckout(planId: KnownPlanId): Promise<void> {
    if (this.initializing() || this.planCatalogStatus() !== 'ready') return;
    const plan = this.plan(planId);
    if (!this.canPurchasePlan(planId)) return;
    const quote = this.planQuote(planId);
    const interval = this.selectedBillingInterval();
    await this.beginPurchase({
      purchase: { plan: planId, interval: this.billingInterval() },
      kind: 'PLAN',
      label: `${plan.name} · ${interval === 'YEAR' ? this.p().yearly : this.p().monthly}`,
      amount: quote.price,
      listAmount: quote.listPrice,
      discount: quote.listPrice - quote.price,
      currency: plan.currency,
      credits: this.planCredits(planId),
      bonusCredits: 0,
      periodDays: interval === 'YEAR' ? plan.yearDays : plan.periodDays,
      interval,
    });
  }

  async beginCreditPackCheckout(pack: CreditPack): Promise<void> {
    await this.beginPurchase({
      purchase: { creditPack: pack.id },
      kind: 'CREDIT_PACK',
      label: pack.name,
      amount: pack.price,
      listAmount: pack.listPrice,
      discount: pack.discount,
      currency: pack.currency,
      credits: pack.credits,
      bonusCredits: pack.bonusAvailable === false ? 0 : pack.firstPurchaseBonusCredits,
      periodDays: null,
      interval: null,
    });
  }

  setPromoInput(value: string): void {
    this.promoInput.set(value);
    this.promoError.set('');
  }

  /** Asks the API whether the typed code works on this purchase, and shows the new total if it does. */
  async applyPromoCode(): Promise<void> {
    const code = this.promoInput().trim();
    const selection = this.selection();
    const workspace = this.workspace();
    if (!code || !selection || !workspace || this.promoChecking()) return;
    this.promoChecking.set(true);
    this.promoError.set('');
    try {
      const quote = await this.billing.quotePromoCode(workspace.id, selection.purchase, code);
      // The buyer may have closed the dialog or picked another purchase while the code was checked.
      if (this.selection() === selection) this.promoQuote.set(quote);
    } catch (error: unknown) {
      if (this.selection() === selection) {
        this.promoQuote.set(null);
        this.promoError.set(this.errorMessage(error, 'We could not check this promo code. Please try again.'));
      }
    } finally {
      this.promoChecking.set(false);
    }
  }

  removePromoCode(): void {
    this.promoQuote.set(null);
    this.promoInput.set('');
    this.promoError.set('');
  }

  async confirmCheckout(): Promise<void> {
    const selection = this.selection();
    if (selection && this.selectedPaymentMethod() === 'bakong-khqr') await this.createCheckout(selection);
  }

  async simulateSandbox(outcome: SandboxOutcome): Promise<void> {
    const payment = this.payment();
    const csrfToken = this.auth.csrfToken();
    if (!payment?.id || payment.mode !== 'sandbox' || !csrfToken || this.simulating()) return;
    this.simulating.set(true);
    try {
      await this.handlePayment(await this.billing.simulatePayment(payment.id, outcome, csrfToken));
    } catch (error: unknown) {
      this.openError(this.errorMessage(error, 'The sandbox payment could not be simulated.'));
    } finally {
      this.simulating.set(false);
    }
  }

  closeCheckout(): void {
    this.stopPolling();
    this.checkoutState.set('idle');
    this.selection.set(null);
    this.payment.set(null);
    this.qrDataUrl.set('');
    this.checkoutError.set('');
    this.pollingNotice.set('');
    this.receipt.set(null);
    this.removePromoCode();
    this.clearCheckoutQuery();
  }

  async downloadReceipt(): Promise<void> {
    const receipt = this.receipt();
    if (receipt) await downloadReceiptPdf(receipt, RECEIPT_SELLER);
  }

  retryCheckout(): void {
    const selection = this.selection();
    this.stopPolling();
    this.payment.set(null);
    this.qrDataUrl.set('');
    if (selection) void this.createCheckout(selection);
  }

  stopBackdrop(event: MouseEvent): void {
    event.stopPropagation();
  }

  purchaseChangesActivePlan(): boolean {
    const selected = this.selection();
    const selectedPlan = this.selectedPlanId();
    const subscription = this.subscription();
    return !!selectedPlan && subscription?.status === 'active'
      && (subscription.plan !== selectedPlan || subscription.interval !== selected?.interval);
  }

  selectedPlanId(): string | null {
    const purchase = this.selection()?.purchase;
    return purchase && 'plan' in purchase ? purchase.plan : null;
  }

  paymentItemLabel(): string {
    const payment = this.payment();
    if (!payment) return this.selection()?.label ?? 'purchase';
    return payment.kind === 'PLAN' && payment.plan
      ? this.plans().find((plan) => plan.id === payment.plan)?.name ?? payment.plan
      : `${payment.credits} credits`;
  }

  totalPackCredits(payment: BillingPayment): number {
    return payment.credits + payment.bonusCredits;
  }

  paymentCreditLabel(payment: BillingPayment): string {
    if (payment.kind === 'PLAN' && payment.interval === 'YEAR') return `${payment.credits} credits each month`;
    return `${this.totalPackCredits(payment)} credits`;
  }

  private async beginPurchase(selection: CheckoutSelection): Promise<void> {
    let currentUser = this.user();
    if (!currentUser) {
      currentUser = await this.auth.currentUser();
      this.user.set(currentUser);
    }
    if (!currentUser) {
      const query = 'plan' in selection.purchase
        ? `checkout=${selection.purchase.plan}&interval=${selection.purchase.interval}`
        : `pack=${encodeURIComponent(selection.purchase.creditPack)}`;
      const claimed = this.promo.applied()?.code;
      const returnUrl = `/pricing?${query}${claimed ? `&promo=${encodeURIComponent(claimed)}` : ''}`;
      this.auth.setPendingReturnUrl(returnUrl);
      await this.router.navigate(['/signup'], { queryParams: { returnUrl } });
      return;
    }

    if (!this.workspaces().length) await this.loadBillingWorkspaces();
    const eligible = this.eligibleWorkspaces();
    if (!eligible.length) {
      this.selection.set(selection);
      this.openError('We could not find your personal workspace. Open Motify once, then try again.');
      return;
    }

    this.selection.set(selection);
    if (!this.workspace() || !eligible.some((candidate) => candidate.id === this.workspace()?.id)) {
      this.workspace.set(this.preferredWorkspace(eligible));
      await this.refreshSubscription();
    }
    this.checkoutError.set('');
    this.selectedPaymentMethod.set('bakong-khqr');
    this.payment.set(null);
    this.removePromoCode();
    this.checkoutState.set('confirming');
    // A code claimed from a sale banner is entered and checked for the buyer, when it works on this purchase.
    const claimed = 'plan' in selection.purchase
      ? this.promo.appliesTo(selection.purchase.plan, selection.purchase.interval)?.code
      : undefined;
    if (claimed) {
      this.promoInput.set(claimed);
      void this.applyPromoCode();
    }
  }

  private async createCheckout(selection: CheckoutSelection): Promise<void> {
    const workspace = this.workspace();
    if (!workspace || !this.eligibleWorkspaces().some((candidate) => candidate.id === workspace.id)) {
      this.openError('Choose an eligible workspace before continuing.');
      return;
    }
    const csrfToken = this.auth.csrfToken();
    if (!csrfToken) {
      this.openError('Your session needs to be refreshed. Sign in again and retry the purchase.');
      return;
    }

    this.checkoutState.set('creating');
    this.checkoutError.set('');
    try {
      // Only a code the API accepted is sent, so a half-typed one never blocks the purchase.
      const payment = await this.billing.createCheckout(workspace.id, selection.purchase, csrfToken, this.promoQuote()?.code);
      await this.showPendingPayment(payment);
      this.clearCheckoutQuery();
    } catch (error: unknown) {
      // The code ran out or expired after it was applied. Back to the review with it removed, so the buyer
      // sees the full price before paying it; retrying from the error screen would skip that step.
      if (this.promoQuote() && this.errorCode(error)?.startsWith('PROMO_CODE_')) {
        this.promoQuote.set(null);
        this.promoError.set(this.errorMessage(error, 'This promo code can no longer be used.'));
        this.checkoutState.set('confirming');
        return;
      }
      this.openError(this.errorMessage(error, 'We could not start the Bakong checkout. Please try again.'));
    }
  }

  private async initialize(): Promise<void> {
    await Promise.all([this.loadPlans(), this.loadCreditPacks()]);

    const user = await this.auth.currentUser();
    if (this.destroyed) return;
    this.user.set(user);
    if (user) {
      await this.loadBillingWorkspaces();
      await this.refreshSubscription();
    }
    this.initializing.set(false);

    const requestedPlan = this.route.snapshot.queryParamMap.get('checkout');
    const requestedInterval = this.route.snapshot.queryParamMap.get('interval');
    if (requestedInterval === 'year' || requestedInterval === 'month') this.billingInterval.set(requestedInterval);
    if (this.isPlanId(requestedPlan) && this.planCatalogStatus() === 'ready' && this.canPurchasePlan(requestedPlan)) {
      await this.beginCheckout(requestedPlan);
      return;
    }
    const requestedPack = this.route.snapshot.queryParamMap.get('pack');
    const pack = this.creditPacks().find((candidate) => candidate.id === requestedPack);
    if (pack) await this.beginCreditPackCheckout(pack);
  }

  private async loadPlans(): Promise<void> {
    try {
      const plans = await this.billing.listPlans();
      if (PLAN_IDS.every((id) => plans.some((plan) => plan.id === id))) {
        this.plans.set(plans);
        this.planCatalogStatus.set('ready');
      } else {
        this.planCatalogStatus.set('unavailable');
      }
    } catch {
      this.planCatalogStatus.set('unavailable');
    }
  }

  private async loadCreditPacks(): Promise<void> {
    try {
      this.creditPacks.set(await this.billing.listCreditPacks());
      this.packCatalogStatus.set('ready');
    } catch {
      this.packCatalogStatus.set('unavailable');
    }
  }

  private async loadBillingWorkspaces(): Promise<void> {
    try {
      const workspaces = await this.billing.listWorkspaces();
      this.workspaces.set(workspaces);
      if (!this.workspace() || !workspaces.some((candidate) => candidate.id === this.workspace()?.id)) {
        this.workspace.set(this.preferredWorkspace(workspaces));
        await this.refreshSubscription();
      }
    } catch {
      this.workspaces.set([]);
      this.workspace.set(null);
    }
  }

  private preferredWorkspace(workspaces: readonly MotifyWorkspace[]): MotifyWorkspace | null {
    return workspaces.find((candidate) => candidate.kind === 'personal' && candidate.role === 'owner')
      ?? null;
  }

  private async refreshSubscription(): Promise<void> {
    const workspace = this.workspace();
    if (!workspace) {
      this.subscription.set(null);
      return;
    }
    try {
      this.subscription.set(await this.billing.getSubscription(workspace.id));
    } catch {
      this.subscription.set(null);
    }
  }

  private async showPendingPayment(payment: BillingPayment): Promise<void> {
    const selected = this.selection();
    this.payment.set(payment);
    this.checkoutState.set('pending');
    this.updateCountdown();
    const expectedAmount = this.promoQuote()?.amount ?? selected?.amount;
    if (selected && (expectedAmount !== payment.amount || selected.credits !== payment.credits)) {
      this.pollingNotice.set('Resuming an existing checkout at the amount and credit grant shown on this QR.');
    } else {
      this.pollingNotice.set('');
    }
    if (payment.qr) {
      const { default: QRCode } = await import('qrcode');
      this.qrDataUrl.set(await QRCode.toDataURL(payment.qr, {
        width: 300,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: { dark: '#070b18', light: '#ffffff' },
      }));
    }
    this.countdownTimer = window.setInterval(() => this.updateCountdown(), 1_000);
    this.schedulePoll(1_000);
  }

  private schedulePoll(delay: number): void {
    this.pollTimer = window.setTimeout(() => void this.pollPayment(), delay);
  }

  private async pollPayment(): Promise<void> {
    const current = this.payment();
    if (!current?.id || this.destroyed || this.checkoutState() !== 'pending') return;
    try {
      await this.handlePayment(await this.billing.getPayment(current.id));
    } catch {
      this.pollingNotice.set('Connection interrupted. We’ll keep checking for your payment.');
      this.schedulePoll(8_000);
    }
  }

  private async handlePayment(payment: BillingPayment): Promise<void> {
    if (this.destroyed) return;
    this.payment.set(payment);
    this.pollingNotice.set('');
    if (payment.status === 'PAID') {
      this.stopPolling();
      this.checkoutState.set('paid');
      if (payment.subscription) this.subscription.set(payment.subscription);
      await this.loadReceipt(payment.id);
      return;
    }
    if (payment.status === 'EXPIRED') {
      this.stopPolling();
      this.checkoutState.set('expired');
      return;
    }
    if (payment.status === 'FAILED') {
      this.stopPolling();
      this.checkoutState.set('failed');
      return;
    }
    this.schedulePoll(4_000);
  }

  private async loadReceipt(paymentId: string): Promise<void> {
    try {
      const receipt = await this.billing.getReceipt(paymentId);
      // The dialog may have been closed, or another checkout opened, while it loaded.
      if (!this.destroyed && this.payment()?.id === paymentId) this.receipt.set(receipt);
    } catch {
      // The success message stands on its own; the receipt stays at /receipt?payment=<id>.
      this.receipt.set(null);
    }
  }

  private updateCountdown(): void {
    const expiresAt = this.payment()?.expiresAt;
    if (!expiresAt) return;
    this.secondsRemaining.set(Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1_000)));
  }

  private stopPolling(): void {
    if (this.pollTimer !== undefined) window.clearTimeout(this.pollTimer);
    if (this.countdownTimer !== undefined) window.clearInterval(this.countdownTimer);
    this.pollTimer = undefined;
    this.countdownTimer = undefined;
  }

  private openError(message: string): void {
    this.stopPolling();
    this.checkoutError.set(message);
    this.checkoutState.set('error');
  }

  private clearCheckoutQuery(): void {
    if (!this.route.snapshot.queryParamMap.has('checkout') && !this.route.snapshot.queryParamMap.has('pack')) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { checkout: null, pack: null, interval: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private isPlanId(value: string | null): value is KnownPlanId {
    return value !== null && PLAN_IDS.includes(value as KnownPlanId);
  }

  private errorCode(error: unknown): string | undefined {
    if (!(error instanceof HttpErrorResponse)) return undefined;
    return (error.error as { error?: { code?: string } } | null)?.error?.code;
  }

  private errorMessage(error: unknown, fallback: string): string {
    if (!(error instanceof HttpErrorResponse)) return fallback;
    const apiError = (error.error as { error?: { message?: string } } | null)?.error;
    return apiError?.message || fallback;
  }
}
