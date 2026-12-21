import { Routes } from '@angular/router';
import { LandingPageComponent } from './features/landing-page/landing-page.component';
import { NotFoundPageComponent } from './features/not-found/not-found-page.component';

const loadLoginPage = () =>
  import('./features/login/login-page.component').then((module) => module.LoginPageComponent);

const loadAboutPage = () =>
  import('./features/about/about-page.component').then((module) => module.AboutPageComponent);

const loadContactPage = () =>
  import('./features/contact/contact-page.component').then((module) => module.ContactPageComponent);

const loadPartnersPage = () =>
  import('./features/partners/partners-page.component').then((module) => module.PartnersPageComponent);

const loadPricingPage = () =>
  import('./features/pricing/pricing-page.component').then((module) => module.PricingPageComponent);

const loadHelpPage = () =>
  import('./features/resources/help-page.component').then((module) => module.HelpPageComponent);

const loadHelpTopicPage = () =>
  import('./features/resources/help-topic-page.component').then((module) => module.HelpTopicPageComponent);

const loadResourceCategoryPage = () =>
  import('./features/resources/resource-category-page.component').then((module) => module.ResourceCategoryPageComponent);

const loadResourcesHubPage = () =>
  import('./features/resources/resources-hub-page.component').then((module) => module.ResourcesHubPageComponent);

const loadSolutionPage = () =>
  import('./features/solutions/solution-page.component').then((module) => module.SolutionPageComponent);

const loadComparisonPage = () =>
  import('./features/compare/comparison-page.component').then((module) => module.ComparisonPageComponent);

const loadLegalPage = () =>
  import('./features/legal/legal-page.component').then((module) => module.LegalPageComponent);

const loadBlogIndexPage = () =>
  import('./features/blog/blog-index-page.component').then((module) => module.BlogIndexPageComponent);

const loadBlogArticlePage = () =>
  import('./features/blog/blog-article-page.component').then((module) => module.BlogArticlePageComponent);

const loadTemplateGalleryPage = () =>
  import('./features/templates/template-gallery-page.component').then(
    (module) => module.TemplateGalleryPageComponent,
  );

const loadTemplateCustomizePage = () =>
  import('./features/templates/template-customize-page.component').then(
    (module) => module.TemplateCustomizePageComponent,
  );

const loadReceiptPage = () =>
  import('./features/receipt/receipt-page.component').then((module) => module.ReceiptPageComponent);

const blogArticleRoutes: Routes = [
  ['best-ai-video-tools-product-hunt-launch', 'AI Video Tools for Product Hunt Launches (2026) | Motify'],
  ['best-ai-video-generators-product-launches', 'AI Video Generators for Product Launches (2026) | Motify'],
  ['product-hunt-launch-checklist', 'Product Hunt Launch Checklist: Complete 2026 Guide | Motify'],
  ['product-launch-video-script-templates', '7 Product Launch Video Scripts You Can Copy | Motify'],
  ['scale-saas-content-engine-ai-video', 'Build a Scalable SaaS AI Video Content Engine | Motify'],
  ['landing-page-video-conversion-patterns', '5 Landing Page Video Patterns for Better Conversion | Motify'],
  ['saas-video-marketing-trends-2026', 'SaaS Video Marketing Trends That Matter in 2026 | Motify'],
  ['make-product-launch-video-that-converts', 'How to Make a Product Launch Video That Converts | Motify'],
  ['best-ai-tools-saas-explainer-videos', 'Best AI Tools for SaaS Explainer Videos (2026) | Motify'],
  ['create-app-launch-video-without-editing-skills', 'Create an App Launch Video Without Editing Skills | Motify'],
].map(([slug, title]) => ({
  path: `blog/${slug}`,
  loadComponent: loadBlogArticlePage,
  data: { slug },
  title,
}));

export const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent,
    title: 'Agentic AI Video Editor: Save Hours on Every Video | Motify',
  },
  {
    path: 'login',
    loadComponent: loadLoginPage,
    title: 'Log in to Motify',
  },
  {
    path: 'signup',
    loadComponent: loadLoginPage,
    data: { mode: 'signup' },
    title: 'Sign up for Motify',
  },
  {
    path: 'about',
    loadComponent: loadAboutPage,
    title: 'About Motify | AI Motion Graphics Generator',
  },
  {
    path: 'contacts',
    loadComponent: loadContactPage,
    title: 'Contact the founder | Motify',
  },
  { path: 'contact', redirectTo: 'contacts' },
  {
    path: 'partners',
    loadComponent: loadPartnersPage,
    title: 'Partner with Motify | Agencies, Creators & Tech Partners',
  },
  {
    path: 'ai-motion-graphics-generator',
    loadComponent: loadSolutionPage,
    data: { solution: 'motion-graphics' },
    title: 'AI Motion Graphics Generator | Motify',
  },
  {
    path: 'software-product-video-generator',
    loadComponent: loadSolutionPage,
    data: { solution: 'software-product' },
    title: 'AI Product Animation Generator | Motify',
  },
  {
    path: 'ai-video-editor',
    loadComponent: loadSolutionPage,
    data: { solution: 'video-editor' },
    title: 'AI Video Editor for Promo Videos | Motify',
  },
  {
    path: 'psd-to-video',
    loadComponent: loadSolutionPage,
    data: { solution: 'psd-to-video' },
    title: 'PSD to Video: Animate Photoshop Designs | Motify',
  },
  // The old video editor URL keeps its search value by pointing at the new page.
  {
    path: 'canvas-ai-video-editor',
    redirectTo: 'ai-video-editor',
  },
  // Retired pages; vercel.json answers these with permanent redirects too.
  { path: 'ai-saas-launch-video-generator', redirectTo: 'ai-motion-graphics-generator' },
  { path: 'resources/prompt-templates', redirectTo: 'templates' },
  { path: 'resources/storyboard-generator', redirectTo: 'resources' },
  { path: 'compare/video-agency', redirectTo: '' },
  { path: 'resources/examples', redirectTo: 'templates' },
  {
    path: 'compare/after-effects',
    loadComponent: loadComparisonPage,
    data: { comparison: 'after-effects' },
    title: 'Motify vs After Effects for Product Videos',
  },
  {
    path: 'compare/canva',
    loadComponent: loadComparisonPage,
    data: { comparison: 'canva' },
    title: 'Motify vs Canva AI Video for Motion Graphics',
  },
  {
    path: 'compare/synthesia',
    loadComponent: loadComparisonPage,
    data: { comparison: 'synthesia' },
    title: 'Motify vs Synthesia for Product Videos',
  },
  {
    path: 'resources',
    loadComponent: loadResourcesHubPage,
    title: 'Motion Graphics Resources | Motify',
  },
  {
    path: 'templates/customize/:slug',
    loadComponent: loadTemplateCustomizePage,
    data: { preload: true },
    title: 'Customize Motion Design Template | Motify',
  },
  {
    path: 'templates',
    loadComponent: loadTemplateGalleryPage,
    data: { preload: true },
    title: 'Motion Design Templates | Motify',
  },
  {
    // The gallery with one template's preview open; the page sets its own title.
    path: 'templates/:slug',
    loadComponent: loadTemplateGalleryPage,
  },
  {
    path: 'resources/start-here',
    loadComponent: loadResourceCategoryPage,
    data: { category: 'start-here' },
    title: 'Start Here | Motify Resources',
  },
  {
    path: 'resources/brand-dna',
    loadComponent: loadResourceCategoryPage,
    data: { category: 'brand-dna' },
    title: 'Brand DNA | Motify Resources',
  },
  {
    path: 'resources/playbooks',
    loadComponent: loadResourceCategoryPage,
    data: { category: 'playbooks' },
    title: 'Motion Graphics Playbooks | Motify Resources',
  },
  {
    path: 'resources/video-craft',
    loadComponent: loadResourceCategoryPage,
    data: { category: 'video-craft' },
    title: 'Video Craft | Motify Resources',
  },
  {
    path: 'blog',
    loadComponent: loadBlogIndexPage,
    title: 'Motion Graphics & Video Marketing Blog | Motify',
  },
  ...blogArticleRoutes,
  {
    path: 'help',
    loadComponent: loadHelpPage,
    title: 'Help & Product Guidance | Motify',
  },
  {
    path: 'help/account',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'account' },
    title: 'Account & Credits | Motify Help',
  },
  {
    path: 'help/brand-dna',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'brand-dna' },
    title: 'Brand DNA Setup | Motify Help',
  },
  {
    path: 'help/inputs',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'inputs' },
    title: 'Supported Inputs | Motify Help',
  },
  {
    path: 'help/export',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'export' },
    title: 'Export & Rendering | Motify Help',
  },
  {
    path: 'help/troubleshooting',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'troubleshooting' },
    title: 'Troubleshooting | Motify Help',
  },
  {
    path: 'help/availability',
    loadComponent: loadHelpTopicPage,
    data: { topic: 'availability' },
    title: 'Feature Availability | Motify Help',
  },
  {
    path: 'help/:topic',
    loadComponent: loadHelpTopicPage,
    title: 'Help Center | Motify',
  },
  {
    path: 'pricing',
    loadComponent: loadPricingPage,
    title: 'AI Video Generator Pricing | Motify',
  },
  {
    // One page for every receipt: the payment id is the `payment` query parameter.
    path: 'receipt',
    loadComponent: loadReceiptPage,
    title: 'Receipt | Motify',
  },
  {
    path: 'terms',
    loadComponent: loadLegalPage,
    data: { document: 'terms' },
    title: 'Terms and Conditions | Motify',
  },
  {
    path: 'privacy',
    loadComponent: loadLegalPage,
    data: { document: 'privacy' },
    title: 'Privacy Policy | Motify',
  },
  {
    path: 'refund-policy',
    loadComponent: loadLegalPage,
    data: { document: 'refund' },
    title: 'Refund Policy | Motify',
  },
  {
    path: '404',
    component: NotFoundPageComponent,
    title: 'Page Not Found | Motify',
  },
  {
    path: '**',
    component: NotFoundPageComponent,
    title: 'Page Not Found | Motify',
  },
];
