import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="about">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo />
          <p>
            GEU Build Hub is the official student project showcase of Graphic Era (Deemed to be University), Bell Road,
            Clement Town, Dehradun, Uttarakhand.
          </p>
        </div>
        <nav aria-label="Footer" className="footer__cols">
          <div>
            <h2 className="footer__heading">Showcase</h2>
            <ul>
              <li><a href="/#explore">Explore projects</a></li>
              <li><a href="/leaderboard">Leaderboard</a></li>
              <li><a href="/#featured">Featured</a></li>
              <li><a href="/#submit">Submit your project</a></li>
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">University</h2>
            <ul>
              <li><a href="https://www.geu.ac.in" rel="noopener">geu.ac.in</a></li>
              <li><a href="/#how-it-works">How it works</a></li>
              <li><a href="/#about">About</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="container footer__base">
        <p>© {year} Graphic Era (Deemed to be University)</p>
        <p>Made by students, for students.</p>
      </div>
    </footer>
  );
}
