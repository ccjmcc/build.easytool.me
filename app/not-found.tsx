import Link from "next/link";
import { PageShell } from "./components/SiteShell";
export default function NotFound() { return <PageShell><main className="not-found blueprint-grid"><div><span className="section-index">404 / OFF THE PLAN</span><h1>That measurement<br />doesn’t exist.</h1><p>The page may have moved. The calculator directory is still right where we left it.</p><Link href="/calculators" className="button primary-button">Browse calculators →</Link></div></main></PageShell>; }
