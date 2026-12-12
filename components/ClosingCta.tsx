export function ClosingCta() {
  return (
    <section className="cta" id="submit" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <h2 id="cta-title" className="cta__title">
          Built something this semester? Put it where everyone can see it.
        </h2>
        <p className="cta__sub">Submitting takes about ten minutes. You need your GEU email and a few screenshots.</p>
        <div className="cta__actions">
          <a href="/#submit" className="btn btn--light btn--lg">
            Submit your project
          </a>
          <a href="/#explore" className="btn btn--outline-light btn--lg">
            Explore projects
          </a>
        </div>
      </div>
    </section>
  );
}
