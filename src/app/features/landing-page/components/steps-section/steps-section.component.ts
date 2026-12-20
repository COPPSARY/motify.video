import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { I18nService } from '../../../../shared/i18n/i18n.service';

/**
 * How a first video comes together, in three cards. Each card plays a short
 * loop of that step in the app: the clips going in, a caption being changed
 * from chat, the export. Pure CSS on one shared six-second clock, so the
 * three stay in step; with reduced motion each card shows its finished state.
 */
@Component({
  selector: 'app-steps-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollRevealDirective],
  template: `
    <section id="how" class="steps" aria-labelledby="steps-title">
      <h2 id="steps-title" class="lp-title">{{ m().steps.title }}<span class="lp-dim">{{ m().steps.dim }}</span></h2>

      <ol class="steps__list">
        <li [appScrollReveal]="0">
          <div class="steps__stage" aria-hidden="true">
            <div class="drop">
              <div class="drop__clips">
                <span class="drop__clip drop__clip--1"><img src="/assets/steps/clip-talk.jpg" alt="" width="48" height="48" />{{ m().steps.clips[0] }}</span>
                <span class="drop__clip drop__clip--2"><img src="/assets/steps/clip-city.jpg" alt="" width="48" height="48" />{{ m().steps.clips[1] }}</span>
              </div>
              <p class="drop__prompt"><span>{{ m().steps.prompt }}</span></p>
              <span class="drop__send"><svg viewBox="0 0 16 16"><path d="M8 13V3m0 0L4 7m4-4 4 4" /></svg></span>
            </div>
            <p class="drop__status"><i></i>{{ m().steps.cutting }}</p>
          </div>
          <h3>{{ m().steps.items[0].title }}</h3>
          <p>{{ m().steps.items[0].body }}</p>
        </li>

        <li [appScrollReveal]="80">
          <div class="steps__stage steps__stage--split" aria-hidden="true">
            <div class="phone">
              <img src="/assets/steps/talk.jpg" alt="" width="360" height="640" />
              <span class="phone__caption">
                <i class="w1">{{ m().steps.caption[0] }}</i>
                <i class="w2">{{ m().steps.caption[1] }}</i>
                <i class="w3">{{ m().steps.caption[2] }}</i>
              </span>
            </div>
            <div class="chat">
              <p class="chat__ask">{{ m().steps.ask }}</p>
              <p class="chat__reply"><span class="chat__mark"></span>{{ m().steps.reply }}</p>
            </div>
          </div>
          <h3>{{ m().steps.items[1].title }}</h3>
          <p>{{ m().steps.items[1].body }}</p>
        </li>

        <li [appScrollReveal]="160">
          <div class="steps__stage steps__stage--split" aria-hidden="true">
            <div class="phone phone--done">
              <img src="/assets/steps/talk.jpg" alt="" width="360" height="640" />
              <span class="phone__caption">
                <i>{{ m().steps.caption[0] }}</i>
                <i>{{ m().steps.caption[1] }}</i>
                <i class="hot">{{ m().steps.caption[2] }}</i>
              </span>
              <span class="phone__bar"><b></b></span>
            </div>
            <div class="post">
              <p class="post__label">
                <span class="post__busy">{{ m().steps.exporting }}…</span>
                <span class="post__ready">{{ m().steps.ready }}</span>
              </p>
              @for (platform of m().steps.platforms; track platform; let i = $index) {
                <span class="post__chip" [style.--i]="i">{{ platform }}</span>
              }
            </div>
          </div>
          <h3>{{ m().steps.items[2].title }}</h3>
          <p>{{ m().steps.items[2].body }}</p>
        </li>
      </ol>
    </section>
  `,
  styles: `
    :host {
      display: block;
      --cycle: 6s;
      --accent: #ffd400;
    }

    .steps {
      width: min(78rem, calc(100% - 3rem));
      margin: 0 auto;
      padding-top: var(--motify-section-pad);
    }

    .steps .lp-title {
      max-width: 48rem;
      margin-bottom: clamp(2rem, 4vw, 3rem);
    }

    .steps__list {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .steps__list h3 {
      margin: 1.25rem 0 0.45rem;
      padding: 0 0.25rem;
      color: var(--motify-text-primary);
      font-size: 1.08rem;
      font-weight: 600;
    }

    .steps__list li > p {
      margin: 0;
      padding: 0 0.25rem;
      color: var(--motify-text-quiet);
      font-size: 0.95rem;
      line-height: 1.6;
    }

    .steps__stage {
      position: relative;
      display: grid;
      place-items: center;
      height: clamp(17rem, 24vw, 20rem);
      padding: 1.5rem;
      overflow: hidden;
      border: 1px solid #16181f;
      border-radius: 16px;
      background: linear-gradient(180deg, #101218, #0b0c11);
      box-shadow: inset 0 1px rgba(255, 255, 255, 0.04);
    }

    .steps__stage--split {
      grid-template-columns: auto minmax(0, 1fr);
      gap: 1rem;
      place-items: center start;
    }

    /* ---- 1 · Drop it in: clips land, the request types itself, send. */
    .drop {
      position: relative;
      width: 100%;
      max-width: 22rem;
      padding: 0.9rem 0.9rem 3.2rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px;
      background: #1d1d20;
    }

    .drop__clips {
      display: flex;
      gap: 0.4rem;
      margin-bottom: 0.7rem;
    }

    .drop__clip {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.25rem 0.55rem 0.25rem 0.25rem;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.07);
      color: var(--motify-text-secondary);
      font-size: 0.78rem;
      animation: step-in var(--cycle) infinite;
    }

    .drop__clip img {
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 5px;
      object-fit: cover;
    }

    .drop__clip--2 { animation-name: step-in-late; }

    .drop__prompt {
      margin: 0;
      color: var(--motify-text-primary);
      font-size: 0.95rem;
      font-weight: 500;
      line-height: 1.5;
    }

    .drop__prompt span {
      display: inline-block;
      animation: type var(--cycle) infinite;
    }

    .drop__send {
      position: absolute;
      right: 0.75rem;
      bottom: 0.75rem;
      display: grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      background: #fff;
      color: #111;
      animation: send var(--cycle) infinite;
    }

    .drop__send svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .drop__status {
      position: absolute;
      left: 50%;
      bottom: 1.1rem;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin: 0;
      color: var(--motify-text-quiet);
      font-size: 0.8rem;
      white-space: nowrap;
      transform: translateX(-50%);
      animation: status var(--cycle) infinite;
    }

    .drop__status i {
      width: 0.75rem;
      height: 0.75rem;
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    /* ---- 2 · Steer it: captions play, a request comes in, the key word turns. */
    .phone {
      position: relative;
      width: clamp(6.5rem, 8vw, 7.6rem);
      aspect-ratio: 9 / 16;
      overflow: hidden;
      border: 3px solid #2a2a2e;
      border-radius: 16px;
      background: #222;
    }

    .phone img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .phone__caption {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 16%;
      display: grid;
      justify-items: center;
      gap: 0.1rem;
      color: #fff;
      font-style: normal;
      line-height: 1.1;
      text-align: center;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
    }

    .phone__caption i {
      font-style: normal;
      font-weight: 800;
      font-size: 0.95rem;
      text-transform: uppercase;
    }

    .phone__caption i:first-child {
      font-family: Georgia, serif;
      font-style: italic;
      font-weight: 400;
      font-size: 0.72rem;
      text-transform: none;
    }

    .phone__caption .w1 { animation: word1 var(--cycle) infinite; }
    .phone__caption .w2 { animation: word2 var(--cycle) infinite; }
    .phone__caption .w3 { animation: word3 var(--cycle) infinite; }
    .phone__caption .hot { color: var(--accent); }

    /* Khmer stacks marks above and below; give each word its own room. */
    .phone__caption:lang(km) {
      gap: 0;
      line-height: 1.5;
    }

    .phone__caption:lang(km) i {
      font-size: 0.8rem;
    }

    .chat {
      display: grid;
      gap: 0.6rem;
      width: 100%;
    }

    .chat p {
      margin: 0;
      font-size: 0.82rem;
      line-height: 1.45;
    }

    .chat__ask {
      justify-self: end;
      max-width: 100%;
      padding: 0.55rem 0.75rem;
      border-radius: 12px 12px 4px 12px;
      background: #2a2a2e;
      color: var(--motify-text-primary);
      font-weight: 500;
      animation: ask var(--cycle) infinite;
    }

    .chat__reply {
      display: flex;
      align-items: flex-start;
      gap: 0.45rem;
      color: var(--motify-text-quiet);
      animation: reply var(--cycle) infinite;
    }

    .chat__mark {
      flex: none;
      width: 1rem;
      height: 1rem;
      margin-top: 0.1rem;
      border-radius: 50%;
      background: var(--motify-cobalt, #2758e6);
    }

    /* ---- 3 · Post it: the export fills, then where it goes. */
    .phone__bar {
      position: absolute;
      left: 10%;
      right: 10%;
      bottom: 6%;
      height: 4px;
      overflow: hidden;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.25);
    }

    .phone__bar b {
      display: block;
      height: 100%;
      background: #fff;
      transform-origin: left;
      animation: fill var(--cycle) infinite;
    }

    .post {
      display: grid;
      justify-items: start;
      gap: 0.5rem;
    }

    .post__label {
      display: grid;
      margin: 0 0 0.3rem;
      font-size: 0.82rem;
    }

    .post__label span {
      grid-area: 1 / 1;
    }

    .post__busy {
      color: var(--motify-text-quiet);
      animation: busy var(--cycle) infinite;
    }

    .post__ready {
      color: #6ee7a8;
      font-weight: 600;
      animation: ready var(--cycle) infinite;
    }

    .post__chip {
      padding: 0.35rem 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.05);
      color: var(--motify-text-primary);
      font-size: 0.8rem;
      font-weight: 500;
      animation: chip var(--cycle) infinite;
      animation-delay: calc(var(--i, 0) * 0.2s);
    }

    /* One six-second clock. Everything is visible by default, so the finished
       state is what shows when animation is off. */
    @keyframes step-in {
      0%, 4% { opacity: 0; transform: translateY(8px); }
      9%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes step-in-late {
      0%, 11% { opacity: 0; transform: translateY(8px); }
      16%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes type {
      0%, 17% { clip-path: inset(0 100% 0 0); }
      43%, 92% { clip-path: inset(0 0 0 0); }
      100% { clip-path: inset(0 0 0 0); opacity: 0; }
    }
    @keyframes send {
      0%, 46% { transform: none; background: rgba(255, 255, 255, 0.3); }
      49% { transform: scale(0.86); background: #fff; }
      53%, 100% { transform: none; background: #fff; }
    }
    @keyframes status {
      0%, 52% { opacity: 0; transform: translate(-50%, 6px); }
      57%, 92% { opacity: 1; transform: translate(-50%, 0); }
      100% { opacity: 0; transform: translate(-50%, 0); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes word1 {
      0%, 4% { opacity: 0; transform: scale(1.4); }
      7%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes word2 {
      0%, 12% { opacity: 0; transform: scale(1.5); }
      15%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes word3 {
      0%, 20% { opacity: 0; transform: scale(1.5); color: #fff; }
      23%, 55% { opacity: 1; transform: none; color: #fff; }
      58% { transform: scale(1.18); color: var(--accent); }
      62%, 92% { opacity: 1; transform: none; color: var(--accent); }
      100% { opacity: 0; color: var(--accent); }
    }
    @keyframes ask {
      0%, 30% { opacity: 0; transform: translateY(8px); }
      35%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes reply {
      0%, 47% { opacity: 0; transform: translateY(6px); }
      52%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes fill {
      0%, 5% { transform: scaleX(0); }
      45%, 100% { transform: scaleX(1); }
    }
    @keyframes busy {
      0%, 44% { opacity: 1; }
      47%, 100% { opacity: 0; }
    }
    @keyframes ready {
      0%, 45% { opacity: 0; transform: translateY(4px); }
      49%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }
    @keyframes chip {
      0%, 52% { opacity: 0; transform: translateX(-8px) scale(0.9); }
      57%, 92% { opacity: 1; transform: none; }
      100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .steps__stage *,
      .steps__stage *::before {
        animation: none !important;
      }
      .post__busy {
        opacity: 0;
      }
      .phone__caption .w3 {
        color: var(--accent);
      }
    }

    @media (max-width: 960px) {
      .steps__list {
        grid-template-columns: 1fr;
        max-width: 32rem;
      }
    }

    @media (max-width: 620px) {
      .steps {
        width: calc(100% - 2rem);
      }
    }
  `,
})
export class StepsSectionComponent {
  protected readonly m = inject(I18nService).m;
}
