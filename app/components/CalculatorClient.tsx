"use client";

import { useMemo, useState } from "react";
import type { CalculatorDefinition } from "../../lib/calculators";

type Result = { label: string; value: string; primary?: boolean };

const round = (value: number, digits = 2) => new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(Number.isFinite(value) ? value : 0);
const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(Number.isFinite(value) ? value : 0);
const positive = (value: string | number) => Math.max(0, Number(value) || 0);
const toFeet = (value: number, unit: string) => unit === "m" ? value * 3.28084 : unit === "cm" ? value / 30.48 : unit === "in" ? value / 12 : value;
const startingPrice = (calculator: CalculatorDefinition) => {
  const byKind: Partial<Record<CalculatorDefinition["kind"], number>> = { "concrete-bags": 6.5, paint: 45, flooring: 4, tile: 5, drywall: 16, roofing: 2.25, brick: 0.75, block: 2.5, fence: 55 };
  return byKind[calculator.kind] ?? (calculator.priceBasis === "ton" ? 55 : 145);
};

function NumberField({ label, value, onChange, suffix, step = "any", min = 0 }: { label: string; value: number; onChange: (value: number) => void; suffix?: string; step?: string; min?: number }) {
  return <label className="input-field"><span>{label}</span><div className="input-wrap"><input type="number" min={min} step={step} value={value} onChange={(event) => onChange(positive(event.target.value))} />{suffix && <em>{suffix}</em>}</div></label>;
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[] }) {
  return <label className="input-field"><span>{label}</span><div className="input-wrap"><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div></label>;
}

export function CalculatorClient({ calculator }: { calculator: CalculatorDefinition }) {
  const [length, setLength] = useState(calculator.kind === "footing" ? 40 : 12);
  const [width, setWidth] = useState(calculator.kind === "footing" ? 16 : 10);
  const [depth, setDepth] = useState(calculator.defaultDepth ?? 4);
  const [height, setHeight] = useState(8);
  const [quantity, setQuantity] = useState(calculator.kind === "concrete-bags" ? 60 : 1);
  const [waste, setWaste] = useState(calculator.waste ?? 10);
  const [unit, setUnit] = useState("ft");
  const [depthUnit, setDepthUnit] = useState("in");
  const [price, setPrice] = useState(() => startingPrice(calculator));
  const [coverage, setCoverage] = useState(350);
  const [coats, setCoats] = useState(2);
  const [openings, setOpenings] = useState(42);
  const [boxCoverage, setBoxCoverage] = useState(20);
  const [tileWidth, setTileWidth] = useState(12);
  const [tileHeight, setTileHeight] = useState(12);
  const [piecesPerBox, setPiecesPerBox] = useState(12);
  const [sheet, setSheet] = useState("4x8");
  const [ceiling, setCeiling] = useState(true);
  const [pitch, setPitch] = useState(6);
  const [bundlesPerSquare, setBundlesPerSquare] = useState(3);
  const [brickWidth, setBrickWidth] = useState(calculator.kind === "block" ? 15.625 : 7.625);
  const [brickHeight, setBrickHeight] = useState(calculator.kind === "block" ? 7.625 : 2.25);
  const [joint, setJoint] = useState(0.375);
  const [gateWidth, setGateWidth] = useState(0);

  const results = useMemo<Result[]>(() => {
    const multiplier = 1 + waste / 100;
    const lengthFt = toFeet(length, unit);
    const widthFt = toFeet(width, unit);
    const depthFt = toFeet(depth, depthUnit);
    const area = lengthFt * widthFt;

    if (calculator.kind === "square-area") {
      return [
        { label: "Square feet", value: `${round(area)} ft²`, primary: true },
        { label: "Square yards", value: `${round(area / 9)} yd²` },
        { label: "Square meters", value: `${round(area * 0.092903)} m²` },
        { label: "Perimeter", value: `${round(2 * (lengthFt + widthFt))} ft` },
      ];
    }

    if (calculator.kind === "paint") {
      const wallArea = Math.max(0, 2 * (lengthFt + widthFt) * height - openings);
      const orderArea = wallArea * coats * multiplier;
      const gallons = Math.ceil(orderArea / Math.max(1, coverage));
      return [
        { label: "Paint needed", value: `${gallons} gal`, primary: true },
        { label: "Paintable wall area", value: `${round(wallArea)} ft²` },
        { label: "Coated area + waste", value: `${round(orderArea)} ft²` },
        { label: "Estimated paint cost", value: money(gallons * price) },
      ];
    }

    if (calculator.kind === "flooring") {
      const orderArea = area * multiplier;
      const boxes = Math.ceil(orderArea / Math.max(0.1, boxCoverage));
      return [
        { label: "Flooring to order", value: `${round(orderArea)} ft²`, primary: true },
        { label: "Whole boxes", value: `${boxes}` },
        { label: "Room area", value: `${round(area)} ft²` },
        { label: "Estimated material cost", value: money(orderArea * price) },
      ];
    }

    if (calculator.kind === "tile") {
      const orderArea = area * multiplier;
      const moduleWidth = (brickWidth + joint) / 12;
      const moduleHeight = (brickHeight + joint) / 12;
      const tileArea = calculator.kind === "tile" ? (tileWidth / 12) * (tileHeight / 12) : moduleWidth * moduleHeight;
      const tiles = Math.ceil(orderArea / Math.max(0.001, tileArea));
      const boxes = Math.ceil(tiles / Math.max(1, piecesPerBox));
      return [
        { label: "Tiles needed", value: `${tiles}`, primary: true },
        { label: "Whole boxes", value: `${boxes}` },
        { label: "Order area", value: `${round(orderArea)} ft²` },
        { label: "Estimated material cost", value: money(orderArea * price) },
      ];
    }

    if (calculator.kind === "drywall") {
      const wallArea = 2 * (lengthFt + widthFt) * height;
      const ceilingArea = ceiling ? area : 0;
      const netArea = Math.max(0, wallArea + ceilingArea - openings);
      const [sheetWidth, sheetHeight] = sheet.split("x").map(Number);
      const sheetArea = sheetWidth * sheetHeight;
      const sheets = Math.ceil(netArea * multiplier / sheetArea);
      return [
        { label: "Drywall sheets", value: `${sheets}`, primary: true },
        { label: "Board area + waste", value: `${round(netArea * multiplier)} ft²` },
        { label: "Net surface area", value: `${round(netArea)} ft²` },
        { label: "Estimated board cost", value: money(sheets * price) },
      ];
    }

    if (calculator.kind === "roofing") {
      const pitchMultiplier = Math.sqrt(12 ** 2 + pitch ** 2) / 12;
      const roofArea = area * pitchMultiplier;
      const orderArea = roofArea * multiplier;
      const squares = orderArea / 100;
      const bundles = Math.ceil(squares * bundlesPerSquare);
      return [
        { label: "Roofing squares", value: `${round(squares)} sq`, primary: true },
        { label: "Shingle bundles", value: `${bundles}` },
        { label: "Order area", value: `${round(orderArea)} ft²` },
        { label: "Estimated material cost", value: money(orderArea * price) },
      ];
    }

    if (calculator.kind === "brick" || calculator.kind === "block") {
      const wallArea = Math.max(0, lengthFt * height - openings);
      const moduleArea = ((brickWidth + joint) * (brickHeight + joint)) / 144;
      const units = Math.ceil((wallArea / Math.max(0.001, moduleArea)) * multiplier);
      return [
        { label: calculator.kind === "brick" ? "Bricks needed" : "Blocks needed", value: `${units}`, primary: true },
        { label: "Net wall area", value: `${round(wallArea)} ft²` },
        { label: "Units before waste", value: `${Math.ceil(wallArea / Math.max(0.001, moduleArea))}` },
        { label: "Estimated unit cost", value: money(units * price) },
      ];
    }

    if (calculator.kind === "fence") {
      const netLength = Math.max(0, lengthFt - gateWidth);
      const sections = Math.ceil(netLength / Math.max(0.5, width));
      const posts = sections + 1 + (gateWidth > 0 ? 1 : 0);
      return [
        { label: "Fence sections", value: `${sections}`, primary: true },
        { label: "Posts", value: `${posts}` },
        { label: "Net panel length", value: `${round(netLength)} ft` },
        { label: "Estimated section cost", value: money(sections * price) },
      ];
    }

    if (calculator.kind === "concrete-bags") {
      const cubicFeet = area * depthFt * multiplier;
      const yields: Record<number, number> = { 40: 0.30, 60: 0.45, 80: 0.60 };
      const bagSize = quantity;
      const bags = Math.ceil(cubicFeet / (yields[bagSize] ?? 0.45));
      return [
        { label: `${bagSize} lb bags`, value: `${bags}`, primary: true },
        { label: "Order volume", value: `${round(cubicFeet)} ft³` },
        { label: "Cubic yards", value: `${round(cubicFeet / 27)} yd³` },
        { label: "Estimated bag cost", value: money(bags * price) },
      ];
    }

    const cubicFeet = calculator.kind === "footing"
      ? lengthFt * toFeet(width, "in") * toFeet(depth, "in") * quantity * multiplier
      : area * depthFt * multiplier;
    const cubicYards = cubicFeet / 27;
    const cubicMeters = cubicFeet * 0.0283168;
    const tons = calculator.density ? cubicFeet * calculator.density / 2000 : 0;
    const costBase = calculator.priceBasis === "ton" ? tons : cubicYards;
    const primary = calculator.kind === "footing" || calculator.materialName === "concrete" ? `${round(cubicYards)} yd³` : calculator.priceBasis === "ton" ? `${round(tons)} tons` : `${round(cubicYards)} yd³`;
    const volumeResults: Result[] = [
      { label: "Estimated order", value: primary, primary: true },
      { label: "Cubic yards", value: `${round(cubicYards)} yd³` },
      { label: "Cubic feet", value: `${round(cubicFeet)} ft³` },
      { label: "Cubic meters", value: `${round(cubicMeters)} m³` },
    ];
    if (calculator.density) volumeResults.push({ label: "Approximate weight", value: `${round(tons)} tons` });
    if (calculator.slug === "concrete-calculator") volumeResults.push({ label: "60 lb bags", value: `${Math.ceil(cubicFeet / 0.45)}` });
    if (calculator.slug === "mulch-calculator") volumeResults.push({ label: "2 cu ft bags", value: `${Math.ceil(cubicFeet / 2)}` });
    volumeResults.push({ label: "Estimated material cost", value: money(costBase * price) });
    return volumeResults;
  }, [calculator, length, width, depth, height, quantity, waste, unit, depthUnit, price, coverage, coats, openings, boxCoverage, tileWidth, tileHeight, piecesPerBox, sheet, ceiling, pitch, bundlesPerSquare, brickWidth, brickHeight, joint, gateWidth]);

  const commonUnit = <SelectField label="Length unit" value={unit} onChange={setUnit} options={[{ value: "ft", label: "Feet" }, { value: "m", label: "Meters" }, { value: "in", label: "Inches" }, { value: "cm", label: "Centimeters" }]} />;
  let fields: React.ReactNode;

  if (calculator.kind === "paint") fields = <><NumberField label="Room length" value={length} onChange={setLength} /><NumberField label="Room width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Wall height" value={height} onChange={setHeight} suffix="ft" /><NumberField label="Doors & windows" value={openings} onChange={setOpenings} suffix="ft²" /><NumberField label="Number of coats" value={coats} onChange={setCoats} step="1" /><NumberField label="Coverage per gallon" value={coverage} onChange={setCoverage} suffix="ft²" /><NumberField label="Price per gallon" value={price} onChange={setPrice} suffix="$" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /></>;
  else if (calculator.kind === "flooring") fields = <><NumberField label="Room length" value={length} onChange={setLength} /><NumberField label="Room width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Box coverage" value={boxCoverage} onChange={setBoxCoverage} suffix="ft²" /><NumberField label="Price per square foot" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "tile") fields = <><NumberField label="Project length" value={length} onChange={setLength} /><NumberField label="Project width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Tile width" value={tileWidth} onChange={setTileWidth} suffix="in" /><NumberField label="Tile height" value={tileHeight} onChange={setTileHeight} suffix="in" /><NumberField label="Pieces per box" value={piecesPerBox} onChange={setPiecesPerBox} step="1" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Price per square foot" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "drywall") fields = <><NumberField label="Room length" value={length} onChange={setLength} /><NumberField label="Room width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Wall height" value={height} onChange={setHeight} suffix="ft" /><NumberField label="Openings" value={openings} onChange={setOpenings} suffix="ft²" /><SelectField label="Sheet size" value={sheet} onChange={setSheet} options={[{ value: "4x8", label: "4 × 8 ft" }, { value: "4x10", label: "4 × 10 ft" }, { value: "4x12", label: "4 × 12 ft" }]} /><label className="check-field"><input type="checkbox" checked={ceiling} onChange={(event) => setCeiling(event.target.checked)} /><span>Include ceiling</span></label><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Price per sheet" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "roofing") fields = <><NumberField label="Building length" value={length} onChange={setLength} /><NumberField label="Building width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Roof pitch" value={pitch} onChange={setPitch} suffix="in 12" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Bundles per square" value={bundlesPerSquare} onChange={setBundlesPerSquare} /><NumberField label="Price per square foot" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "brick" || calculator.kind === "block") fields = <><NumberField label="Wall length" value={length} onChange={setLength} /><NumberField label="Wall height" value={height} onChange={setHeight} suffix="ft" />{commonUnit}<NumberField label="Openings" value={openings} onChange={setOpenings} suffix="ft²" /><NumberField label="Unit face width" value={brickWidth} onChange={setBrickWidth} suffix="in" /><NumberField label="Unit face height" value={brickHeight} onChange={setBrickHeight} suffix="in" /><NumberField label="Mortar joint" value={joint} onChange={setJoint} suffix="in" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Price per unit" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "fence") fields = <><NumberField label="Total fence length" value={length} onChange={setLength} suffix="ft" /><NumberField label="Section or panel width" value={width} onChange={setWidth} suffix="ft" /><NumberField label="Total gate width" value={gateWidth} onChange={setGateWidth} suffix="ft" /><NumberField label="Price per section" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "concrete-bags") fields = <><NumberField label="Project length" value={length} onChange={setLength} /><NumberField label="Project width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Thickness" value={depth} onChange={setDepth} /><SelectField label="Thickness unit" value={depthUnit} onChange={setDepthUnit} options={[{ value: "in", label: "Inches" }, { value: "ft", label: "Feet" }, { value: "cm", label: "Centimeters" }]} /><SelectField label="Bag size" value={String(quantity)} onChange={(value) => setQuantity(Number(value))} options={[{ value: "40", label: "40 lb" }, { value: "60", label: "60 lb" }, { value: "80", label: "80 lb" }]} /><NumberField label="Price per bag" value={price} onChange={setPrice} suffix="$" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /></>;
  else if (calculator.kind === "footing") fields = <><NumberField label="Total run length" value={length} onChange={setLength} suffix="ft" /><NumberField label="Footing width" value={width} onChange={setWidth} suffix="in" /><NumberField label="Footing depth" value={depth} onChange={setDepth} suffix="in" /><NumberField label="Number of runs" value={quantity} onChange={setQuantity} step="1" /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label="Price per cubic yard" value={price} onChange={setPrice} suffix="$" /></>;
  else if (calculator.kind === "square-area") fields = <><NumberField label="Length" value={length} onChange={setLength} /><NumberField label="Width" value={width} onChange={setWidth} />{commonUnit}</>;
  else fields = <><NumberField label="Project length" value={length} onChange={setLength} /><NumberField label="Project width" value={width} onChange={setWidth} />{commonUnit}<NumberField label="Material depth" value={depth} onChange={setDepth} /><SelectField label="Depth unit" value={depthUnit} onChange={setDepthUnit} options={[{ value: "in", label: "Inches" }, { value: "ft", label: "Feet" }, { value: "cm", label: "Centimeters" }]} /><NumberField label="Waste allowance" value={waste} onChange={setWaste} suffix="%" /><NumberField label={`Price per ${calculator.priceBasis === "ton" ? "ton" : "cubic yard"}`} value={price} onChange={setPrice} suffix="$" /></>;

  return (
    <div className="calculator-workbench">
      <section className="input-panel" aria-labelledby="project-inputs">
        <div className="panel-heading"><div><span className="step-label">01</span><h2 id="project-inputs">Enter project measurements</h2></div><span className="live-badge">Live estimate</span></div>
        <div className="field-grid">{fields}</div>
      </section>
      <section className="result-panel" aria-live="polite" aria-labelledby="estimate-results">
        <div className="panel-heading"><div><span className="step-label">02</span><h2 id="estimate-results">Planning estimate</h2></div></div>
        <div className="result-grid">{results.map((result) => <div className={`result-item ${result.primary ? "primary-result" : ""}`} key={result.label}><span>{result.label}</span><strong>{result.value}</strong></div>)}</div>
        <div className="estimate-note"><strong>Planning note</strong><p>Results use your measurements and editable assumptions. Verify product coverage, density, waste and order rounding with the supplier before purchasing.</p></div>
      </section>
    </div>
  );
}
