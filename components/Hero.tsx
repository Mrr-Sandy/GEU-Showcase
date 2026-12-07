import { Mockup } from "./mockups/Mockups";
import { ScrollStage } from "./ScrollStage";
import type { PreviewKind } from "@/lib/types";

const columns: { kind: PreviewKind; label: string }[][] = [
  [
    { kind: "paper", label: "Research paper on handwritten Garhwali text recognition" },
    { kind: "signal", label: "ECG signal before and after filtering" },
    { kind: "cad", label: "CAD drawing of a gearbox housing" },
  ],
  [
    { kind: "dashboard", label: "Campus energy dashboard" },
    { kind: "pcb", label: "Soil sensor circuit board layout" },
    { kind: "code", label: "Lab assignment reviewer in a code editor" },
  ],
  [
    { kind: "mobile", label: "Shuttle tracker mobile app" },
    { kind: "map", label: "Landslide risk map of the Doon valley" },
    { kind: "dashboard", label: "Campus energy dashboard" },
  ],
  [
    { kind: "thermal", label: "Heat sink thermal simulation" },
    { kind: "cad", label: "CAD drawing of a gearbox housing" },
    { kind: "paper", label: "Research paper" },
  ],
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__copy">
        <p className="hero__kicker">The student project showcase of Graphic Era (Deemed to be University), Dehradun</p>
        <h1 id="hero-title" className="hero__title">
          Showcase what you build at GEU
        </h1>
        <p className="hero__sub">
          Dashboards, machines, circuits and papers from students in every department, with the details of how each one works.
        </p>
        <div className="hero__ctas">
          <a href="#explore" className="btn btn--primary btn--lg">
            Explore projects
          </a>
          <a href="#submit" className="btn btn--ghost btn--lg">
            Submit your project
          </a>
        </div>
      </div>

      <ScrollStage className="wall" distance={0.75}>
        <div className="wall__plane" aria-hidden="true">
          {columns.map((col, ci) => (
            <div className="wall__col" key={ci}>
              {col.map((tile, ti) => (
                <figure className="tile" key={ti}>
                  <Mockup kind={tile.kind} title={tile.label} />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </ScrollStage>
    </section>
  );
}
