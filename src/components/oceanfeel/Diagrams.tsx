import "./oceanfeel.css";

// Two line drawings from the team's final report (CDE5312). The wiring follows Sections 4.1 to
// 4.3 and Table E1, for the final combined version: one model, where a touch starts the audio
// and the haptic pattern together. The airbag steps are how Ziwen made them (told on 2026-12-29); the
// 1.6 cm chamber is from Section 3.3.

const PUMP_PINS = [["25", "PWMA"], ["26", "AIN1"], ["27", "AIN2"], ["33", "PWMB"], ["32", "BIN1"], ["14", "BIN2"], ["13", "STBY"]];
const MOTOR_PINS = [["18", "PWMA"], ["19", "AIN1"], ["21", "AIN2"], ["22", "PWMB"], ["23", "BIN1"], ["5", "BIN2"], ["4", "STBY"]];
const ROW = 17;

// One sea pig model from the side: a long soft body on short legs, with its three copper
// zones (mouth, body, rear) wrapped around it.
const BODY = "M-52-10C-52-30-30-38-6-37C22-36 52-32 52-11C52-3 46 0 38 0H-40C-48 0-52-4-52-10Z";
function Model({ x, y, s, id }: { x: number; y: number; s: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={id}><path d={BODY} /></clipPath>
      {[-38, -23, -8, 7, 22, 37].map((lx) => (
        <path key={lx} className="of-line" d={`M${lx - 4}-1v6a4 4 0 0 0 8 0v-6`} />
      ))}
      <path className="of-line" d="M-24-35C-26-44-32-48-40-48M16-35.500C16-44 11-49 3-50" />
      <path className="of-body" d={BODY} />
      <path className="of-copper" clipPath={`url(#${id})`} d="M-54-40H-34Q-39-18-34 2H-54ZM-10-40H12Q8-18 12 2H-10Q-14-18-10-40ZM54-40H34Q39-18 34 2H54Z" />
      <path className="of-line" d={BODY} />
    </g>
  );
}

function Driver({ y, pins, wire }: { y: number; pins: string[][]; wire: string }) {
  return (
    <>
      <rect className="of-line" x="108" y={y} width="84" height="136" rx="4" />
      {pins.map(([gpio, name], i) => {
        const cy = y + 17 + i * ROW;
        return (
          <g key={name}>
            <path className={wire} d={`M62 ${cy}H108`} />
            <text x="56" y={cy + 4} textAnchor="end">{gpio}</text>
            <text x="114" y={cy + 4}>{name}</text>
          </g>
        );
      })}
      <text x="186" y={y + 38} textAnchor="end">AO1</text>
      <text x="186" y={y + 106} textAnchor="end">BO1</text>
    </>
  );
}

export function Wiring() {
  return (
    <div className="of-wiring text-small">
      <figure>
        <figcaption>In the model</figcaption>
        <svg viewBox="0 0 300 412" role="img" aria-label="Three copper touch zones on the model, at the mouth, body and rear, connect to touch pins of an ESP32. A USB cable connects it to a laptop, which gives power and plays the audio. It sends the touched zone wirelessly to the glove.">
          <text x="82" y="22" textAnchor="middle">Mouth</text>
          <text x="150" y="22" textAnchor="middle">Body</text>
          <text x="218" y="22" textAnchor="middle">Rear</text>
          <Model x={150} y={112} s={1.5} id="of-model" />
          <path className="of-touch" d="M84 109C84 162 146 148 146 198M150 109V198M216 109C216 162 154 148 154 198" />
          <rect className="of-line" x="40" y="198" width="220" height="60" rx="4" />
          <text x="150" y="223" textAnchor="middle">ESP32</text>
          <text x="150" y="243" textAnchor="middle">Three touch pins</text>
          <path className="of-line" d="M80 258V318" />
          <text x="88" y="292">USB</text>
          <path className="of-line" d="M54 318h52a3 3 0 0 1 3 3v31H51v-31a3 3 0 0 1 3-3ZM42 352h76l-4 8H46Z" />
          <text x="80" y="381" textAnchor="middle">Laptop</text>
          <text x="80" y="399" textAnchor="middle">Power and audio</text>
          <circle className="of-dot" cx="220" cy="274" r="2.500" />
          <path className="of-line" d="M212 281a11 11 0 0 0 16 0M206 288a20 20 0 0 0 28 0M200 295a29 29 0 0 0 40 0" />
          <text x="220" y="328" textAnchor="middle">Wireless signal</text>
          <text x="220" y="346" textAnchor="middle">to the glove</text>
        </svg>
      </figure>
      <figure>
        <figcaption>For the glove</figcaption>
        <svg viewBox="0 0 300 412" role="img" aria-label="A second ESP32 connects seven pins to a pump driver, which runs two pumps with one airbag each, and seven pins to a motor driver, which runs two vibration motors. Both drivers take power from a 5 volt supply.">
          <rect className="of-line" x="0.500" y="24" width="61.500" height="364" rx="4" />
          <text x="31" y="212" textAnchor="middle">ESP32</text>
          <text x="150" y="16" textAnchor="middle">Pump driver</text>
          <Driver y={24} pins={PUMP_PINS} wire="of-pump" />
          <path className="of-line" d="M150 160v30M150 222v30" />
          <rect className="of-line" x="108" y="190" width="84" height="32" rx="4" />
          <text x="150" y="210" textAnchor="middle">5 V supply</text>
          <Driver y={252} pins={MOTOR_PINS} wire="of-motor" />
          <text x="150" y="406" textAnchor="middle">Motor driver</text>
          {[58, 126].map((y, i) => (
            <g key={y}>
              <path className="of-pump" d={`M192 ${y}H232`} />
              <rect className="of-line" x="232" y={y - 26} width="60" height="30" rx="4" />
              <text x="262" y={y - 7} textAnchor="middle">Pump {i + 1}</text>
              <path className="of-line" d={`M244 ${y + 4}v8M248 ${y + 4}v8`} />
              <circle className="of-line" cx="246" cy={y + 21} r="9" />
              <text x="260" y={y + 25}>Airbag</text>
            </g>
          ))}
          {[286, 354].map((y, i) => (
            <g key={y}>
              <path className="of-motor" d={`M192 ${y}H226`} />
              <circle className="of-line" cx="236" cy={y} r="10" />
              <circle className="of-dot" cx="236" cy={y} r="2.500" />
              <text x="251" y={y + 4}>Motor {i + 1}</text>
            </g>
          ))}
        </svg>
      </figure>
    </div>
  );
}

// The acrylic sheet seen from above at an angle, and a layer of silicone lying on it.
const TOP = "matrix(1 0 -0.5 0.7 62 50)";
function Sheet() {
  return (
    <>
      <path className="of-body of-edge" d="M62 50H178V56L138 112H22V106Z" />
      <path className="of-line" d="M22 106H138L178 50" />
    </>
  );
}
function Layer({ y = 0 }: { y?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path className="of-body of-edge" d="M67.500 52H165.500V56L133.500 101H35.500V97Z" />
      <path className="of-line" d="M35.500 97H133.500L165.500 52" />
    </g>
  );
}
function Paper() {
  return <path className="of-paper" transform={TOP} d="M53 53A25 25 0 1 1 63 53V68H53Z" />;
}

// The finger from the side, resting on the airbag. lift: how far the air raises it.
function Finger({ lift }: { lift: number }) {
  return (
    <g transform={`translate(0 ${-lift})`}>
      <path className="of-line" d="M200 104H72a22 22 0 0 1 0-44H200" />
      <path className="of-line" d="M57 66q8-3 26 0" />
    </g>
  );
}

export function Airbag() {
  return (
    <ol className="of-airbag text-small">
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="A layer of silicone on an acrylic sheet">
          <Sheet />
          <Layer />
          <text x="100" y="79" textAnchor="middle">Silicone</text>
          <text x="80" y="130" textAnchor="middle">Acrylic sheet</text>
        </svg>
        <p>1. A first layer of liquid silicone goes on an acrylic sheet and dries.</p>
      </li>
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="A paper circle with a narrow tail lying on the silicone">
          <Sheet />
          <Layer />
          <Paper />
          <text x="106" y="74" textAnchor="middle">Paper</text>
        </svg>
        <p>2. A paper shape goes on top: a circle, with a tail for the tube.</p>
      </li>
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="A second layer of silicone coming down over the paper">
          <Sheet />
          <Layer />
          <Paper />
          <path className="of-guide" d="M35.500 60V97M133.500 60V97M165.500 16V52" />
          <Layer y={-40} />
        </svg>
        <p>3. A second layer of silicone covers the paper and dries.</p>
      </li>
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="The airbag from above: a rectangle with the paper inside, and a tube tied into its tail">
          <rect className="of-line" x="64" y="38" width="122" height="72" />
          <path className="of-paper" d="M64 69H109.600A22 22 0 1 1 109.600 79H64Z" />
          <path className="of-body of-edge" d="M0 70H92V78H0" />
          <path className="of-silicone" d="M72 64V84M77 64V84" />
          <text x="131" y="78" textAnchor="middle">1.6 cm</text>
          <text x="2" y="62">Tube</text>
        </svg>
        <p>4. I cut it into a rectangle. The paper keeps a thin gap inside, so the tube slides into the tail and is tied tight.</p>
      </li>
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="The empty airbag lying flat between a finger and the hard model">
          <Finger lift={0} />
          <path className="of-line" d="M0 107H60M0 113H60" />
          <path className="of-silicone" d="M58 107H146M58 113H146" />
          <path className="of-paper-line" d="M66 110H138" />
          <rect className="of-model" x="0" y="117" width="200" height="22" />
          <text x="100" y="132" textAnchor="middle" className="of-on">Model</text>
        </svg>
        <p>5. Empty, it lies flat between the finger and the hard model.</p>
      </li>
      <li>
        <svg viewBox="0 0 200 140" role="img" aria-label="Air comes in through the tube, the gap opens and lifts the finger off the hard model">
          <Finger lift={26} />
          <path className="of-air" d="M0 107H58C76 74 128 74 146 113H0Z" />
          <path className="of-line" d="M0 107H60M0 113H60" />
          <path className="of-silicone" d="M58 107C76 74 128 74 146 113H58" />
          <path className="of-paper-line" d="M66 110H138" />
          <path className="of-line" d="M8 96h28M30 91l6 5-6 5" />
          <text x="8" y="86">Air</text>
          <rect className="of-model" x="0" y="117" width="200" height="22" />
          <text x="100" y="132" textAnchor="middle" className="of-on">Model</text>
        </svg>
        <p>6. The pump fills the gap with air, and the surface feels softer.</p>
      </li>
    </ol>
  );
}
