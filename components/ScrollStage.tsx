"use client";

import { useRef, type ReactNode } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

/** Wraps server-rendered content and exposes page scroll progress as `--p`. */
export function ScrollStage({
  className,
  distance,
  children,
}: {
  className?: string;
  distance: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, { type: "page", distance });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
