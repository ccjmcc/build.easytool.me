import Link from "next/link";
import type { CalculatorDefinition } from "../../lib/calculators";

export function CalculatorCard({ calculator, index }: { calculator: CalculatorDefinition; index?: number }) {
  return (
    <Link href={`/calculators/${calculator.slug}`} className="calculator-card">
      <div className="card-topline">
        <span>{typeof index === "number" ? String(index + 1).padStart(2, "0") : calculator.category}</span>
        <span aria-hidden="true">↗</span>
      </div>
      <h3>{calculator.name}</h3>
      <p>{calculator.summary}</p>
      <span className="card-eyebrow">{calculator.eyebrow}</span>
    </Link>
  );
}
