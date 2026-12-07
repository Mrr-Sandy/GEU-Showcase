export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`logo${inverted ? " logo--inverted" : ""}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect width="22" height="22" rx="5" fill="var(--accent)" />
        <path d="M5.5 8.5L11 5.5l5.5 3-5.5 3z" fill="#fff" />
        <path d="M5.5 11.5l5.5 3 5.5-3M5.5 14.5l5.5 3 5.5-3" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        GEU <span className="logo__light">Build Hub</span>
      </span>
    </span>
  );
}
