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
    features: 'Features',
    how: 'How it works',
    faq: 'FAQ',
    contact: 'Contact',
    join: 'Join the waitlist',
    joinShort: 'Join',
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
    title: 'Edit your video ',
    dim: 'by telling AI.',
    sub: 'Drop in your footage, describe what you want, and let Motify handle everything.',
    note: 'Free to join. We’ll email you when your invite is ready.',
    app: {
      aria: 'The Motify editor. Your footage sits on the left and the cut plays in the middle. A clip is selected: on the right its motion has keyframes and an easing curve, and over it on the timeline someone asked Edit with AI for a slow zoom. Below, the timeline shows a hook title, word-by-word captions, B-roll and the clips.',
      project: 'Why I quit scrolling',
      saved: 'Saved',
      export: 'Export',
      rail: { clips: 'Clips', text: 'Text', audio: 'Audio', settings: 'Settings' } as Record<string, string>,
      footage: 'Your footage',
      import: 'Import',
      props: {
        title: 'Properties',
        clip: 'Clip',
        tabs: ['Motion', 'Colour', 'Mask', 'Animate'],
        rows: { x: 'Position X', y: 'Position Y', scale: 'Scale', rotate: 'Rotation', opacity: 'Opacity' } as Record<string, string>,
        easing: 'Easing',
        curve: 'Ease in and out',
      },
      ai: {
        title: 'Edit this clip with AI',
        ask: 'Slow zoom in while I talk',
        done: 'Done. Scale 100% to 115%, eased.',
      },
      tools: { split: 'Split', text: 'Text', silences: 'Remove silences', fillers: 'Remove fillers', captions: 'Captions' },
      tracks: { titles: 'Titles', captions: 'Captions', overlay: 'Overlay', video: 'Video' },
      hook: 'WAIT FOR IT',
      captionWords: ['why', 'I', 'quit', 'scrolling'],
    },
  },

  waitlist: {
    label: 'Email address',
    placeholder: 'Your email address',
    join: 'Join the waitlist',
    joining: 'Joining…',
    invalid: 'Enter a valid email address.',
    failed: 'We couldn’t add you just now. Try again in a moment.',
    done: 'You’re on the list.',
    already: 'You’re already on the list.',
    inLine: 'in line',
    waiting: 'people waiting',
    refer: 'Want in sooner? Every friend who joins with your link moves you up the line.',
    yourLink: 'Your invite link',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share',
    shareText: 'I just joined the waitlist for Motify, an AI editor that turns phone footage into finished videos. Join with my link:',
    friend: 'friend has joined with your link',
    friends: 'friends have joined with your link',
    notYou: 'Not you? Use another email',
    next: 'We’ll email you when your invite is ready, and about the launch. Nothing else.',
  },

  contactPage: {
    seoTitle: 'Contact the founder | Motify',
    seoDescription: 'Questions, ideas or partnerships? Talk to the founder of Motify on Telegram or by email.',
    title: 'Questions or ideas? ',
    dim: 'Talk to the founder.',
    telegram: 'Telegram',
    telegramAction: 'Message on Telegram',
    email: 'Email',
    emailAction: 'Send an email',
  },

  platforms: {
    label: 'Made for the apps you post on',
  },

  features: {
    title: 'It does the editing. ',
    dim: 'You get your evenings back.',
    transcript: {
      title: 'No more awkward pauses',
      body: 'The ums, the silences and the bad takes are cut out for you.',
      file: 'talk.mov',
      pause: 'pause',
      retake: 'Retake',
      lines: [
        [
          { kind: 'cut', text: 'Um, so' },
          { kind: 'say', text: 'every morning we bake the bread ourselves,' },
        ],
        [
          { kind: 'pause', text: '1.8s' },
          { kind: 'say', text: 'and we roast our own coffee' },
        ],
        [{ kind: 'retake', text: 'right here on… sorry, again' }],
        [{ kind: 'say', text: 'right here on our street.' }],
      ],
    },
    captions: {
      title: 'Captions, done',
      body: 'Every word captioned and timed, with the important ones popping out.',
      words: ['this', 'changes', 'everything'],
    },
    khmer: {
      title: 'Speaks Khmer too',
      body: 'Captions in English, Khmer, or both. Khmer text always looks right.',
      km: 'នំប៉័ងដុតថ្មីរៀងរាល់ព្រឹក',
      en: 'Fresh bread every morning',
      both: 'Both',
    },
    broll: {
      title: 'The right shot at the right moment',
      body: 'Talk about your shop and the video shows your shop.',
      said: ['we’re right in', 'the heart of the city', 'so come by'],
      clip: 'city.mov',
    },
    transitions: {
      title: 'Looks professionally edited',
      body: 'Smooth transitions and punchy effects, only where they fit.',
      items: ['Whip pan', 'Film burn', 'Punch-in', 'Glitch cut'],
    },
    chat: {
      title: 'Just ask for changes',
      body: 'Want it shorter or livelier? Say so, and it’s done in seconds.',
      ask: 'Make the intro shorter',
      reply: 'Done. Intro trimmed from 6s to 3s.',
    },
  },

  steps: {
    title: 'Three steps, a few minutes. ',
    dim: 'Send your clips, ask for changes, then post.',
    prompt: 'Cut my talk into a TikTok with captions',
    clips: ['talk.mov', 'city.mov'],
    cutting: 'Cutting your first version…',
    ask: 'Make the key words yellow',
    reply: 'Done. 6 key words highlighted.',
    caption: ['this', 'changes', 'everything'],
    exporting: 'Exporting',
    ready: 'Ready · 1080×1920 MP4',
    platforms: ['TikTok', 'Reels', 'Facebook'],
    items: [
      { title: 'Send your clips', body: 'Add what you filmed and say what the video is for.' },
      { title: 'Ask for changes', body: 'Tell it what to fix in your own words. It updates in seconds.' },
      { title: 'Post it', body: 'Download a video that’s ready for TikTok, Reels and Facebook.' },
    ],
  },

  faq: {
    title: 'Questions, answered.',
    items: [
      {
        question: 'What is Motify?',
        answer:
          'Motify is an AI video editor. Upload the clips you filmed, say what the video is for, and Motify cuts, captions and polishes them into a finished short video. Then change anything by chatting with Tiffy, or by hand.',
      },
      {
        question: 'What footage works best?',
        answer:
          'Anything filmed on a phone: talking to camera, vlogs, product and food shots, shop footage, interviews. Pick a recipe that fits, like Stacked captions, Day in the life, Shop promo or Beat montage, and Motify edits in that style.',
      },
      {
        question: 'Will it cut people off mid-sentence?',
        answer:
          'No. Motify reads every clip word by word and cuts between words, so pauses, filler words and retakes come out without clipping anyone’s speech.',
      },
      {
        question: 'Can it caption in Khmer?',
        answer:
          'Yes. Motify captions every word in English, Khmer, or both, and keeps Khmer vowels and subscripts with their letters. The whole app is available in Khmer too.',
      },
      {
        question: 'Can I still edit it myself?',
        answer:
          'Yes. Ask for changes in plain words, switch to another recipe, or adjust the cut, captions and transitions by hand on the timeline.',
      },
      {
        question: 'What do I get when I export?',
        answer:
          'A vertical 1080×1920 MP4 with the captions burned in, ready for TikTok, Instagram Reels, YouTube Shorts and Facebook.',
      },
      {
        question: 'When can I use it?',
        answer:
          'Motify is in private beta. We let people in from the waitlist in waves: the earliest sign-ups go first, and every friend who joins with your link moves you up. We’ll email you when your invite is ready.',
      },
      {
        question: 'Does joining the waitlist cost anything?',
        answer:
          'No. Joining is free, needs no card, and doesn’t commit you to buy anything. We only email you about your invite and the launch.',
      },
    ],
  },

  closing: {
    title: 'Get in early. ',
    dim: 'First invites go out soon.',
    note: 'Free to join. No card, and no commitment to buy.',
    hand: 'takes ten seconds',
  },

  footer: {
    tagline: 'The AI video editor for everything you film on your phone.',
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
    landingTitle: 'Agentic AI Video Editor: Save Hours on Every Video | Motify',
    landingDescription:
      'Motify is an agentic AI video editor. Send your clips, say what you want, and get a finished video with captions, ready for TikTok, Reels and Facebook. No editing skills needed.',
  },
};

export type Messages = typeof en;
