import Link from "next/link";
import { CalculatorCard } from "./components/CalculatorCard";
import { PageShell } from "./components/SiteShell";
import { calculators, categories } from "../lib/calculators";

export default function Home() {
  const featured = ["concrete-calculator", "gravel-calculator", "paint-calculator", "flooring-calculator", "roofing-calculator", "mulch-calculator"].map((slug) => calculators.find((item) => item.slug === slug)!).filter(Boolean);
  const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "BuildCalc", url: "https://build.easytool.me/", description: "Free construction and home improvement calculators.", potentialAction: { "@type": "SearchAction", target: "https://build.easytool.me/calculators?q={search_term_string}", "query-input": "required name=search_term_string" } };
  return (
    <PageShell>
      <main>
        <section className="hero blueprint-grid">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="kicker"><span />Built for the job before the job</div>
              <h1>Measure once.<br /><em>Estimate right.</em></h1>
              <p>Fast, transparent material calculators for homeowners, contractors and serious DIYers. Every result shows the math—and every assumption stays in your control.</p>
              <div className="hero-actions"><Link className="button primary-button" href="/calculators/concrete-calculator">Calculate a project <span>→</span></Link><Link className="button text-button" href="/calculators">Browse all 20 tools</Link></div>
              <div className="trust-row"><span>No sign-up</span><span>Imperial + metric</span><span>Runs in your browser</span></div>
            </div>
            <div className="hero-demo" aria-label="Example concrete estimate">
              <div className="demo-toolbar"><span>Concrete slab</span><span className="window-dots" /></div>
              <div className="demo-diagram"><div className="slab-shape"><span className="dimension dimension-width">12 ft</span><span className="dimension dimension-depth">4 in</span><span className="dimension dimension-length">20 ft</span></div></div>
              <div className="demo-result"><span>Order estimate</span><strong>3.26 yd³</strong><small>includes 10% waste</small></div>
              <div className="demo-metrics"><div><span>60 lb bags</span><b>196</b></div><div><span>Approx. weight</span><b>6.4 tons</b></div></div>
            </div>
          </div>
        </section>

        <section className="stats-strip"><div className="shell stats-grid"><div><strong>20</strong><span>job-ready calculators</span></div><div><strong>5</strong><span>project categories</span></div><div><strong>0</strong><span>measurements uploaded</span></div><div><strong>100%</strong><span>free to use</span></div></div></section>

        <section className="section shell">
          <div className="section-heading"><div><span className="section-index">01 / POPULAR TOOLS</span><h2>Start with the project<br />in front of you.</h2></div><p>Materials are expensive. A useful estimate should show more than one mystery number.</p></div>
          <div className="card-grid">{featured.map((calculator, index) => <CalculatorCard calculator={calculator} index={index} key={calculator.slug} />)}</div>
          <div className="center-action"><Link href="/calculators" className="button outline-button">View all calculators <span>→</span></Link></div>
        </section>

        <section className="section process-section">
          <div className="shell">
            <div className="section-heading light"><div><span className="section-index">02 / THE BUILDCALC STANDARD</span><h2>Useful numbers.<br />Visible assumptions.</h2></div><p>Every tool follows the same practical workflow so you can check the result before you order.</p></div>
            <div className="process-grid"><article><span>01</span><h3>Measure the project</h3><p>Enter real dimensions with imperial or metric units. Split irregular shapes into simple sections.</p></article><article><span>02</span><h3>Adjust the assumptions</h3><p>Control waste, coverage, density, bag yield and price instead of accepting hidden defaults.</p></article><article><span>03</span><h3>Verify before buying</h3><p>Review the formula and confirm product-specific values with the manufacturer or supplier.</p></article></div>
          </div>
        </section>

        <section className="section shell category-section">
          <div className="section-heading"><div><span className="section-index">03 / CATEGORIES</span><h2>From foundation<br />to finish.</h2></div><p>A focused library for material quantities, coverage, packaging and preliminary cost.</p></div>
          <div className="category-list">{categories.map((category, index) => <Link key={category} href={`/calculators#${category.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{category}</strong><em>{calculators.filter((item) => item.category === category).length} tools</em><b>↗</b></Link>)}</div>
        </section>

        <section className="cta-section blueprint-grid"><div className="shell cta-inner"><span className="section-index">READY WHEN YOU ARE</span><h2>Put a number<br />on the next project.</h2><p>Choose a calculator, enter the measurements, and get an editable planning estimate in seconds.</p><Link className="button primary-button" href="/calculators">Browse all calculators <span>→</span></Link></div></section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
    </PageShell>
  );
}
