"use client";

import { useState, type ReactNode } from "react";
import { BASKET, BATTERY, HEART, HOUSE, Ico, LEAF, MIC, PEOPLE, Phone, PHONE, PIN, StatusBar } from "./shared";
import ShareScreen from "./ShareScreen";

// The app's everyday screens, from Figma (0c, 0d, 1, 1b, 4, 3c), two to a frame. Changed for this
// page: the step count is left out (people in the interviews found it "creepy") and the band is the
// fabric and leather one.
function Pair({ label, screens }: { label: string; screens: [string, ReactNode][] }) {
  // One phone at a time on a narrow frame, with the same switch as the Farmily phones.
  const [side, setSide] = useState(0);
  return (
    <div className="wr-stage">
      <div className="wr-pair" role="group" aria-label={label} data-side={side}>
        <div className="wr-sides text-small" role="group" aria-label="Choose a screen">
          {screens.map(([name], i) => (
            <button key={name} type="button" aria-pressed={side === i} onClick={() => setSide(i)}>{name}</button>
          ))}
        </div>
        {screens.map(([name, screen], i) => (
          <figure key={name} data-on={side === i}>
            <figcaption className="text-small">{name}</figcaption>
            <Phone>{screen}</Phone>
          </figure>
        ))}
      </div>
    </div>
  );
}

const Steps = ({ n }: { n: number }) => (
  <div className="wr-progress" aria-hidden>{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} className={i <= n ? "wr-on" : undefined} />)}</div>
);

const TABS = [["Home", HOUSE], ["Map", PIN], ["Health", HEART], ["Family", PEOPLE]];
const Tabs = ({ on }: { on: string }) => (
  <div className="wr-tabs" aria-hidden>
    {TABS.map(([name, d]) => <span key={name} className={name === on ? "wr-on" : undefined}><Ico d={d} s={24} />{name}</span>)}
  </div>
);

const Names = ({ names }: { names: string[] }) => (
  <div className="wr-names">{names.map((n, i) => <span key={n} className={i ? undefined : "wr-on"}>{n}</span>)}</div>
);

function Code() {
  return (
    <div className="wr-page">
      <StatusBar />
      <Steps n={2} />
      <p className="wr-h1">Join your family</p>
      <p className="wr-sub">Enter the code someone in your family shared with you.</p>
      <div className="wr-code">{["R", "7", "K", "", "", ""].map((c, i) => <span key={i} className={i === 3 ? "wr-on" : undefined}>{c}</span>)}</div>
      <div className="wr-foot">
        <span className="wr-btn">Join</span>
        <span className="wr-btn wr-btn-text">Start a new family instead</span>
      </div>
    </div>
  );
}

function PairBand() {
  return (
    <div className="wr-page">
      <StatusBar />
      <Steps n={3} />
      <p className="wr-h1">Pair your band</p>
      <p className="wr-sub">Hold the button on your band until the light turns on.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="wr-render"><img src="/projects/within-reach/band-magnetic.webp" alt="" width={410} height={701} /></div>
      <div className="wr-found"><i /><span className="wr-strong">Band found</span>WR-24A7</div>
      <div className="wr-foot">
        <span className="wr-btn">Pair this band</span>
        <span className="wr-btn wr-btn-text">I don&rsquo;t have a band yet</span>
      </div>
    </div>
  );
}

function Home({ hi, names, card, place, tiles }: { hi: string; names: string[]; card: ReactNode; place: string; tiles: [string, string, string, string][] }) {
  return (
    <div className="wr-page">
      <StatusBar />
      <p className="wr-date-sm">Sat 24 Oct</p>
      <p className="wr-h1 wr-h-tight">Hi {hi}</p>
      <Names names={names} />
      {card}
      <div className="wr-spot"><i /><span>{place}</span></div>
      <div className="wr-tiles">
        {tiles.map(([value, name, d, tone]) => (
          <div key={name}><i className={tone}><Ico d={d} s={18} /></i><p className="wr-num">{value}</p><p>{name}</p></div>
        ))}
      </div>
      <div className="wr-two">
        <span className="wr-btn"><Ico d={PHONE} />Call</span>
        <span className="wr-btn wr-btn-line"><Ico d={MIC} />Voice note</span>
      </div>
      <Tabs on="Home" />
    </div>
  );
}

const MiaHome = () => (
  <Home
    hi="Mia"
    names={["Grandma", "Mom", "You"]}
    place="At the park"
    tiles={[["1h 20", "outside", PIN, "wr-peach"], ["78%", "band", BATTERY, "wr-amber"]]}
    card={
      <div className="wr-hero">
        <span className="wr-pill"><i />Band on</span>
        <p className="wr-hero-t">Always within reach</p>
        <p>Grandma&rsquo;s band</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/within-reach/band-magnetic.webp" alt="" width={410} height={701} />
      </div>
    }
  />
);

const RoseHome = () => (
  <Home
    hi="Rose"
    names={["Mia", "Anna", "You"]}
    place="At school"
    tiles={[["40m", "outside", PIN, "wr-peach"], ["64%", "phone", BATTERY, "wr-amber"]]}
    card={
      <div className="wr-hero wr-hero-plain">
        <span className="wr-pill"><Ico d={PHONE} s={14} />Phone only</span>
        <p className="wr-hero-t">Mia has no band yet</p>
        <p>Sharing from her phone</p>
      </div>
    }
  />
);

function MapScreen() {
  return (
    <div className="wr-page wr-map">
      <svg className="wr-roads" viewBox="0 0 390 844" aria-hidden>
        <rect x="110" y="300" width="200" height="170" rx="48" />
        <rect x="26" y="660" width="90" height="60" rx="24" />
        <path strokeWidth="16" d="M-10 566L400 524M318 -10L205 854" />
        <path strokeWidth="10" d="M-10 255L400 288M76 -10L138 854" />
        <path strokeWidth="8" d="M-10 134L400 108M204 470L166 770" />
      </svg>
      <StatusBar />
      <Names names={["Grandma", "Mom", "You"]} />
      <span className="wr-pin" style={{ left: 240, top: 170 }}><i className="wr-amber"><Ico d={BASKET} s={14} /></i>Market</span>
      <span className="wr-pin" style={{ left: 30, top: 600 }}><i><Ico d={HOUSE} s={14} /></i>Home</span>
      <span className="wr-me">G</span>
      <div className="wr-place"><i className="wr-peach"><Ico d={LEAF} s={24} /></i><div><p className="wr-strong">At the park</p><p>Since 9:40</p></div></div>
      <Tabs on="Map" />
    </div>
  );
}

export const Join = () => <Pair label="Joining the family in the app" screens={[["Joining the family", <Code key="c" />], ["Adding a band", <PairBand key="p" />]]} />;
export const Homes = () => <Pair label="The home page on two phones" screens={[["Mia\u2019s phone", <MiaHome key="m" />], ["Rose\u2019s phone", <RoseHome key="r" />]]} />;
export const MapAndShare = () => <Pair label="The map, and choosing what to share" screens={[["Map", <MapScreen key="m" />], ["What you share", <ShareScreen key="s" />]]} />;
