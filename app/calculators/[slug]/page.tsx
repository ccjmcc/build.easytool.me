import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorCard } from "../../components/CalculatorCard";
import { CalculatorClient } from "../../components/CalculatorClient";
import { PageShell } from "../../components/SiteShell";
import { calculators, getCalculator, relatedCalculators } from "../../../lib/calculators";
import { getCategoryGuideByName } from "../../../lib/categories";

export function generateStaticParams() { return calculators.map((calculator) => ({ slug: calculator.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) return {};
  return { title: `${calculator.name} — ${calculator.eyebrow}`, description: calculator.summary, alternates: { canonical: `/calculators/${calculator.slug}` }, openGraph: { title: `${calculator.name} | BuildCalc`, description: calculator.summary, url: `https://build.easytool.me/calculators/${calculator.slug}`, images: [{ url: "/og.png", width: 1200, height: 630, alt: "BuildCalc — Measure. Estimate. Build." }] } };
}

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) notFound();
  const related = relatedCalculators(calculator);
  const categoryGuide = getCategoryGuideByName(calculator.category)!;
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "WebApplication", name: calculator.name, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", url: `https://build.easytool.me/calculators/${calculator.slug}`, description: calculator.summary, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, featureList: [calculator.eyebrow, "Imperial and metric inputs", "Editable waste and price assumptions", "Local browser calculation"] }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://build.easytool.me/" }, { "@type": "ListItem", position: 2, name: calculator.category, item: `https://build.easytool.me/categories/${categoryGuide.slug}` }, { "@type": "ListItem", position: 3, name: calculator.name, item: `https://build.easytool.me/calculators/${calculator.slug}` }] }] };
  return <PageShell><main><section className="tool-hero blueprint-grid"><div className="shell"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={`/categories/${categoryGuide.slug}`}>{calculator.category}</Link><span>/</span><span>{calculator.name}</span></nav><div className="tool-title"><div><span className="section-index">{calculator.category.toUpperCase()}</span><h1>{calculator.name}</h1><p>{calculator.description}</p></div><div className="tool-stamp"><span>FREE</span><strong>Private<br />by design</strong><small>Inputs stay on this device</small></div></div></div></section><section className="shell tool-main"><CalculatorClient calculator={calculator} /><div className="content-grid"><article className="method-card"><span className="step-label">FORMULA</span><h2>How this estimate works</h2><p>{calculator.formula}</p><p>BuildCalc converts measurements to a consistent internal unit, applies your project geometry and only then adds the selected waste allowance. Packaging quantities are rounded up because partial bags, blocks or boxes usually cannot be ordered.</p></article><article className="tips-card"><span className="step-label">BEFORE YOU ORDER</span><h2>Field notes</h2><ul>{calculator.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></article></div><aside className="safety-callout"><strong>Quantity estimate, not professional design.</strong><p>This calculator does not evaluate structural capacity, code compliance, site conditions, labor, taxes, delivery minimums or product suitability. Confirm critical requirements with qualified professionals and the material supplier.</p></aside><section className="related-section"><div className="section-heading compact"><div><span className="section-index">KEEP ESTIMATING</span><h2>Related calculators</h2></div></div><div className="card-grid">{related.map((item) => <CalculatorCard calculator={item} key={item.slug} />)}</div></section></section></main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></PageShell>;
}
