import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorCard } from "../components/CalculatorCard";
import { PageShell } from "../components/SiteShell";
import { calculators, categories } from "../../lib/calculators";
import { getCategoryGuideByName } from "../../lib/categories";

export const metadata: Metadata = { title: "Construction & Home Improvement Calculators", description: "Browse free calculators for concrete, gravel, landscaping, paint, flooring, drywall, roofing, masonry and project measurements.", alternates: { canonical: "/calculators" } };

export default function CalculatorsPage() {
  return <PageShell><main><section className="page-hero blueprint-grid"><div className="shell"><span className="section-index">CALCULATOR LIBRARY</span><h1>Every number your<br /><em>project needs.</em></h1><p>Free planning tools for material quantities, packaging, waste and preliminary cost. No account required.</p></div></section><div className="shell directory-wrap">{categories.map((category) => { const items = calculators.filter((item) => item.category === category); const guide = getCategoryGuideByName(category)!; return <section className="directory-section" id={guide.slug} key={category}><div className="directory-heading"><div><span>{String(categories.indexOf(category) + 1).padStart(2, "0")}</span><h2>{category}</h2></div><Link className="category-guide-link" href={`/categories/${guide.slug}`}>Read planning guide →</Link></div><div className="card-grid">{items.map((calculator) => <CalculatorCard calculator={calculator} key={calculator.slug} />)}</div></section>; })}</div></main></PageShell>;
}
