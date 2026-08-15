import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { calculators } from "../../../lib/calculators";
import { categoryGuides, getCategoryGuide } from "../../../lib/categories";
import { CalculatorCard } from "../../components/CalculatorCard";
import { PageShell } from "../../components/SiteShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = getCategoryGuide((await params).slug);
  if (!guide) return {};
  const description = `${guide.summary} Includes editable assumptions, worked examples and practical guidance.`;
  return {
    title: `${guide.name} Calculators`,
    description,
    alternates: { canonical: `/categories/${guide.slug}` },
    openGraph: {
      title: `${guide.name} Calculators | BuildCalc`,
      description,
      url: `https://build.easytool.me/categories/${guide.slug}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "BuildCalc — Measure. Estimate. Build." }],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getCategoryGuide((await params).slug);
  if (!guide) notFound();
  const tools = calculators.filter((calculator) => calculator.category === guide.name);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${guide.name} Calculators`,
        url: `https://build.easytool.me/categories/${guide.slug}`,
        description: guide.summary,
        dateModified: "2026-08-16",
        publisher: { "@type": "Organization", name: "EasyTool.me", url: "https://www.easytool.me" },
        mainEntity: { "@type": "ItemList", itemListElement: tools.map((tool, index) => ({ "@type": "ListItem", position: index + 1, name: tool.name, url: `https://build.easytool.me/calculators/${tool.slug}` })) },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://build.easytool.me/" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://build.easytool.me/calculators" },
          { "@type": "ListItem", position: 3, name: guide.name, item: `https://build.easytool.me/categories/${guide.slug}` },
        ],
      },
      { "@type": "FAQPage", mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ],
  };

  return <PageShell><main>
    <section className="page-hero blueprint-grid"><div className="shell"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/calculators">Calculators</Link><span>/</span><span>{guide.name}</span></nav><span className="section-index">PROJECT GUIDE</span><h1>{guide.name}<br /><em>calculators.</em></h1><p>{guide.summary}</p></div></section>
    <div className="shell category-guide">
      <section className="guide-intro"><span className="step-label">START HERE</span><h2>Plan the quantity before the purchase.</h2><p>{guide.introduction}</p></section>
      <section><div className="directory-heading"><div><span>01</span><h2>Choose a calculator</h2></div><p>{tools.length} focused tool{tools.length === 1 ? "" : "s"}</p></div><div className="card-grid">{tools.map((tool) => <CalculatorCard calculator={tool} key={tool.slug} />)}</div></section>
      <div className="guide-columns"><section><span className="step-label">02 / WORKFLOW</span><h2>A practical estimating sequence</h2><ol>{guide.planningSteps.map((step) => <li key={step}>{step}</li>)}</ol></section><section><span className="step-label">03 / CHECK YOUR WORK</span><h2>Common mistakes to avoid</h2><ul>{guide.commonMistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul></section></div>
      <section className="faq-section"><span className="step-label">04 / QUICK ANSWERS</span><h2>{guide.name} FAQ</h2><div className="faq-list">{guide.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>
      <p className="editorial-note">This guide is published and maintained by <Link href="/about">EasyTool.me</Link>. Review the <Link href="/methodology">calculation methodology</Link> and verify project-specific requirements with the selected product supplier or a qualified professional. Last materially reviewed August 16, 2026.</p>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </main></PageShell>;
}
