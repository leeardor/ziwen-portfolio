"use client";


import { DemoStage, Sprout } from "./shared";
import { Icon } from "./icons";
import "./farmily.css";

// Farmily's visual identity, set again in code from the brand guidelines Ziwen wrote (team final
// presentation, slide 9, and Figma "Farmily - UI" > Colors and Font Styles). The hex values,
// faces, sizes and labels are the guidelines' own. White and near-black are listed, not shown as
// swatches, as on the slide.
const MAIN = { hex: "#19A35A", label: "Primary green" };
const SUPPORT = ["#074226", "#FF7A1A", "#F5F5F2"];
const TINTS = ["#E2F5E9", "#94D9AE", "#FFEBDC"];
const ICONS = ["home", "search", "heart", "cart", "chart", "chat"] as const;

function Swatch({ hex, tall }: { hex: string; tall?: boolean }) {
  return (
    <div className="fm-id-swatch">
      <span className={tall ? "fm-id-chip fm-id-chip-tall" : "fm-id-chip"} style={{ background: hex }} />
      <span className="fm-id-hex">{hex}</span>
    </div>
  );
}

export default function Identity() {
  return (
    <DemoStage label="Farmily visual identity">
      <div className="fm-id">
        <section className="fm-id-colour">
          <p className="fm-id-label">Colour</p>
          <div className="fm-id-main" style={{ background: MAIN.hex }}>
            {MAIN.label}
          </div>
          <span className="fm-id-hex">{MAIN.hex}</span>
          <div className="fm-id-grid">
            {SUPPORT.map((h) => (
              <Swatch key={h} hex={h} tall />
            ))}
            {TINTS.map((h) => (
              <Swatch key={h} hex={h} />
            ))}
          </div>
          <p className="fm-id-note">
            White #FFFFFF
            <br />
            Near-black #1A1A18
          </p>
        </section>

        <section className="fm-id-type">
          <p className="fm-id-label">Typography</p>
          <div className="fm-id-faces">
            <div>
              <p className="fm-id-face fm-id-bricolage">Bricolage Grotesque</p>
              <p className="fm-id-role">Titles, headings and prices</p>
              <p className="fm-id-title">Fresh today</p>
              <p className="fm-id-heading">
                Near you <span>$4.20</span>
              </p>
              <p className="fm-id-sizes">Title 28, Heading 20, Price 16</p>
            </div>
            <div>
              <p className="fm-id-face">Figtree</p>
              <p className="fm-id-role">Body, labels and controls</p>
              <p className="fm-id-labeltext">Heirloom tomatoes</p>
              <p className="fm-id-bodytext">Picked this morning and delivered by noon.</p>
              <p className="fm-id-sizes">Body 16, Label 14, Caption 12</p>
            </div>
          </div>
        </section>

        <section className="fm-id-lang">
          <p className="fm-id-label">Visual language</p>
          <div className="fm-id-langs">
            <div>
              <p className="fm-id-wordmark">
                <Sprout size={30} />
                Farmily
              </p>
              <p className="fm-id-sizes">Wordmark and Sprout</p>
            </div>
            <div>
              <p className="fm-id-picked">
                Picked this <span>morning.</span>
              </p>
              <p className="fm-id-sizes">Hand-drawn emphasis</p>
            </div>
            <div>
              <p className="fm-id-icons">
                {ICONS.map((n) => (
                  <Icon key={n} name={n} size={20} />
                ))}
              </p>
              <p className="fm-id-sizes">Rounded icons</p>
            </div>
          </div>
        </section>
      </div>
    </DemoStage>
  );
}
