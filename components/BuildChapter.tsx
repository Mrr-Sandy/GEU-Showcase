"use client";

import { useCallback, useRef, useState, type CSSProperties } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { DashboardBody } from "./mockups/Mockups";
import { accent, accentSoft, ink, ink2, ink3, line, paper, soft } from "./mockups/palette";

/*
 * Scroll timeline of the chapter (p runs 0 to 1 across the tall section):
 *   0.00 - 0.18  the assembled dashboard tilts into an isometric view and splits into layers
 *   0.18 - 1.00  each layer is highlighted in turn, from the data up to the interface
 */
const EXPLODE_END = 0.18;

const layers = [
  {
    id: "data",
    name: "Data",
    line: "Smart meters in 14 buildings send a reading every 15 minutes into a PostgreSQL time-series table.",
  },
  {
    id: "model",
    name: "Model",
    line: "A gradient-boosted model trained on two years of readings, weather and the academic calendar predicts tomorrow's load.",
  },
  {
    id: "api",
    name: "API",
    line: "A small FastAPI service serves readings and forecasts, and retrains the model every Sunday night.",
  },
  {
    id: "interface",
    name: "Interface",
    line: "The facilities team sees live load, the forecast and alerts on one Next.js dashboard.",
  },
] as const;

function activeFromProgress(p: number) {
  if (p < EXPLODE_END) return -1;
  const step = (1 - EXPLODE_END) / layers.length;
  return Math.min(layers.length - 1, Math.floor((p - EXPLODE_END) / step));
}

export function BuildChapter() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  const onProgress = useCallback((p: number) => {
    const explode = Math.min(1, p / EXPLODE_END);
    ref.current?.style.setProperty("--e", explode.toFixed(4));
    setActive((prev) => {
      const next = activeFromProgress(p);
      return prev === next ? prev : next;
    });
  }, []);

  useScrollProgress(ref, { type: "sticky" }, onProgress);

  return (
    <section ref={ref} className="chapter" id="featured" aria-labelledby="chapter-title" data-active={active}>
      <div className="chapter__sticky">
        <div className="container chapter__grid">
          <div className="chapter__copy">
            <p className="label">Featured project</p>
            <h2 id="chapter-title" className="section-title">
              See how a project is actually built
            </h2>
            <p className="chapter__intro">
              Campus energy monitor, by three third-year CSE students. Scroll to take it apart, one layer at a time.
            </p>

            <ol className="layers">
              {layers.map((layer, i) => (
                <li key={layer.id} className={`layers__item${i === active ? " is-active" : ""}`} aria-current={i === active ? "step" : undefined}>
                  <span className="layers__index" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="layers__name">{layer.name}</h3>
                    <p className="layers__line">{layer.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="stage" aria-hidden="true">
            <div className="stage__stack">
              {layers.map((layer, i) => (
                <div
                  key={layer.id}
                  className={`plate plate--${layer.id}${i === active ? " is-active" : ""}${active >= 0 && i !== active ? " is-dim" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  <PlateArt id={layer.id} />
                  <span className="plate__tag">{layer.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Layer art */

const PW = 640;
const PH = 372;

function PlateArt({ id }: { id: (typeof layers)[number]["id"] }) {
  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} className="plate__svg" preserveAspectRatio="xMidYMid slice">
      <rect width={PW} height={PH} fill={id === "interface" ? paper : soft} />
      {id === "interface" && <DashboardBody />}
      {id === "api" && <ApiArt />}
      {id === "model" && <ModelArt />}
      {id === "data" && <DataArt />}
    </svg>
  );
}

function ApiArt() {
  const endpoints = [
    ["GET", "/buildings", "14 items"],
    ["GET", "/readings?building=lib&from=-24h", "96 rows"],
    ["GET", "/forecast?date=tomorrow", "24 values"],
    ["POST", "/alerts/subscribe", "201"],
  ];
  return (
    <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
      {endpoints.map(([method, path, out], i) => (
        <g key={path} transform={`translate(48 ${48 + i * 70})`}>
          <rect width={544} height={52} rx={8} fill={paper} stroke={line} />
          <rect x={14} y={15} width={44} height={22} rx={4} fill={method === "GET" ? accentSoft : "#E9ECF1"} />
          <text x={36} y={30} fontSize={10} fontWeight={700} textAnchor="middle" fill={method === "GET" ? accent : ink}>
            {method}
          </text>
          <text x={74} y={30} fontSize={12} fill={ink}>
            {path}
          </text>
          <text x={528} y={30} fontSize={10} fill={ink3} textAnchor="end">
            {out}
          </text>
        </g>
      ))}
    </g>
  );
}

function ModelArt() {
  const features = ["Hour of day", "Temperature", "Day of week", "Exam week", "Last 7 days"];
  return (
    <g>
      {features.map((f, i) => (
        <g key={f} transform={`translate(48 ${52 + i * 56})`}>
          <rect width={150} height={36} rx={6} fill={paper} stroke={line} />
          <text x={14} y={22} fontSize={11} fill={ink2}>
            {f}
          </text>
          <path d={`M150 18 C 210 18, 210 ${134 - i * 56}, 262 ${134 - i * 56}`} stroke="#C5CCD8" fill="none" strokeWidth={1.4} />
        </g>
      ))}
      <g transform="translate(310 136)">
        <rect width={150} height={100} rx={10} fill={paper} stroke={accent} strokeWidth={1.5} />
        <text x={75} y={42} fontSize={12} fontWeight={600} fill={ink} textAnchor="middle">
          Gradient-boosted
        </text>
        <text x={75} y={60} fontSize={12} fontWeight={600} fill={ink} textAnchor="middle">
          trees
        </text>
        <text x={75} y={80} fontSize={9.5} fill={ink3} textAnchor="middle">
          400 trees, depth 6
        </text>
      </g>
      <path d="M460 186 L500 186" stroke={accent} strokeWidth={1.6} />
      <g transform="translate(500 146)">
        <rect width={100} height={80} rx={8} fill={paper} stroke={line} />
        <text x={50} y={34} fontSize={10} fill={ink3} textAnchor="middle">
          Next-day load
        </text>
        <text x={50} y={56} fontSize={15} fontWeight={600} fill={ink} textAnchor="middle">
          2.31 MW
        </text>
      </g>
    </g>
  );
}

function DataArt() {
  const cols = ["timestamp", "building", "kwh", "temp_c"];
  const rows = [
    ["2026-12-07 09:00", "library", "61.4", "14.2"],
    ["2026-12-07 09:00", "block_a", "78.9", "14.2"],
    ["2026-12-07 09:00", "hostel_3", "40.2", "14.2"],
    ["2026-12-07 09:15", "library", "63.0", "14.6"],
    ["2026-12-07 09:15", "block_a", "80.7", "14.6"],
    ["2026-12-07 09:15", "hostel_3", "38.8", "14.6"],
    ["2026-12-07 09:30", "library", "64.1", "15.1"],
  ];
  const colX = [24, 200, 330, 430];
  return (
    <g transform="translate(48 40)">
      <rect width={544} height={292} rx={8} fill={paper} stroke={line} />
      <rect width={544} height={34} rx={8} fill="#EEF0F3" />
      <rect y={26} width={544} height={8} fill="#EEF0F3" />
      <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize={11}>
        {cols.map((c, i) => (
          <text key={c} x={colX[i]} y={22} fill={ink2} fontWeight={600}>
            {c}
          </text>
        ))}
        {rows.map((r, ri) => (
          <g key={ri} transform={`translate(0 ${58 + ri * 34})`}>
            {ri > 0 && <line x1={0} x2={544} y1={-20} y2={-20} stroke={soft} />}
            {r.map((cell, ci) => (
              <text key={ci} x={colX[ci]} y={0} fill={ci === 2 ? accent : ink}>
                {cell}
              </text>
            ))}
          </g>
        ))}
      </g>
    </g>
  );
}
