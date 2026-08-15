import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "About BuildCalc — Publisher & Review Process",
  description: "Learn who publishes BuildCalc, why the construction calculators exist, how formulas are reviewed and what every estimate does and does not cover.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell>
      <main>
        <section className="page-hero blueprint-grid"><div className="shell"><span className="section-index">ABOUT BUILDCALC</span><h1>Useful math for<br /><em>real projects.</em></h1><p>BuildCalc is an independent collection of practical material estimators published and maintained by EasyTool.me.</p></div></section>
        <article className="shell prose-page">
          <h2>Why we built it</h2>
          <p>Project estimates often hide the values that matter: material density, product coverage, waste and package rounding. BuildCalc keeps those assumptions visible and editable so a homeowner, contractor or DIYer can check the result before a purchase instead of relying on one unexplained number.</p>

          <h2>What we publish</h2>
          <p>We focus on geometric quantities, coverage, packaging and preliminary material cost. Every calculator documents its formula, practical use cases, worked example, common questions and limitations. We do not present automated results as structural design, code approval, a supplier quote or professional advice.</p>

          <h2>Who is responsible for the content</h2>
          <p>BuildCalc is created and maintained by the EasyTool.me editorial team. The publisher is identified on every calculator page, and visitors can reach us at <a href="mailto:contact@easytool.me">contact@easytool.me</a>. We do not invent individual expert bylines or credentials; project-specific engineering and code decisions belong with qualified local professionals.</p>

          <h2>How calculators are reviewed</h2>
          <p>We check unit conversion, geometric formulas, allowance order, package rounding and reproducible sample inputs. Product-dependent values remain editable and are labeled as planning assumptions. The complete process is documented in our <Link href="/methodology">calculation methodology</Link>.</p>

          <h2>Privacy by default</h2>
          <p>Project dimensions and prices are calculated in the browser. BuildCalc does not require an account and does not send calculator input values to a server or to Google Analytics. Our <Link href="/privacy">privacy policy</Link> explains the limited technical and usage information that may be processed.</p>

          <h2>Corrections are welcome</h2>
          <p>A trustworthy calculator should make errors easy to reproduce and correct. Send the calculator URL, all inputs, the output received, the expected result and a reliable source through the <Link href="/contact">contact page</Link>. We review reproducible corrections before changing formulas or defaults.</p>

          <p className="editorial-note">BuildCalc launched in 2026 and was last materially reviewed August 16, 2026. It is part of EasyTool.me&apos;s free browser-based utility collection.</p>
        </article>
      </main>
    </PageShell>
  );
}
