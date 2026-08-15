import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorCard } from "../components/CalculatorCard";
import { PageShell } from "../components/SiteShell";
import { calculators, categories } from "../../lib/calculators";
import { getCategoryGuideByName } from "../../lib/categories";

export const metadata: Metadata = {
  title: "Construction & Home Improvement Calculators",
  description: "Browse 20 free construction calculators for concrete, gravel, paint, flooring, roofing, landscaping and material planning with visible formulas.",
  alternates: { canonical: "/calculators" },
  openGraph: {
    title: "Construction & Home Improvement Calculators | BuildCalc",
    description: "Browse 20 practical material calculators with editable assumptions, worked examples and transparent formulas.",
    url: "https://build.easytool.me/calculators",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BuildCalc calculator library" }],
  },
};

export default function CalculatorsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Construction & Home Improvement Calculators",
    url: "https://build.easytool.me/calculators",
    description: metadata.description,
    dateModified: "2026-08-16",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: calculators.map((calculator, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: calculator.name,
        url: `https://build.easytool.me/calculators/${calculator.slug}`,
      })),
    },
  };

  return (
    <PageShell>
      <main>
        <section className="page-hero blueprint-grid">
          <div className="shell">
            <span className="section-index">CALCULATOR LIBRARY</span>
            <h1>Every number your<br /><em>project needs.</em></h1>
            <p>Free planning tools for material quantities, packaging, waste and preliminary cost. Each calculator includes its formula, editable assumptions, a worked example and practical limitations. No account required.</p>
          </div>
        </section>
        <div className="shell directory-wrap">
          {categories.map((category) => {
            const items = calculators.filter((item) => item.category === category);
            const guide = getCategoryGuideByName(category)!;
            return (
              <section className="directory-section" id={guide.slug} key={category}>
                <div className="directory-heading">
                  <div><span>{String(categories.indexOf(category) + 1).padStart(2, "0")}</span><h2>{category}</h2></div>
                  <Link className="category-guide-link" href={`/categories/${guide.slug}`}>Read planning guide →</Link>
                </div>
                <div className="card-grid">{items.map((calculator) => <CalculatorCard calculator={calculator} key={calculator.slug} />)}</div>
              </section>
            );
          })}
          <p className="editorial-note">All calculators are maintained by EasyTool.me and calculate in your browser. Review our <Link href="/methodology">methodology</Link>, learn <Link href="/about">why BuildCalc exists</Link>, or <Link href="/contact">report a calculation issue</Link>.</p>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </PageShell>
  );
}
