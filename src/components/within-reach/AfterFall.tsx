"use client";

import { CHECK, Ico, Phone, PHONE, PIN, SMILE, SOUND, StatusBar, MOVE, StepLine, type Tick, useSteps, WARN } from "./shared";

// After a fall, from the Figma demo story (3 Are you OK, 4 Family alert, 5 Help on the way, 6 After the
// fall) and the lock screen of the team's slide animation. Waiting times are left out until they are
// tested; the seconds and the heart tile of screen 6 are left out too.
const MS = [4600, 6400, 5200, 4200];
const OWNER = ["Rose\u2019s phone", "Mia\u2019s phone", "Mia\u2019s phone", "Mia\u2019s phone"];

function AreYouOk() {
  return (
    <div className="wr-page wr-light">
      <StatusBar time="3:05" />
      <span className="wr-badge wr-badge-lg"><Ico d={SMILE} s={28} /></span>
      <p className="wr-h1">Are you OK?</p>
      <p className="wr-sub">Your band felt a fall.</p>
      <div className="wr-hint">
        <span className="wr-mini"><i /></span>
        <div>
          <p className="wr-strong">Or answer on your band</p>
          <p>Double tap = I&rsquo;m OK</p>
          <p>Hold 3 s = I need help</p>
        </div>
      </div>
      <div className="wr-foot">
        <span className="wr-btn wr-btn-tall">I&rsquo;m OK</span>
        <span className="wr-slide"><i><Ico d={PHONE} /></i>Slide for help</span>
        <p className="wr-note">Mia and Anna will be told if you don&rsquo;t answer</p>
      </div>
    </div>
  );
}

function Alert() {
  return (
    <>
      <div className="wr-page wr-lock">
        <StatusBar time="3:06" />
        <p className="wr-date">Saturday 24 October</p>
        <p className="wr-clock">3:06</p>
        <div className="wr-push">
          <span className="wr-app"><i /></span>
          <div>
            <p className="wr-push-top"><span>Within Reach</span><span>now</span></p>
            <p className="wr-strong">Grandma may have fallen</p>
            <p>No answer. At home.</p>
          </div>
        </div>
      </div>
      <div className="wr-page wr-light wr-open">
        <StatusBar time="3:06" />
        <span className="wr-badge wr-red"><Ico d={WARN} s={22} /></span>
        <p className="wr-h2">Grandma may have fallen</p>
        <p className="wr-sub">At home, in the kitchen.<br />No answer.</p>
        <div className="wr-room"><Ico d={PIN} s={26} /><span>Kitchen</span></div>
        <ul className="wr-log">
          <li><i><Ico d={CHECK} s={14} /></i><p>Hard fall felt</p><small>3:05</small></li>
          <li><i><Ico d={CHECK} s={14} /></i><p>Band asked, no answer</p><small>3:06</small></li>
          <li className="wr-log-now"><i /><p className="wr-strong">Telling you and Mom</p><small>Now</small></li>
        </ul>
        <div className="wr-foot">
          <span className="wr-btn"><Ico d={PHONE} />Call Grandma</span>
          <span className="wr-btn wr-btn-line wr-press">I&rsquo;m on it</span>
        </div>
      </div>
    </>
  );
}

function OnTheWay() {
  return (
    <div className="wr-page">
      <StatusBar time="3:08" />
      <p className="wr-small">Fell at 3:05, 3 min ago</p>
      <p className="wr-h2 wr-h-tight">Help is on the way</p>
      <p className="wr-h3">Who&rsquo;s helping</p>
      <ul className="wr-people">
        <li><i className="wr-amber">Y</i><div><p className="wr-strong">You</p><p>On your way, 12 min</p></div><b className="wr-tick"><Ico d={CHECK} s={16} /></b></li>
        <li><i>M</i><div><p className="wr-strong">Mom</p><p>Talking to Grandma</p></div><b className="wr-live">Live</b></li>
        <li><i className="wr-pale"><Ico d={PHONE} s={18} /></i><div><p className="wr-strong">Ambulance</p><p>Ready if it&rsquo;s needed</p></div></li>
      </ul>
      <p className="wr-h3">Say it through her band</p>
      <p className="wr-small">Tap to play it on her band</p>
      <div className="wr-chips">
        <span><Ico d={SOUND} s={16} />Help is coming</span>
        <span><Ico d={SOUND} s={16} />Stay still</span>
        <span className="wr-press"><Ico d={SOUND} s={16} />I&rsquo;m on my way</span>
      </div>
    </div>
  );
}

function SheIsFine() {
  return (
    <div className="wr-page">
      <StatusBar time="3:20" />
      <span className="wr-badge"><Ico d={SMILE} s={22} /></span>
      <p className="wr-h2">Grandma says she&rsquo;s fine</p>
      <p className="wr-sub">She let you know herself</p>
      <p className="wr-h3">What happened</p>
      <div className="wr-tiles">
        <div><p className="wr-strong">Kitchen</p><p>where</p></div>
        <div><p className="wr-strong">3:05</p><p>when</p></div>
      </div>
      <div className="wr-foot">
        <span className="wr-btn"><Ico d={PHONE} />Call Grandma</span>
        <span className="wr-btn wr-btn-line">Remind me to call later</span>
      </div>
    </div>
  );
}

const SCREENS = [AreYouOk, Alert, OnTheWay, SheIsFine];

// The whole fall as one line, in the same ticks as How it works: she falls, doesn't answer but keeps
// moving, and at the end double taps to say she's fine. Each step is a quarter of it.
const TAP: Tick = { h: 56, tone: "press" };
const TONES: Record<number, Tick> = { 3: { h: 72, tone: "fall" }, 34: TAP, 36: TAP };
const TICKS = Array.from({ length: 40 }, (_, i): Tick => TONES[i] ?? { h: MOVE[i % MOVE.length] });
const LABELS = ["The band asks if Rose is okay", "No answer, so her family is told", "They see who is on the way", "Rose lets them know she\u2019s fine"];

export default function AfterFall() {
  const [ref, s] = useSteps(MS);
  const Screen = SCREENS[s.step];
  return (
    <div className="wr-stage">
    <div ref={ref} className="wr-fall" role="group" aria-label="What happens after a fall, step by step">
      <figure>
        <figcaption className="text-small">{OWNER[s.step]}</figcaption>
        <Phone>
          <div key={`${s.step}-${s.run}`} className="wr-in">
            <Screen />
          </div>
        </Phone>
      </figure>
      <StepLine {...s} ticks={TICKS} labels={LABELS} />
    </div>
    </div>
  );
}
