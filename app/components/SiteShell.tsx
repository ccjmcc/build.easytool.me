import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="BuildCalc home">
          <span className="brand-mark" aria-hidden="true">BC</span>
          <span>BuildCalc</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <Link href="/calculators">Calculators</Link>
          <Link href="/methodology">How it works</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link href="/calculators/concrete-calculator" className="header-cta">Start calculating</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark">BC</span><span>BuildCalc</span></Link>
          <p>Practical material estimators for real projects. Free, fast and private.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/calculators">All calculators</Link>
          <Link href="/categories/concrete-and-masonry">Concrete &amp; masonry</Link>
          <Link href="/categories/ground-and-landscape">Ground &amp; landscape</Link>
          <Link href="/categories/interior-finishes">Interior finishes</Link>
          <Link href="/categories/roof-and-exterior">Roof &amp; exterior</Link>
          <Link href="/categories/measurement">Measurement</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/about">About</Link>
        </div>
        <div>
          <h2>Legal</h2>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-note">
          <span className="status-dot" />
          <p>Calculations run in your browser. No project dimensions are uploaded.</p>
        </div>
      </div>
      <div className="shell copyright">© {new Date().getFullYear()} BuildCalc by EasyTool.me. Planning estimates only.</div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
