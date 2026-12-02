/**
 * English copy. `messages.km.ts` must have exactly this shape (it is typed as
 * `Messages`), so a key added here and forgotten in Khmer fails the build.
 *
 * Structural data (links, videos, ids) stays in the components; only words live
 * here. Lists that pair with a component's data are keyed by its id.
 */
import { pricingEn } from './pricing.en';

export const en = {
  pricing: pricingEn,

  login: {
    checkInbox: 'Check your inbox',
    codeSentTo: 'Enter the verification code sent to',
    code: 'Verification code',
    enterCode: 'Enter code',
    verifying: 'Verifying…',
    verify: 'Verify email',
    noCode: 'No code?',
    resend: 'Resend it',
    backToLogin: 'Back to log in',
    promptWaiting: 'Your prompt is waiting',
    signupTitle: 'Turn a sentence into a video',
    welcomeBack: 'Welcome back',
    promptWaitingBody: 'Log in or create an account and Tiffy starts on it right away.',
    signupBody: 'You describe it. Motify makes it.',
    loginBody: 'Log in to keep making videos with Motify.',
    google: 'Continue with Google',
    orEmail: 'or use email',
    email: 'Email',
    emailPlaceholder: 'Email address',
    password: 'Password',
    passwordNew: 'Password (8+ characters)',
    hidePassword: 'Hide password',
    showPassword: 'Show password',
    agreeA: 'I agree to the',
    terms: 'Terms of Service',
    and: 'and',
    privacy: 'Privacy Policy',
    creating: 'Creating account…',
    create: 'Create account',
    loggingIn: 'Logging in…',
    loginEmail: 'Log in with email',
    byContinuing: 'By continuing',
    withGoogle: ' with Google',
    youAgree: ', you agree to the',
    haveAccount: 'Already have an account?',
    logIn: 'Log in',
    newTo: 'New to Motify?',
    errors: {
      missing: 'Enter your email and password to continue.',
      short: 'Choose a password of at least 8 characters.',
      terms: 'Agree to the Terms & Conditions and Privacy Policy to create an account.',
      code: 'Enter the 6–10 digit code from your email.',
      resent: 'A new code was sent.',
      exists: 'That account already exists. Log in instead.',
      signupFailed: 'We could not create your account. Check your details and try again.',
      loginFailed: 'We could not sign you in. Check your details and try again.',
    },
  },

  lang: {
    label: 'Language',
    km: 'ខ្មែរ',
    en: 'EN',
    switchTo: 'ភាសាខ្មែរ',
    switchAria: 'Change language to Khmer',
  },

  nav: {
    homeAria: 'Motify home',
    primaryAria: 'Primary navigation',
    templates: 'Templates',
    resources: 'Resources',
    partners: 'Partners',
    about: 'About',
    pricing: 'Pricing',
    featuredTitle: 'Motion Templates',
    featuredNew: 'New',
    featuredBody: 'Preview finished examples and customize their prompts',
    startHere: 'Start Here',
    startHereBody: 'Your first video',
    brandDna: 'Brand DNA',
    brandDnaBody: 'Voice, visuals, assets, audience',
    playbooks: 'Playbooks',
    playbooksBody: 'Ads, launches, and campaigns',
    videoCraft: 'Video Craft',
    videoCraftBody: 'Hooks, pacing, text, and CTAs',
    blog: 'Blog',
    blogBody: 'Video marketing guides and ideas',
    help: 'Help',
    helpBody: 'Inputs, export, and troubleshooting',
    account: 'Motify account',
    openMotify: 'Open Motify',
    loggingOut: 'Logging out…',
    logOut: 'Log out',
    logIn: 'Log in',
    start: 'Start free',
    toggle: 'Toggle navigation',
  },

  promo: {
    aria: 'Sale',
    off: '% off',
    everyPlan: 'every plan',
    timeLeft: 'Time left',
    d: 'd',
    h: 'h',
    m: 'm',
    s: 's',
    use: 'Use',
    hide: 'Hide sale banner',
  },

  composer: {
    label: 'Describe your video',
    placeholder: 'Describe your product, offer, or idea…',
    enter: 'Enter',
    toCreate: 'to create',
    create: 'Create',
  },

  hero: {
    lead: 'Make ad ',
    word: 'videos',
    rest: '',
    dim: 'as easy as sending a message.',
    sub: 'Tell Motify what you sell. Get a vertical video in Khmer, with captions and a voiceover, ready to post on TikTok and Facebook.',
    primary: 'Make my first video free',
    proof: ['Khmer voiceover', 'Easy to use', '30 free credits, no card'],
    examplesLabel: 'Examples',
    examplesAria: 'Choose an example video',
  },

  demos: {
    ad: {
      label: 'Product ad',
      prompt: 'A 15-second vertical ad for our new spicy chips flavor. Bold Khmer headline, fast cuts, fire and lime colors, end on the price and our Facebook page.',
      caption: 'Motiks Spicy Curls ad',
    },
    launch: {
      label: 'New launch',
      prompt: 'A 30-second launch video for our new booking app. Show how customers book in three taps, then end on our logo and “Download now”.',
      caption: 'TobSar product launch',
    },
    demo: {
      label: 'How it works',
      prompt: 'A calm, clear walkthrough of our banking app: sign in, check balance, send money. Khmer captions.',
      caption: 'Morakot CBS core banking walkthrough',
    },
    motion: {
      label: 'Story',
      prompt: "A 15-second animated short: a paper boat sails across a night puddle toward the moon's reflection.",
      caption: 'Paper Moon',
    },
  },

  reel: {
    aria: 'Videos made with Motify',
    madeWith: 'made with Motify',
  },

  trust: {
    aria: 'Recognized and supported by partners',
    label: 'Recognized & supported by',
  },

  highlights: {
    title: 'Made with Motify.',
    of: 'of',
    madeWith: 'made with Motify',
    chooseAria: 'Choose a video',
    show: 'Show',
    pause: 'Pause videos',
    play: 'Play videos',
    previous: 'Previous video',
    next: 'Next video',
    categories: {
      saas: 'App video',
      ad: 'Ad',
      motion: 'Motion graphics',
      demo: 'Product demo',
      launch: 'Launch video',
    },
  },

  local: {
    eyebrow: 'Made for Cambodia',
    title: 'Khmer from the first word ',
    dim: 'to the last frame.',
    lead: 'Write your idea in Khmer and get a vertical video ready for TikTok and Facebook. With most free apps you type the Khmer text, find a voice, and add captions yourself. Motify does that part for you.',
    points: [
      {
        title: 'Khmer everywhere',
        body: 'The app, your prompts, the headlines, and the captions, all in Khmer, with fonts that render it correctly.',
      },
      {
        title: 'Khmer voiceover',
        body: 'A natural Khmer voice reads your script, powered by KiriTTS. No recording booth, no voice actor.',
      },
      {
        title: 'Vertical first',
        body: '9:16 for TikTok, Facebook Reels, and Instagram, with a hook in the first second and captions on every line.',
      },
    ],
    films: {
      title: 'For every season, in Khmer',
      lead: 'New Year greetings, festival posts, menu ads, and year-end sales: the videos Cambodian shops post all year, with Khmer that reads correctly.',
      items: [
        { title: 'Khmer New Year', note: 'A New Year greeting' },
        { title: 'Water Festival', note: 'A festival post' },
        { title: 'Iced coffee', note: 'A café menu ad' },
        { title: 'Christmas sale', note: 'A seasonal sale' },
      ],
    },
  },

  solutions: {
    title: 'Make ads, product videos, and explainers. ',
    dim: 'From an idea, your phone footage, or a Photoshop file.',
    beta: 'Beta',
    items: {
      'motion-graphics': {
        name: 'Motion Graphics AI',
        title: 'Type an idea. Get a finished video.',
        body: 'turns a few plain words into an ad, launch video, or explainer. It writes the story, plans every scene, and animates it in your brand.',
        features: [
          { title: 'Planned for you', body: 'Your brief becomes named scenes, from the hook to the end card.' },
          { title: 'Always on-brand', body: 'Your logo, colors, type, and voice from Brand DNA, in every video.' },
          { title: 'Every format', body: '9:16, 4:5, 1:1, and 16:9, exported as MP4 for every channel.' },
        ],
        cta: 'Make a video',
        linkLabel: 'Explore Motion Graphics AI',
      },
      'video-editor': {
        name: 'AI Video Editor',
        title: 'Upload phone clips. Get an edited video.',
        body: 'turns product shots, interviews, and shop footage into a finished promo. It cuts between sentences and adds captions, titles, and motion graphics.',
        features: [
          { title: 'Cuts between words', body: 'Every clip is read word by word, so nobody is cut off mid-sentence.' },
          { title: 'Captions that move', body: 'Animated captions in Khmer, English, or both, styled your way.' },
          { title: 'Edit by chatting', body: 'Ask Tiffy for a shorter intro or more energy, or edit it by hand.' },
        ],
        cta: 'Try the AI Video Editor',
        linkLabel: 'How it works',
      },
      'psd-to-video': {
        name: 'PSD to Video',
        title: 'Bring a Photoshop design. Watch it move.',
        body: 'animates the poster or post your designer already made. Every layer arrives exactly where it was placed, and only the motion is new.',
        features: [
          { title: 'Every layer kept', body: 'Type, images, masks, and layer styles, exactly where you placed them.' },
          { title: 'Matched to Photoshop', body: 'The import is checked against Photoshop’s own preview of the design.' },
          { title: 'Motion only', body: 'Say how it should move, or let Motify decide. The design stays untouched.' },
        ],
        cta: 'Try PSD to Video',
        linkLabel: 'How it works',
      },
    },
  },

  bento: {
    title: 'Studio-quality video. ',
    dim: 'Without the studio.',
    brandTitle: 'On-brand by default',
    brandBody: 'Brand DNA keeps your colors, type, logo, and voice in every video.',
    formatsTitle: 'Every format, one idea',
    formatsBody: 'For TikTok, Facebook, Reels, Stories, and your website.',
    chatYou: 'Make the hook punchier and end on our Facebook page.',
    chatTiffy: 'Done. Updated the opening and the end card.',
    chatTitle: 'Refine by chatting',
    chatBody: 'Ask Tiffy to change the pacing, text, music, or style, in Khmer or English.',
    exportFile: 'new-year-sale.mp4',
    exportReady: 'Ready',
    exportTitle: 'Ready to post',
    exportBody: 'Export MP4 for ads, social posts, and your website.',
  },

  workflow: {
    title: 'Start from a template.',
    viewAll: 'View all templates',
  },

  teams: {
    title: 'Built for small businesses, ',
    dim: 'and the people who market them.',
    lead: 'Motify makes ads, product videos, and explainers without a studio, a freelancer, or editing software.',
    makesAria: 'What they make',
    cards: [
      {
        team: 'Shops & small businesses',
        promise: 'sell more online.',
        body: 'Turn product photos and the clips on your phone into videos that make your offer clear. Post every day without hiring an editor.',
        makes: ['Product ads', 'Sale videos', 'Menu & price videos'],
        linkLabel: 'AI product videos',
      },
      {
        team: 'Marketing teams',
        promise: 'ship every campaign on time.',
        body: 'Go from one brief to ads and launch videos in 9:16, 4:5, 1:1, and 16:9, all on-brand, and revise them by chat instead of opening a new ticket.',
        makes: ['Animated ads', 'Launch videos', 'Social clips'],
        linkLabel: 'AI motion graphics',
      },
      {
        team: 'Agencies & freelancers',
        promise: 'deliver more for every client.',
        body: 'Keep a Brand DNA for each client, animate the PSDs your designers already made, and turn feedback into revisions in minutes.',
        makes: ['Client ads', 'Animated posters', 'Fast revisions'],
        linkLabel: 'Animate client PSDs',
      },
    ],
  },

  faq: {
    title: 'Questions, answered.',
    items: [
      {
        question: 'What is Motify?',
        answer:
          'Motify is an AI video maker for businesses. Describe what you sell in Khmer or English, upload your footage, or import a Photoshop design, and Motify makes an on-brand video you refine by chatting and export as MP4.',
      },
      {
        question: 'Does Motify work in Khmer?',
        answer:
          'Yes, Khmer first. The app is in Khmer, you can write your prompts in Khmer, and Motify puts Khmer headlines, captions, and a Khmer voiceover in your video.',
      },
      {
        question: 'Who is Motify for?',
        answer:
          'Shops, restaurants, cafés, beauty brands, real estate agents, and tour companies that need to post videos every week, plus the marketing teams and agencies that work for them. No editing experience is needed.',
      },
      {
        question: 'Can Motify make videos in my brand’s style?',
        answer:
          'Yes. Brand DNA saves your colors, type, logo, and voice once, or reads them from your website or Facebook page, and Motify applies them to every video automatically.',
      },
      {
        question: 'Can Motify edit my own footage?',
        answer:
          'Yes, in beta. Upload the clips from your phone and the AI video editor cuts them into a promo video, between words, with captions, titles, and B-roll. Then refine it by chatting.',
      },
      {
        question: 'Which formats can I export?',
        answer:
          'Vertical 9:16 for TikTok, Facebook Reels, and Stories, plus 4:5, 1:1, and 16:9, exported as MP4. You can use them in paid ads and client work.',
      },
      {
        question: 'Why not just use a free app?',
        answer:
          'Free editors leave the hard part to you: writing the script, laying out Khmer text, and recording a voice. Motify writes, designs, and voices the whole video from one sentence, in Khmer.',
      },
      {
        question: 'Do I need a card to try Motify?',
        answer: 'No. Start free, describe your first video, and see the draft before paying anything.',
      },
    ],
  },

  closing: {
    title: 'Your next video ',
    dim: 'is one sentence away.',
    note: 'Start free. No card required.',
  },

  footer: {
    tagline: 'Video ads and product videos, made easy for small businesses, marketers, and agencies.',
    socialAria: 'Motify social profiles',
    columnsAria: 'Footer navigation',
    solutions: 'Solutions',
    aiMotion: 'AI motion graphics',
    productAnimations: 'Product videos',
    videoEditor: 'AI video editor',
    psdToVideo: 'PSD to video',
    vsAfterEffects: 'vs After Effects',
    vsCanva: 'vs Canva',
    vsSynthesia: 'vs Synthesia',
    resources: 'Resources',
    library: 'Resource library',
    blog: 'Blog',
    templates: 'Motion templates',
    brandDna: 'Brand DNA',
    playbooks: 'Playbooks',
    videoCraft: 'Video craft',
    help: 'Help',
    startHere: 'Start Here',
    helpFaq: 'Help & FAQ',
    inputs: 'Supported inputs',
    export: 'Export & rendering',
    availability: 'Feature availability',
    company: 'Company',
    pricing: 'Pricing',
    about: 'About',
    partners: 'Partners',
    contact: 'Contact',
    support: 'Support',
    legal: 'Legal',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    refund: 'Refund Policy',
    rights: 'Motify. All rights reserved.',
  },

  seo: {
    landingTitle: 'AI Video Ads for Small Businesses, in Khmer | Motify',
    landingDescription:
      'Motify makes video ads, product videos, and explainers for small businesses with AI, in Khmer or English, vertical for TikTok and Facebook, with Khmer voiceover.',
  },
};

export type Messages = typeof en;
