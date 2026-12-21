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
    recipes: 'Recipes',
    how: 'How it works',
    pricing: 'Pricing',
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
    title: 'Your agentic video editor. ',
    dim: 'Save hours on every video.',
    sub: 'Drop in your clips and say what you want. Motify cuts, captions and adds B-roll, and you can tweak anything by hand.',
    note: 'Free to start. No card needed.',
    hand: { type: 'say what you want…', drop: '…or just drop your clips in', editor: 'the real editor. Edit by hand, free' },
    composer: {
      label: 'What should we edit?',
      placeholder: 'Describe your video, or drop in your footage…',
      upload: 'Upload footage',
      footage: 'Add footage',
      shape: 'Auto · 9:16',
      send: 'Start editing',
      ideas: 'Ideas to start from',
      chips: [
        { label: 'Talking-head', prompt: 'Cut my talking-head video into a 30-second short with captions on every word.' },
        { label: 'Product demo', prompt: 'Turn my screen recording into a product demo that shows the three features that matter.' },
        { label: 'Vlog', prompt: 'Edit my day into a vlog with timestamps and warm colour.' },
        { label: 'Podcast clips', prompt: 'Find the best minute of my podcast and caption it.' },
        { label: 'Ad / Promo', prompt: 'Make a 15-second promo for my shop: the offer first, then how to order.' },
        { label: 'Montage', prompt: 'Cut my best shots on the beat and end on a title.' },
      ],
    },
    app: {
      aria: 'The Motify editor. The clips sit on the left; the cut plays in the middle; the chat with Tiffy is on the right, where someone asked for a 30-second TikTok and yellow key words; below, the timeline shows a hook title, word-by-word captions, B-roll over the talk and the clips.',
      project: 'Why I quit scrolling',
      saved: 'Saved',
      export: 'Export',
      rail: { selected: 'Selected', clips: 'Clips', text: 'Text', audio: 'Audio' } as Record<string, string>,
      footage: 'Your footage',
      chatSub: 'Edits your footage · every change can be undone',
      you1: 'Cut this into a 30-second TikTok. Keep it punchy.',
      tiffy1: 'Done. 58s down to 31s, with captions on every word.',
      you2: 'Make the key words yellow.',
      tiffy2: 'Done. 6 key words highlighted.',
      ideas: ['Add B-roll where I mention something', 'End with a call to action'],
      ask: 'What should we change?',
      tools: { split: 'Split', silences: 'Remove silences', fillers: 'Remove fillers' },
      tracks: { titles: 'Titles', captions: 'Captions', overlay: 'Overlay', video: 'Video' },
      hook: 'WAIT FOR IT',
      captionWords: ['why', 'I', 'quit', 'scrolling'],
    },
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

  recipes: {
    title: 'Pick a style. ',
    dim: 'Choose how your video should feel and Motify edits it that way. Every one of these started as phone footage.',
    cta: 'Try a style free',
    items: [
      { id: 'stack', title: 'Stacked captions', hint: 'Fast cuts and captions that stress the words that matter.' },
      { id: 'bold', title: 'Bold creator short', hint: 'Word-by-word captions, quick cutaways, a hook that lands.' },
      { id: 'clean', title: 'Clean up my take', hint: 'Silences, ums and retakes gone. Nothing added.' },
      { id: 'broll', title: 'B-roll story', hint: 'Cuts away to what you mention while you keep talking.' },
      { id: 'kinetic', title: 'Kinetic hook', hint: 'Your strongest line slams on screen first, then the pitch.' },
      { id: 'vlog', title: 'Day in the life', hint: 'Timestamps, warm colour and moments that flow.' },
      { id: 'podcast', title: 'Podcast clips', hint: 'The best minute of the episode, captioned and framed.' },
      { id: 'promo', title: 'Shop promo', hint: 'The offer first, big and loud, then how to order.' },
      { id: 'montage', title: 'Beat montage', hint: 'Your best shots cut on the beat, closing on a title.' },
      { id: 'screen', title: 'Screen walkthrough', hint: 'Your screen and your voice, with the features that matter shown.' },
      { id: 'launch', title: 'Launch film', hint: 'Problem, product, features, price, call to action.' },
      { id: 'paper', title: 'Paper documentary', hint: 'Prints, quotes and dates on paper, stamped as you say them.' },
    ],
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
        question: 'Is the editor finished?',
        answer: 'The AI video editor is in beta. It works today, and new recipes and controls arrive often.',
      },
      {
        question: 'Do I need a card to try it?',
        answer: 'No. Editing by hand and captions are free, with no card. You only pay when you want Motify’s AI to edit for you.',
      },
    ],
  },

  closing: {
    title: 'Stop spending nights editing. ',
    dim: 'Let Motify do it for you.',
    cta: 'Try it free',
    note: 'Editing by hand and captions are free. No card needed.',
    hand: 'takes a minute',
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
