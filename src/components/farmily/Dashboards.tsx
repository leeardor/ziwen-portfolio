"use client";

import { FarmerHome, PhonePair } from "./Homes";
import { Icon } from "./icons";
import "./farmily.css";

// The farmer dashboard before and after testing (team final presentation, slide 24), set again
// in code instead of the slide's screenshot. Version 1 is copied from the slide as far as it
// shows; version 2 is the farmer home at the top of this page. Neither is shown past what the
// sources show: version 1 stops at "Today at your farm", where the slide is cut off.
const STEPS = [
  { title: "Create your profile", note: "Tell the story of your farm", state: "Done" },
  { title: "Create your brand identity", note: "Colours, personality and packaging", state: "next" },
  { title: "Add your first product", note: "Create your brand identity to unlock", state: "Locked" },
  { title: "Publish your first product", note: "Add your first product to unlock", state: "Locked" },
];

function LeafMark({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14H5Zm0 0 8-8" />
    </svg>
  );
}

function VersionOne() {
  return (
    <div className="fm-h fm-v1">
      <div className="fm-v1-top">
        <p className="fm-v1-word">
          <LeafMark /> Farmily
        </p>
        <p className="fm-v1-guest">Guest, farmer</p>
      </div>
      <div className="fm-v1-hello">
        <div>
          <p className="fm-v1-kicker">Your farm, your story</p>
          <h3 className="fm-v1-welcome">Welcome, Alex</h3>
        </div>
        <span className="fm-v1-badge">
          <LeafMark size={20} />
        </span>
      </div>
      <div className="fm-v1-farm">
        <LeafMark size={40} />
        <div>
          <p className="fm-v1-farmname">Green Valley Farm</p>
          <p className="fm-v1-small">Singapore</p>
        </div>
        <p className="fm-v1-nophoto">No farm photo added</p>
      </div>
      <div className="fm-v1-card">
        <div className="fm-v1-cardhead">
          <p className="fm-v1-cardtitle">Make yourself at home</p>
          <p className="fm-v1-cardtitle">1/4</p>
        </div>
        <p className="fm-v1-small">3 steps left to bring your farm to life.</p>
        <span className="fm-v1-progress" />
        <ol className="fm-v1-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className={s.state === "Done" ? "fm-v1-num fm-v1-done" : "fm-v1-num"}>{s.state === "Done" ? "✓" : i + 1}</span>
              <div>
                <p className="fm-v1-steptitle">{s.title}</p>
                <p className="fm-v1-tiny">{s.note}</p>
              </div>
              {s.state === "next" ? <Icon name="arrowRight" size={20} /> : <span className="fm-v1-tiny">{s.state}</span>}
            </li>
          ))}
        </ol>
      </div>
      <div className="fm-v1-today">
        <div className="fm-v1-cardhead">
          <p className="fm-v1-cardtitle">
            <Icon name="sparkle" size={20} /> Today at your farm
          </p>
          <p className="fm-v1-small">Today</p>
        </div>
        <p className="fm-v1-small">
          <span className="fm-v1-dev">DEV</span> Analytics are not connected yet
        </p>
      </div>
    </div>
  );
}

export default function Dashboards() {
  return (
    <PhonePair
      label="The farmer dashboard before and after testing"
      sides={[
        { name: "Before", aria: "Farmer dashboard, version 1, scrollable", body: <VersionOne /> },
        { name: "After", aria: "Farmer dashboard, version 2, scrollable", body: <FarmerHome /> },
      ]}
    />
  );
}
