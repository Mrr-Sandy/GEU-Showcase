import { useId, type ReactNode } from "react";
import type { PreviewKind } from "@/lib/types";
import { accent, accentSoft, ink, ink2, ink3, line, paper, soft } from "./palette";

/*
 * Placeholder "screenshots" drawn as SVG. They are generated, so there are no
 * licensing questions, and they stay crisp at every size. Each one is 640x400.
 */

const W = 640;
const H = 400;

type SvgProps = { title: string; children: ReactNode; bg?: string };

function Svg({ title, children, bg = paper }: SvgProps) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
      className="mockup"
    >
      <rect width={W} height={H} fill={bg} />
      {children}
    </svg>
  );
}

/** Light browser window chrome with an address bar. */
function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <g>
      <rect width={W} height={28} fill={soft} />
      <circle cx={16} cy={14} r={4.5} fill="#D9DBE0" />
      <circle cx={30} cy={14} r={4.5} fill="#D9DBE0" />
      <circle cx={44} cy={14} r={4.5} fill="#D9DBE0" />
      <rect x={180} y={7} width={280} height={14} rx={7} fill={paper} stroke={line} />
      <text x={320} y={17.5} fontSize={8} fill={ink3} textAnchor="middle" fontFamily="inherit">
        {url}
      </text>
      <line x1={0} y1={28} x2={W} y2={28} stroke={line} />
      <g transform="translate(0 28)">{children}</g>
    </g>
  );
}

/** Grey placeholder text line. */
function Bar({ x, y, w, h = 6, c = "#E2E4E8", r = 3 }: { x: number; y: number; w: number; h?: number; c?: string; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />;
}

function linePath(values: number[], x: number, y: number, w: number, h: number) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const step = w / (values.length - 1);
  return values
    .map((v, i) => {
      const px = x + i * step;
      const py = y + h - ((v - min) / (max - min || 1)) * h;
      return `${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");
}

const loadSeries = [42, 40, 38, 37, 39, 46, 58, 71, 80, 84, 86, 85, 83, 84, 82, 79, 76, 72, 66, 60, 55, 50, 46, 43];
const forecastSeries = [43, 41, 39, 38, 40, 47, 60, 73, 82, 86, 88, 87, 84, 85, 83, 80, 77, 73, 67, 61, 56, 51, 47, 44];

/* ---------------------------------------------------------------- Dashboard */

export function DashboardMockup({ title = "Analytics dashboard" }: { title?: string }) {
  return (
    <Svg title={title}>
      <Browser url="energy.geu.ac.in/overview">
        <DashboardBody />
      </Browser>
    </Svg>
  );
}

/** The dashboard without browser chrome. Reused as the top layer in the build chapter. */
export function DashboardBody() {
  const bars = [62, 48, 75, 55, 81, 44, 68, 59, 72, 50, 64, 57, 70, 46];
  return (
    <g>
      {/* sidebar */}
      <rect x={0} y={0} width={120} height={372} fill={soft} />
      <rect x={14} y={14} width={14} height={14} rx={3} fill={accent} />
      <text x={34} y={25} fontSize={9} fontWeight={600} fill={ink}>
        Energy monitor
      </text>
      {["Overview", "Buildings", "Forecast", "Alerts", "Reports"].map((label, i) => (
        <g key={label}>
          {i === 0 && <rect x={8} y={44 + i * 22} width={104} height={18} rx={4} fill={paper} stroke={line} />}
          <text x={18} y={56 + i * 22} fontSize={8} fill={i === 0 ? ink : ink2}>
            {label}
          </text>
        </g>
      ))}

      {/* header */}
      <text x={140} y={28} fontSize={12} fontWeight={600} fill={ink}>
        Campus load, today
      </text>
      <text x={140} y={42} fontSize={8} fill={ink3}>
        14 buildings, updated 2 min ago
      </text>
      <rect x={540} y={16} width={84} height={20} rx={4} fill={paper} stroke={line} />
      <text x={582} y={29} fontSize={8} fill={ink2} textAnchor="middle">
        Last 24 hours
      </text>

      {/* KPI cards */}
      {[
        ["Current load", "1.84 MW"],
        ["Peak forecast", "2.31 MW"],
        ["Forecast error", "3.2%"],
        ["Saved this month", "₹1.6 L"],
      ].map(([label, value], i) => (
        <g key={label} transform={`translate(${140 + i * 122} 56)`}>
          <rect width={112} height={52} rx={6} fill={paper} stroke={line} />
          <text x={10} y={18} fontSize={7.5} fill={ink3}>
            {label}
          </text>
          <text x={10} y={38} fontSize={14} fontWeight={600} fill={ink}>
            {value}
          </text>
        </g>
      ))}

      {/* line chart */}
      <g transform="translate(140 120)">
        <rect width={300} height={160} rx={6} fill={paper} stroke={line} />
        <text x={12} y={18} fontSize={8} fontWeight={600} fill={ink}>
          Load vs forecast (kW)
        </text>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={12} x2={288} y1={40 + i * 30} y2={40 + i * 30} stroke={soft} />
        ))}
        <path d={linePath(forecastSeries, 12, 36, 276, 108)} fill="none" stroke={ink3} strokeWidth={1.2} strokeDasharray="3 3" />
        <path d={linePath(loadSeries, 12, 36, 276, 108)} fill="none" stroke={accent} strokeWidth={2} />
      </g>

      {/* bar chart */}
      <g transform="translate(450 120)">
        <rect width={174} height={160} rx={6} fill={paper} stroke={line} />
        <text x={12} y={18} fontSize={8} fontWeight={600} fill={ink}>
          By building
        </text>
        {bars.map((b, i) => (
          <rect key={i} x={14 + i * 11} y={146 - b * 1.2} width={7} height={b * 1.2} rx={1.5} fill={i === 4 ? accent : "#C9D3E6"} />
        ))}
      </g>

      {/* table */}
      <g transform="translate(140 290)">
        <rect width={484} height={72} rx={6} fill={paper} stroke={line} />
        {["Academic Block A", "Library", "Hostel 3", "Mechanical Workshop"].slice(0, 3).map((row, i) => (
          <g key={row} transform={`translate(0 ${14 + i * 20})`}>
            <text x={12} y={8} fontSize={7.5} fill={ink}>
              {row}
            </text>
            <Bar x={180} y={3} w={140 - i * 30} h={5} c={i === 0 ? accent : "#C9D3E6"} />
            <text x={470} y={8} fontSize={7.5} fill={ink2} textAnchor="end">
              {[312, 248, 197][i]} kW
            </text>
          </g>
        ))}
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------- CAD */

export function CadMockup({ title = "CAD drawing" }: { title?: string }) {
  const stroke = "#2B2F36";
  return (
    <Svg title={title} bg="#FBFBF8">
      {/* drawing border */}
      <rect x={12} y={12} width={616} height={376} fill="none" stroke={stroke} strokeWidth={1.2} />
      <rect x={18} y={18} width={604} height={364} fill="none" stroke={stroke} strokeWidth={0.5} />

      {/* front view: gearbox housing */}
      <g transform="translate(70 70)" fill="none" stroke={stroke}>
        <rect x={0} y={0} width={220} height={150} rx={8} strokeWidth={1.4} />
        <circle cx={60} cy={75} r={38} strokeWidth={1.2} />
        <circle cx={60} cy={75} r={22} strokeWidth={0.8} />
        <circle cx={160} cy={75} r={28} strokeWidth={1.2} />
        <circle cx={160} cy={75} r={14} strokeWidth={0.8} />
        {[
          [12, 12],
          [208, 12],
          [12, 138],
          [208, 138],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={4} strokeWidth={0.8} />
        ))}
        {/* centre lines */}
        <g stroke={accent} strokeWidth={0.6} strokeDasharray="10 3 2 3">
          <line x1={10} y1={75} x2={210} y2={75} />
          <line x1={60} y1={25} x2={60} y2={125} />
          <line x1={160} y1={35} x2={160} y2={115} />
        </g>
        {/* dimensions */}
        <g strokeWidth={0.5}>
          <line x1={0} y1={-10} x2={220} y2={-10} />
          <line x1={0} y1={-14} x2={0} y2={-4} />
          <line x1={220} y1={-14} x2={220} y2={-4} />
          <line x1={-12} y1={0} x2={-12} y2={150} />
          <line x1={60} y1={170} x2={160} y2={170} />
          <line x1={60} y1={160} x2={60} y2={174} />
          <line x1={160} y1={160} x2={160} y2={174} />
        </g>
      </g>
      <g fontSize={8} fill={stroke} textAnchor="middle">
        <text x={180} y={56}>220</text>
        <text x={50} y={148} transform="rotate(-90 50 148)">150</text>
        <text x={180} y={252}>100 (centre distance)</text>
        <text x={130} y={110}>Ø76 H7</text>
        <text x={230} y={110}>Ø56 H7</text>
      </g>

      {/* side section view */}
      <g transform="translate(350 70)" fill="none" stroke={stroke}>
        <rect x={0} y={0} width={90} height={150} strokeWidth={1.4} />
        <rect x={10} y={10} width={70} height={130} strokeWidth={0.8} />
        <g stroke={ink3} strokeWidth={0.5}>
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={0} y1={i * 11} x2={10} y2={i * 11 + 10} />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`r${i}`} x1={80} y1={i * 11} x2={90} y2={i * 11 + 10} />
          ))}
        </g>
        <line x1={45} y1={-10} x2={45} y2={160} stroke={accent} strokeWidth={0.6} strokeDasharray="10 3 2 3" />
      </g>
      <text x={395} y={245} fontSize={8} fill={stroke} textAnchor="middle">
        Section A-A
      </text>

      {/* isometric hint */}
      <g transform="translate(500 80)" fill="none" stroke={stroke} strokeWidth={1}>
        <path d="M0 40 L50 15 L100 40 L50 65 Z" />
        <path d="M0 40 L0 100 L50 125 L50 65" />
        <path d="M100 40 L100 100 L50 125" />
        <ellipse cx={35} cy={88} rx={12} ry={16} transform="skewY(26) translate(0 -18)" />
      </g>

      {/* title block */}
      <g transform="translate(380 300)" stroke={stroke} fill="none" strokeWidth={0.8}>
        <rect width={242} height={76} />
        <line x1={0} y1={26} x2={242} y2={26} />
        <line x1={0} y1={51} x2={242} y2={51} />
        <line x1={130} y1={26} x2={130} y2={76} />
      </g>
      <g fontSize={8} fill={stroke}>
        <text x={388} y={317} fontWeight={600}>
          Gearbox housing, two-stage 12:1
        </text>
        <text x={388} y={342}>Material: AlSi10Mg</text>
        <text x={518} y={342}>Scale 1:2</text>
        <text x={388} y={367}>GEU Dept. of ME</text>
        <text x={518} y={367}>Sheet 1 of 3</text>
      </g>
    </Svg>
  );
}

/* ---------------------------------------------------------------------- PCB */

export function PcbMockup({ title = "Printed circuit board layout" }: { title?: string }) {
  const board = "#1E5A3C";
  const copper = "#C9A46A";
  const silk = "#F2F2EE";
  const traces = [
    "M120 120 L200 120 L230 150 L330 150",
    "M120 140 L190 140 L220 170 L330 170",
    "M120 160 L180 160 L210 190 L330 190",
    "M410 150 L470 150 L500 120 L540 120",
    "M410 170 L480 170 L510 200 L540 200",
    "M370 230 L370 280 L300 280 L280 300",
    "M390 230 L390 300 L460 300",
    "M150 250 L150 300 L230 300",
    "M120 200 L100 220 L100 320 L200 320",
  ];
  return (
    <Svg title={title} bg="#EEF0EC">
      <rect x={40} y={40} width={560} height={320} rx={14} fill={board} />
      {[
        [60, 60],
        [580, 60],
        [60, 340],
        [580, 340],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={10} fill={copper} />
          <circle cx={cx} cy={cy} r={5} fill="#EEF0EC" />
        </g>
      ))}
      <g fill="none" stroke={copper} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={0.85}>
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* microcontroller */}
      <rect x={330} y={130} width={80} height={80} rx={3} fill="#22262B" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} fill={copper}>
          <rect x={322} y={138 + i * 9} width={8} height={4} />
          <rect x={410} y={138 + i * 9} width={8} height={4} />
          <rect x={338 + i * 9} y={122} width={4} height={8} />
          <rect x={338 + i * 9} y={210} width={4} height={8} />
        </g>
      ))}
      <circle cx={340} cy={140} r={3} fill="#3A3F46" />
      <text x={370} y={174} fontSize={8} fill="#9AA0A8" textAnchor="middle">
        STM32L0
      </text>
      {/* LoRa module */}
      <rect x={470} y={230} width={100} height={70} rx={3} fill="#C7CCD2" />
      <rect x={478} y={238} width={84} height={54} rx={2} fill="none" stroke="#9DA3AB" />
      <text x={520} y={268} fontSize={8} fill="#4A4F58" textAnchor="middle">
        SX1276
      </text>
      {/* connector header */}
      <rect x={80} y={100} width={40} height={110} rx={2} fill="#2A2D31" />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x={93} y={108 + i * 20} width={14} height={14} fill={copper} />
      ))}
      {/* passives */}
      {[
        [230, 220],
        [260, 220],
        [290, 220],
        [230, 250],
        [260, 250],
        [440, 100],
        [470, 100],
        [180, 260],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={18} height={9} fill="#B7A27A" />
          <rect x={x} y={y} width={4} height={9} fill={silk} opacity={0.8} />
          <rect x={x + 14} y={y} width={4} height={9} fill={silk} opacity={0.8} />
        </g>
      ))}
      {/* vias */}
      {[
        [250, 150],
        [300, 280],
        [470, 150],
        [210, 300],
        [500, 200],
        [150, 300],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={4} fill={copper} stroke={board} strokeWidth={1.5} />
      ))}
      {/* silkscreen */}
      <g fill={silk} fontSize={9}>
        <text x={80} y={92}>J1</text>
        <text x={230} y={213}>R1 R2 C1</text>
        <text x={470} y={224}>U2</text>
        <text x={70} y={348}>GEU-SOIL-NODE rev B</text>
      </g>
    </Svg>
  );
}

/* ------------------------------------------------------------------- Mobile */

export function MobileMockup({ title = "Mobile app" }: { title?: string }) {
  const clip = `clip${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <Svg title={title} bg={soft}>
      {/* phone */}
      <g transform="translate(225 18)">
        <rect width={190} height={380} rx={28} fill={ink} />
        <rect x={8} y={8} width={174} height={364} rx={22} fill={paper} />
        <rect x={70} y={14} width={50} height={12} rx={6} fill={ink} />
        {/* map */}
        <g>
          <clipPath id={clip}>
            <rect x={8} y={36} width={174} height={190} />
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <rect x={8} y={36} width={174} height={190} fill="#EEF1EC" />
            <path d="M8 120 C60 110 90 150 182 130" stroke="#FFFFFF" strokeWidth={10} fill="none" />
            <path d="M60 36 C70 100 50 160 80 226" stroke="#FFFFFF" strokeWidth={8} fill="none" />
            <path d="M8 190 L182 170" stroke="#FFFFFF" strokeWidth={6} fill="none" />
            <rect x={110} y={60} width={50} height={36} rx={3} fill="#E0E5DC" />
            <rect x={20} y={150} width={30} height={24} rx={3} fill="#E0E5DC" />
            <path d="M30 210 C50 170 80 140 120 128 C140 122 150 100 160 72" stroke={accent} strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={120} cy={128} r={7} fill={accent} stroke={paper} strokeWidth={2.5} />
            <circle cx={160} cy={72} r={4} fill={ink} />
          </g>
        </g>
        {/* bottom sheet */}
        <rect x={8} y={216} width={174} height={156} rx={14} fill={paper} />
        <rect x={80} y={222} width={30} height={3} rx={1.5} fill={line} />
        <text x={22} y={246} fontSize={10} fontWeight={600} fill={ink}>
          Shuttle 2, Bell Road
        </text>
        <text x={22} y={260} fontSize={8} fill={ink3}>
          Next stop: Main Gate
        </text>
        <text x={168} y={252} fontSize={16} fontWeight={600} fill={accent} textAnchor="end">
          4 min
        </text>
        {["Main Gate", "Clock Tower", "Hostel Block C"].map((s, i) => (
          <g key={s} transform={`translate(22 ${282 + i * 24})`}>
            <circle cx={4} cy={-3} r={3.5} fill={i === 0 ? accent : paper} stroke={i === 0 ? accent : ink3} />
            {i < 2 && <line x1={4} y1={1} x2={4} y2={18} stroke={line} strokeWidth={1.5} />}
            <text x={16} y={0} fontSize={8} fill={ink}>
              {s}
            </text>
            <text x={146} y={0} fontSize={8} fill={ink3} textAnchor="end">
              {["4:12 pm", "4:19 pm", "4:26 pm"][i]}
            </text>
          </g>
        ))}
      </g>
    </Svg>
  );
}

/* -------------------------------------------------------------------- Paper */

export function PaperMockup({ title = "Research paper" }: { title?: string }) {
  const col = (x: number, y: number, rows: number, w: number) =>
    Array.from({ length: rows }).map((_, i) => (
      <Bar key={`${x}-${y}-${i}`} x={x} y={y + i * 9} w={i % 6 === 5 ? w * 0.6 : w} h={4} c="#D7DAE0" r={1} />
    ));
  return (
    <Svg title={title} bg="#ECEDEF">
      <g transform="translate(110 14)">
        <rect width={420} height={420} fill={paper} />
        <text x={210} y={36} fontSize={12} fontWeight={600} fill={ink} textAnchor="middle" fontFamily="Georgia, serif">
          Recognising Handwritten Garhwali Words
        </text>
        <text x={210} y={52} fontSize={12} fontWeight={600} fill={ink} textAnchor="middle" fontFamily="Georgia, serif">
          with a Small Convolutional Recurrent Network
        </text>
        <text x={210} y={70} fontSize={8} fill={ink2} textAnchor="middle" fontFamily="Georgia, serif">
          P. Nautiyal, A. Kumar · Graphic Era (Deemed to be University), Dehradun
        </text>
        <text x={40} y={96} fontSize={8} fontWeight={600} fill={ink} fontFamily="Georgia, serif">
          Abstract
        </text>
        {col(40, 104, 5, 340)}
        <text x={40} y={166} fontSize={8} fontWeight={600} fill={ink} fontFamily="Georgia, serif">
          1  Introduction
        </text>
        {col(40, 174, 14, 160)}
        {/* figure */}
        <g transform="translate(220 160)">
          <rect width={160} height={96} fill={paper} stroke={line} />
          {[30, 46, 58, 66, 72, 76, 79, 81].map((v, i) => (
            <rect key={i} x={12 + i * 18} y={84 - v} width={11} height={v} fill={i === 7 ? accent : "#AEB6C4"} />
          ))}
          <line x1={8} y1={84} x2={152} y2={84} stroke={ink2} strokeWidth={0.6} />
        </g>
        <text x={300} y={270} fontSize={7} fill={ink2} textAnchor="middle" fontFamily="Georgia, serif">
          Fig. 2. Word accuracy by training epoch.
        </text>
        {col(220, 284, 10, 160)}
        {col(40, 306, 10, 160)}
      </g>
    </Svg>
  );
}

/* --------------------------------------------------------------------- Code */

export function CodeMockup({ title = "Code editor" }: { title?: string }) {
  const lines: [number, string, string][] = [
    [0, "def", " run_case(source, case):"],
    [1, "", 'result = sandbox.run(source, stdin=case.input, timeout=2)'],
    [1, "if", " result.stdout.strip() != case.expected:"],
    [2, "return", " Feedback("],
    [3, "", "status=\"fail\","],
    [3, "", "hint=explain_diff(case.expected, result.stdout),"],
    [2, "", ")"],
    [1, "return", ' Feedback(status="pass")'],
    [0, "", ""],
    [0, "def", " review(submission):"],
    [1, "", "cases = load_cases(submission.assignment_id)"],
    [1, "return", " [run_case(submission.code, c) for c in cases]"],
  ];
  return (
    <Svg title={title}>
      <rect width={W} height={30} fill={soft} />
      <line x1={0} y1={30} x2={W} y2={30} stroke={line} />
      <rect x={150} y={0} width={110} height={30} fill={paper} />
      <text x={164} y={19} fontSize={9} fill={ink}>
        reviewer.py
      </text>
      <text x={276} y={19} fontSize={9} fill={ink3}>
        cases.json
      </text>
      {/* file tree */}
      <rect x={0} y={30} width={150} height={370} fill={soft} />
      {["reviewer.py", "sandbox.py", "explain.py", "cases.json", "tests/", "README.md"].map((f, i) => (
        <g key={f}>
          {i === 0 && <rect x={6} y={44 + i * 20} width={138} height={18} rx={3} fill={accentSoft} />}
          <text x={18} y={56 + i * 20} fontSize={9} fill={i === 0 ? accent : ink2}>
            {f}
          </text>
        </g>
      ))}
      {/* code */}
      <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize={9.5}>
        {lines.map(([indent, kw, rest], i) => (
          <g key={i} transform={`translate(0 ${58 + i * 18})`}>
            <text x={176} y={0} fill="#B5B9C0" textAnchor="end">
              {i + 1}
            </text>
            <text x={192 + indent * 20} y={0}>
              {kw && (
                <tspan fill={accent} fontWeight={600}>
                  {kw}
                </tspan>
              )}
              <tspan fill={ink}>{rest}</tspan>
            </text>
          </g>
        ))}
      </g>
      {/* test panel */}
      <rect x={150} y={290} width={490} height={110} fill={paper} />
      <line x1={150} y1={290} x2={W} y2={290} stroke={line} />
      <text x={166} y={310} fontSize={9} fontWeight={600} fill={ink}>
        Test results
      </text>
      {[
        ["Case 1: empty input", "pass"],
        ["Case 2: negative numbers", "fail"],
        ["Case 3: 10^6 elements", "pass"],
      ].map(([name, status], i) => (
        <g key={name} transform={`translate(166 ${330 + i * 20})`}>
          <rect x={0} y={-8} width={34} height={12} rx={6} fill={status === "pass" ? "#E4F1E8" : "#FBE7E4"} />
          <text x={17} y={1} fontSize={7.5} fill={status === "pass" ? "#2F6B45" : "#A23B2C"} textAnchor="middle">
            {status}
          </text>
          <text x={44} y={1} fontSize={8.5} fill={ink2}>
            {name}
          </text>
        </g>
      ))}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Thermal */

export function ThermalMockup({ title = "Thermal simulation" }: { title?: string }) {
  const fins = 9;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const heat = `heat${uid}`;
  const scale = `scale${uid}`;
  return (
    <Svg title={title} bg="#F7F7F8">
      <defs>
        <linearGradient id={heat} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#C8413A" />
          <stop offset="0.35" stopColor="#E5944A" />
          <stop offset="0.65" stopColor="#E8D36A" />
          <stop offset="1" stopColor="#6FA7D8" />
        </linearGradient>
        <linearGradient id={scale} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8413A" />
          <stop offset="0.35" stopColor="#E5944A" />
          <stop offset="0.65" stopColor="#E8D36A" />
          <stop offset="1" stopColor="#6FA7D8" />
        </linearGradient>
      </defs>
      <rect width={W} height={30} fill={paper} />
      <line x1={0} y1={30} x2={W} y2={30} stroke={line} />
      <text x={16} y={20} fontSize={9} fontWeight={600} fill={ink}>
        Steady-state thermal · Layout C
      </text>
      <text x={624} y={20} fontSize={8} fill={ink3} textAnchor="end">
        Mesh: 412,880 elements
      </text>
      {/* heat sink */}
      <g transform="translate(110 80)">
        <rect x={0} y={220} width={340} height={30} fill="#C8413A" />
        {Array.from({ length: fins }).map((_, i) => (
          <rect key={i} x={10 + i * 37} y={20 + Math.abs(4 - i) * 8} width={14} height={200 - Math.abs(4 - i) * 8} fill={`url(#${heat})`} />
        ))}
        <rect x={110} y={250} width={120} height={14} fill="#5A5F66" />
      </g>
      {/* colour scale */}
      <rect x={520} y={80} width={14} height={240} fill={`url(#${scale})`} />
      {["84.6 °C", "71.2", "57.9", "44.5", "31.1 °C"].map((t, i) => (
        <text key={t} x={542} y={86 + i * 59} fontSize={8} fill={ink2}>
          {t}
        </text>
      ))}
      <text x={280} y={374} fontSize={8} fill={ink2} textAnchor="middle">
        Max junction temperature 84.6 °C at 40 W, ambient 30 °C
      </text>
    </Svg>
  );
}

/* ------------------------------------------------------------------- Signal */

export function SignalMockup({ title = "Signal plot" }: { title?: string }) {
  const ecg = (noisy: boolean, y0: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 560; x += 2) {
      const t = (x % 140) / 140;
      let v = 0;
      if (t > 0.18 && t < 0.24) v = -Math.sin(((t - 0.18) / 0.06) * Math.PI) * 6;
      if (t > 0.3 && t < 0.32) v = 8;
      if (t >= 0.32 && t < 0.35) v = -52;
      if (t >= 0.35 && t < 0.37) v = 14;
      if (t > 0.5 && t < 0.62) v = -Math.sin(((t - 0.5) / 0.12) * Math.PI) * 12;
      if (noisy) v += Math.sin(x * 0.9) * 5 + Math.sin(x * 0.37) * 2;
      pts.push(`${x === 0 ? "M" : "L"}${40 + x},${(y0 + v).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <Svg title={title}>
      <rect width={W} height={30} fill={soft} />
      <line x1={0} y1={30} x2={W} y2={30} stroke={line} />
      <text x={16} y={20} fontSize={9} fontWeight={600} fill={ink}>
        Lead I · 500 Hz sampling
      </text>
      <text x={624} y={20} fontSize={8} fill={ink3} textAnchor="end">
        72 bpm
      </text>
      {/* grid */}
      <g stroke="#F0E3E1" strokeWidth={0.6}>
        {Array.from({ length: 29 }).map((_, i) => (
          <line key={`v${i}`} x1={40 + i * 20} y1={46} x2={40 + i * 20} y2={366} />
        ))}
        {Array.from({ length: 17 }).map((_, i) => (
          <line key={`h${i}`} x1={40} y1={46 + i * 20} x2={600} y2={46 + i * 20} />
        ))}
      </g>
      <text x={44} y={62} fontSize={8} fill={ink3}>
        Raw input
      </text>
      <path d={ecg(true, 130)} fill="none" stroke={ink3} strokeWidth={1.2} />
      <text x={44} y={222} fontSize={8} fill={accent}>
        After adaptive notch filter
      </text>
      <path d={ecg(false, 290)} fill="none" stroke={accent} strokeWidth={1.6} />
    </Svg>
  );
}

/* ---------------------------------------------------------------------- Map */

export function MapMockup({ title = "Risk map" }: { title?: string }) {
  const segments: [string, string][] = [
    ["M60 300 C120 260 160 280 210 230", "#C8413A"],
    ["M210 230 C260 190 300 200 340 160", "#E5944A"],
    ["M340 160 C380 130 430 140 470 110", "#C8413A"],
    ["M470 110 C510 90 540 100 580 70", "#E8C25A"],
    ["M210 230 C230 280 280 320 330 340", "#8DB07A"],
    ["M340 160 C360 210 420 240 470 260", "#E8C25A"],
    ["M470 260 C510 280 540 300 590 310", "#8DB07A"],
  ];
  return (
    <Svg title={title} bg="#F3F4F1">
      {/* contour lines */}
      <g fill="none" stroke="#DCDFD6" strokeWidth={1}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse key={i} cx={380} cy={190} rx={60 + i * 45} ry={34 + i * 26} transform={`rotate(-18 380 190)`} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={`b${i}`} cx={140} cy={110} rx={30 + i * 28} ry={20 + i * 18} />
        ))}
      </g>
      {/* river */}
      <path d="M0 360 C120 330 220 370 340 360 C460 350 540 380 640 370" stroke="#BFD3E6" strokeWidth={8} fill="none" />
      {/* roads coloured by risk */}
      <g fill="none" strokeWidth={5} strokeLinecap="round">
        {segments.map(([d, c]) => (
          <path key={d} d={d} stroke={c} />
        ))}
      </g>
      {/* places */}
      {[
        [60, 300, "Dehradun"],
        [340, 160, "Mussoorie Rd"],
        [580, 70, "Dhanaulti"],
        [590, 310, "Rishikesh Rd"],
      ].map(([x, y, n]) => (
        <g key={n as string}>
          <circle cx={x as number} cy={y as number} r={4.5} fill={paper} stroke={ink} strokeWidth={1.5} />
          <text x={(x as number) + 8} y={(y as number) - 8} fontSize={9} fill={ink} fontWeight={600}>
            {n}
          </text>
        </g>
      ))}
      {/* legend */}
      <g transform="translate(20 20)">
        <rect width={150} height={86} rx={6} fill={paper} stroke={line} />
        <text x={12} y={18} fontSize={8.5} fontWeight={600} fill={ink}>
          Landslide risk, monsoon
        </text>
        {[
          ["#C8413A", "High (41 segments)"],
          ["#E5944A", "Elevated (63)"],
          ["#E8C25A", "Moderate (72)"],
          ["#8DB07A", "Low (54)"],
        ].map(([c, l], i) => (
          <g key={l} transform={`translate(12 ${30 + i * 14})`}>
            <rect width={14} height={4} y={-3} rx={2} fill={c} />
            <text x={22} y={1} fontSize={7.5} fill={ink2}>
              {l}
            </text>
          </g>
        ))}
      </g>
    </Svg>
  );
}

/* ------------------------------------------------------------------ Lookup */

const byKind: Record<PreviewKind, (p: { title?: string }) => ReactNode> = {
  dashboard: DashboardMockup,
  cad: CadMockup,
  pcb: PcbMockup,
  mobile: MobileMockup,
  paper: PaperMockup,
  code: CodeMockup,
  thermal: ThermalMockup,
  signal: SignalMockup,
  map: MapMockup,
};

export function Mockup({ kind, title }: { kind: PreviewKind; title?: string }) {
  const Component = byKind[kind];
  return <Component title={title} />;
}
