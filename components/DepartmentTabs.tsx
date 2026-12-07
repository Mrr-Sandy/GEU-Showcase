"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { DepartmentId } from "@/lib/types";

type Tab = { id: "all" | DepartmentId; label: string };

export function DepartmentTabs({
  tabs,
  cards,
}: {
  tabs: Tab[];
  cards: { id: string; department: DepartmentId; node: ReactNode }[];
}) {
  const [selected, setSelected] = useState<Tab["id"]>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setSelected(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  const visible = cards.filter((c) => selected === "all" || c.department === selected);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Filter projects by department">
        {tabs.map((t, i) => {
          const isSelected = t.id === selected;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={isSelected}
              aria-controls="projects-panel"
              tabIndex={isSelected ? 0 : -1}
              className={`tabs__tab${isSelected ? " is-selected" : ""}`}
              onClick={() => setSelected(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div id="projects-panel" role="tabpanel" aria-labelledby={`tab-${selected}`} className="grid">
        {visible.map((c) => (
          <div key={c.id} className="grid__cell">
            {c.node}
          </div>
        ))}
      </div>
    </>
  );
}
