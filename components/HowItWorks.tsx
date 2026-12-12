const steps = [
  {
    title: "Upload",
    body: "Add screenshots, a short write-up, your repository or CAD files, and tag your course and team.",
    icon: (
      <path d="M12 16V5m0 0l-4.5 4.5M12 5l4.5 4.5M5 15v3a1 1 0 001 1h12a1 1 0 001-1v-3" />
    ),
  },
  {
    title: "Get feedback",
    body: "Students and faculty like or dislike, comment and ask how it works. Good questions make the write-up better.",
    icon: (
      <path d="M5 6.5A1.5 1.5 0 016.5 5h11A1.5 1.5 0 0119 6.5v8a1.5 1.5 0 01-1.5 1.5H10l-4 3v-3h0.5A1.5 1.5 0 015 14.5z" />
    ),
  },
  {
    title: "Collaborate",
    body: "Find teammates from other departments for your next build, or join a project that needs your skills.",
    icon: (
      <path d="M9 11a3 3 0 100-6 3 3 0 000 6zm7 1a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5m1-4.8c2.2.2 3.7 1.9 4 4.8" />
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="section how" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head">
          <p className="label">How it works</p>
          <h2 id="how-title" className="section-title">
            From your laptop to the whole campus in three steps
          </h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <div className="step__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </div>
              <p className="step__num">Step {i + 1}</p>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
