import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Calculation Methodology",
  description: "How BuildCalc handles geometry, unit conversion, waste, density, product coverage, package rounding, cost and calculator corrections.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <PageShell>
      <main>
        <section className="page-hero blueprint-grid"><div className="shell"><span className="section-index">METHODOLOGY</span><h1>Show the math.<br /><em>Control the assumptions.</em></h1><p>Our calculators are designed to be inspected, adjusted and verified—not accepted as a black box.</p></div></section>
        <article className="shell prose-page">
          <h2>Calculation sequence</h2>
          <p>Each tool follows the same auditable sequence: normalize the entered units, calculate geometric area or volume, apply material-specific coverage or density, add the selected allowance, and finally round items that can only be purchased as whole packages. The formula and important limitations are shown beside every calculator.</p>

          <h2>Unit handling</h2>
          <p>Dimensions are converted to feet internally for US customary formulas, with output conversions to yards and meters where useful. The international inch is exactly 25.4 millimeters and the international foot is exactly 0.3048 meter; our conversion factors follow the <a href="https://www.nist.gov/pml/owm/metric-si/unit-conversion">NIST unit-conversion guidance</a>. Displayed values are rounded for readability, while intermediate calculations retain full numerical precision.</p>

          <h2>Geometry before material assumptions</h2>
          <p>Area and volume are calculated from the dimensions supplied by the user. Rectangular tools multiply length by width, with depth or height added for volume. Roof tools apply a pitch multiplier to footprint area. Irregular projects should be divided into simple, non-overlapping sections and added together so every measurement can be checked.</p>

          <h2>Waste and ordering allowance</h2>
          <p>Waste is applied after the geometric base quantity. Defaults are planning starting points, not universal recommendations. Layout, breakage, cuts, compaction, spillage and job conditions can change the appropriate allowance. Users can set the percentage to zero to inspect the unadjusted geometry.</p>

          <h2>Density and product coverage</h2>
          <p>Weight estimates use editable typical bulk densities. Moisture, gradation, compaction and product formulation can materially change them. Paint, flooring, tile and packaged-material coverage must be replaced with values from the actual product label or supplier data before purchase.</p>

          <h2>Whole-package rounding</h2>
          <p>Bags, boxes, bundles, sheets, bricks and blocks are rounded up because a fractional package usually cannot be ordered. Bulk delivery minimums, truck capacity and supplier-specific rounding are not assumed. Worked examples on calculator pages show exactly where rounding enters the estimate.</p>

          <h2>Cost boundaries</h2>
          <p>Cost is a multiplication of the calculated order quantity and the price entered by the user. It excludes tax, delivery, equipment, labor, disposal, permits and regional price changes unless a calculator explicitly states otherwise.</p>

          <h2>Review and correction process</h2>
          <p>BuildCalc is published and maintained by EasyTool.me. We review formulas for unit consistency, boundary cases, package rounding and reproducible sample inputs. A calculator is materially reviewed when its formula, default, explanation or supporting guidance changes; we do not change dates merely to make a page appear fresh.</p>
          <p>If a result appears incorrect, use the <Link href="/contact">contact page</Link> and include the calculator URL, every input, actual output, expected output and a reliable supporting source. Read more about <Link href="/about">who maintains BuildCalc</Link>.</p>

          <p className="editorial-note">Last materially reviewed August 16, 2026. BuildCalc provides preliminary quantity estimates, not structural design, code approval, a supplier quote or professional advice.</p>
        </article>
      </main>
    </PageShell>
  );
}
