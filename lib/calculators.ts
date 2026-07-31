export type CalculatorKind =
  | "volume"
  | "concrete-bags"
  | "footing"
  | "square-area"
  | "paint"
  | "flooring"
  | "tile"
  | "drywall"
  | "roofing"
  | "brick"
  | "block"
  | "fence";

export type CalculatorDefinition = {
  slug: string;
  name: string;
  eyebrow: string;
  category: "Concrete & masonry" | "Ground & landscape" | "Interior finishes" | "Roof & exterior" | "Measurement";
  kind: CalculatorKind;
  summary: string;
  description: string;
  formula: string;
  tips: string[];
  density?: number;
  materialName?: string;
  priceBasis?: "yard" | "ton";
  defaultDepth?: number;
  waste?: number;
};

export const calculators: CalculatorDefinition[] = [
  {
    slug: "concrete-calculator",
    name: "Concrete Calculator",
    eyebrow: "Yards, bags & cost",
    category: "Concrete & masonry",
    kind: "volume",
    summary: "Estimate cubic yards, ready-mix volume, weight and cost for a rectangular concrete pour.",
    description: "Plan a slab, patio, driveway or pad from finished dimensions. The result includes a user-controlled waste allowance and whole 60 lb bag estimate.",
    formula: "Volume = length × width × depth. Cubic yards = cubic feet ÷ 27.",
    tips: ["Measure the finished dimensions, not the excavation alone.", "Use the supplier's stated bag yield for final ordering.", "Large pours are usually ordered as ready-mix rather than individual bags."],
    density: 145,
    materialName: "concrete",
    priceBasis: "yard",
    defaultDepth: 4,
    waste: 10,
  },
  {
    slug: "concrete-bag-calculator",
    name: "Concrete Bag Calculator",
    eyebrow: "40, 60 & 80 lb bags",
    category: "Concrete & masonry",
    kind: "concrete-bags",
    summary: "Calculate whole bags of concrete mix for a slab or rectangular pour.",
    description: "Compare common bag sizes using nominal dry-mix yields, then add a waste allowance before buying.",
    formula: "Bags = project cubic feet ÷ nominal yield per bag, rounded up.",
    tips: ["Bag yields vary by product and water content.", "Round up to a whole bag.", "Confirm the yield printed on the exact mix you plan to purchase."],
    defaultDepth: 4,
    waste: 10,
  },
  {
    slug: "concrete-slab-calculator",
    name: "Concrete Slab Calculator",
    eyebrow: "Slabs, patios & pads",
    category: "Concrete & masonry",
    kind: "volume",
    summary: "Estimate concrete volume, ready-mix yards and cost for a rectangular slab.",
    description: "A slab-focused estimator for garages, patios, walkways and equipment pads with adjustable thickness and waste.",
    formula: "Slab volume = length × width × thickness.",
    tips: ["Thickness must match the project design.", "Sub-base material is not included.", "Separate thickened edges or grade beams into additional calculations."],
    density: 145,
    materialName: "concrete",
    priceBasis: "yard",
    defaultDepth: 4,
    waste: 10,
  },
  {
    slug: "concrete-footing-calculator",
    name: "Concrete Footing Calculator",
    eyebrow: "Continuous footings",
    category: "Concrete & masonry",
    kind: "footing",
    summary: "Estimate concrete yards for continuous rectangular strip footings.",
    description: "Enter total footing length, width, depth and the number of matching runs to estimate order volume.",
    formula: "Volume = total run length × footing width × footing depth × quantity.",
    tips: ["Use dimensions specified by the project designer or local code.", "Calculate pads and piers separately.", "This estimates quantity only; it does not design a foundation."],
    waste: 10,
  },
  {
    slug: "gravel-calculator",
    name: "Gravel Calculator",
    eyebrow: "Tons, yards & cost",
    category: "Ground & landscape",
    kind: "volume",
    summary: "Estimate gravel volume, weight and delivered material cost for a rectangular area.",
    description: "Plan gravel for driveways, paths, drainage zones and base layers using an editable depth and waste factor.",
    formula: "Tons = volume in cubic feet × assumed density ÷ 2,000.",
    tips: ["Compaction changes the amount delivered.", "Different aggregate sizes have different densities.", "Ask the supplier whether pricing is by ton or cubic yard."],
    density: 105,
    materialName: "gravel",
    priceBasis: "ton",
    defaultDepth: 3,
    waste: 8,
  },
  {
    slug: "asphalt-calculator",
    name: "Asphalt Calculator",
    eyebrow: "Hot-mix tonnage",
    category: "Ground & landscape",
    kind: "volume",
    summary: "Estimate hot-mix asphalt tonnage and material cost from area and compacted depth.",
    description: "Calculate a planning quantity for driveways and rectangular paved areas using a typical compacted asphalt density.",
    formula: "Tons = compacted volume × assumed density ÷ 2,000.",
    tips: ["Use compacted lift thickness, not loose thickness.", "Mix density varies by specification.", "Confirm minimum delivery quantities with the asphalt plant."],
    density: 145,
    materialName: "asphalt",
    priceBasis: "ton",
    defaultDepth: 2,
    waste: 8,
  },
  {
    slug: "sand-calculator",
    name: "Sand Calculator",
    eyebrow: "Tons, yards & cost",
    category: "Ground & landscape",
    kind: "volume",
    summary: "Estimate sand volume, weight and cost for bedding, fill or landscaping.",
    description: "Turn rectangular dimensions into cubic yards and approximate tons using a typical dry bulk density.",
    formula: "Volume = area × depth; tons = cubic feet × density ÷ 2,000.",
    tips: ["Wet sand can weigh substantially more.", "Washed, masonry and fill sands have different densities.", "Order-unit rounding is supplier specific."],
    density: 100,
    materialName: "sand",
    priceBasis: "ton",
    defaultDepth: 2,
    waste: 8,
  },
  {
    slug: "mulch-calculator",
    name: "Mulch Calculator",
    eyebrow: "Bags, yards & cost",
    category: "Ground & landscape",
    kind: "volume",
    summary: "Estimate cubic yards and 2 cu ft bags of mulch for a landscape bed.",
    description: "Calculate bulk or bagged mulch requirements using bed length, width, depth and a practical waste allowance.",
    formula: "Cubic yards = length × width × depth in feet ÷ 27.",
    tips: ["Two to four inches is common, but plant needs vary.", "Do not pile mulch against trunks or building cladding.", "Irregular beds can be split into smaller rectangles."],
    density: 25,
    materialName: "mulch",
    priceBasis: "yard",
    defaultDepth: 3,
    waste: 5,
  },
  {
    slug: "topsoil-calculator",
    name: "Topsoil Calculator",
    eyebrow: "Yards, tons & cost",
    category: "Ground & landscape",
    kind: "volume",
    summary: "Estimate topsoil volume and approximate weight for lawns and garden beds.",
    description: "Plan bulk topsoil using finished coverage dimensions, depth and a user-controlled waste factor.",
    formula: "Cubic yards = coverage area × soil depth ÷ 27.",
    tips: ["Loose soil settles after placement.", "Moisture changes delivered weight.", "Check supplier blend, screening and minimum order size."],
    density: 75,
    materialName: "topsoil",
    priceBasis: "yard",
    defaultDepth: 4,
    waste: 10,
  },
  {
    slug: "cubic-yard-calculator",
    name: "Cubic Yard Calculator",
    eyebrow: "Volume conversion",
    category: "Measurement",
    kind: "volume",
    summary: "Convert rectangular dimensions into cubic feet, cubic yards and cubic meters.",
    description: "A general volume calculator for soil, debris, containers and bulk material estimates.",
    formula: "Cubic yards = length × width × depth in feet ÷ 27.",
    tips: ["Keep all inputs in consistent units.", "This is geometric volume; it does not include compaction.", "Split irregular shapes and add their volumes."],
    density: 0,
    materialName: "material",
    priceBasis: "yard",
    defaultDepth: 12,
    waste: 0,
  },
  {
    slug: "square-footage-calculator",
    name: "Square Footage Calculator",
    eyebrow: "Area & room size",
    category: "Measurement",
    kind: "square-area",
    summary: "Calculate square feet, square yards and square meters from rectangular dimensions.",
    description: "Measure rooms, walls, yards and material coverage areas with imperial or metric dimensions.",
    formula: "Area = length × width.",
    tips: ["Measure each rectangle separately for irregular spaces.", "Subtract openings only when the material supplier recommends it.", "Round measurements up for ordering, not down."],
  },
  {
    slug: "paint-calculator",
    name: "Paint Calculator",
    eyebrow: "Gallons, coats & cost",
    category: "Interior finishes",
    kind: "paint",
    summary: "Estimate wall paint gallons from room size, openings, coats and product coverage.",
    description: "Calculate paintable wall area and whole gallons for a rectangular room without pretending every paint covers equally.",
    formula: "Paintable area = wall perimeter × height − openings. Gallons = area × coats ÷ coverage.",
    tips: ["Coverage varies by paint, color and surface texture.", "Primer is calculated separately.", "Keep a small amount for future touch-ups."],
    waste: 8,
  },
  {
    slug: "flooring-calculator",
    name: "Flooring Calculator",
    eyebrow: "Area, boxes & cost",
    category: "Interior finishes",
    kind: "flooring",
    summary: "Estimate flooring area, waste, boxes and material cost for a rectangular room.",
    description: "Plan laminate, vinyl plank, hardwood or carpet with adjustable box coverage and waste.",
    formula: "Order area = room area × (1 + waste percentage). Boxes = order area ÷ box coverage.",
    tips: ["Patterned and diagonal layouts need more waste.", "Use the coverage printed on the box.", "Transitions, underlayment and trim are separate."],
    waste: 10,
  },
  {
    slug: "tile-calculator",
    name: "Tile Calculator",
    eyebrow: "Tiles, boxes & cost",
    category: "Interior finishes",
    kind: "tile",
    summary: "Estimate individual tiles, boxes and order area with grout-joint and waste controls.",
    description: "Plan floor or wall tile using project dimensions, tile size, pieces per box and layout waste.",
    formula: "Tile count = order area ÷ nominal tile module area, rounded up.",
    tips: ["Use actual tile dimensions when available.", "Complex patterns require more waste.", "Buy matching dye lots at the same time."],
    waste: 12,
  },
  {
    slug: "drywall-calculator",
    name: "Drywall Calculator",
    eyebrow: "Sheets & joint compound",
    category: "Interior finishes",
    kind: "drywall",
    summary: "Estimate drywall sheets for four walls and an optional ceiling.",
    description: "Calculate gross board area, subtract openings and compare common sheet sizes with a waste allowance.",
    formula: "Sheets = net surface area × waste factor ÷ sheet area, rounded up.",
    tips: ["Sheet orientation affects seams and waste.", "Fire, moisture and impact ratings are not selected here.", "Confirm board thickness and type for the assembly."],
    waste: 10,
  },
  {
    slug: "roofing-calculator",
    name: "Roofing Calculator",
    eyebrow: "Roof area & squares",
    category: "Roof & exterior",
    kind: "roofing",
    summary: "Estimate sloped roof area, roofing squares and bundles for a simple gable roof.",
    description: "Apply roof pitch and waste to a rectangular building footprint for preliminary material planning.",
    formula: "Roof area = footprint area × pitch multiplier. Squares = area ÷ 100.",
    tips: ["Measure roof geometry safely from plans whenever possible.", "Valleys, dormers and hips increase waste.", "This does not evaluate structure or installation requirements."],
    waste: 12,
  },
  {
    slug: "shingle-calculator",
    name: "Shingle Calculator",
    eyebrow: "Squares & bundles",
    category: "Roof & exterior",
    kind: "roofing",
    summary: "Estimate roofing squares and shingle bundles for a simple pitched roof.",
    description: "Convert building footprint and roof pitch into order area, then apply bundles per square and waste.",
    formula: "Bundles = roofing squares × bundles per square, rounded up.",
    tips: ["Architectural shingles may use different bundle coverage.", "Starter strip, ridge cap and underlayment are separate.", "Confirm package coverage with the manufacturer."],
    waste: 12,
  },
  {
    slug: "brick-calculator",
    name: "Brick Calculator",
    eyebrow: "Bricks, mortar & waste",
    category: "Concrete & masonry",
    kind: "brick",
    summary: "Estimate bricks for a rectangular wall using brick face size and mortar joint.",
    description: "Calculate net wall area, nominal brick module area and whole-unit quantity with openings and waste.",
    formula: "Bricks = net wall area ÷ (brick face + mortar joint module area).",
    tips: ["Brick dimensions and joint thickness vary.", "Corners, patterns and cuts increase waste.", "Structural and veneer requirements are outside this estimate."],
    waste: 8,
  },
  {
    slug: "concrete-block-calculator",
    name: "Concrete Block Calculator",
    eyebrow: "CMU blocks & waste",
    category: "Concrete & masonry",
    kind: "block",
    summary: "Estimate concrete masonry units for a rectangular wall with openings.",
    description: "Use nominal block face dimensions, wall area and waste to create a planning unit count.",
    formula: "Blocks = net wall area ÷ nominal block face area, rounded up.",
    tips: ["A nominal 8 × 8 × 16 block includes the mortar joint.", "Bond beams and specialty units are separate.", "This tool estimates quantity, not structural design."],
    waste: 7,
  },
  {
    slug: "fence-calculator",
    name: "Fence Calculator",
    eyebrow: "Panels, posts & cost",
    category: "Roof & exterior",
    kind: "fence",
    summary: "Estimate fence panels, posts, sections and material cost from total run length.",
    description: "Plan a straight fence run with adjustable panel width, gate allowance and per-section pricing.",
    formula: "Sections = fence length ÷ section width, rounded up. Posts = sections + 1.",
    tips: ["Corners and disconnected runs need additional posts.", "Gate hardware and bracing are separate.", "Check property lines, utilities and permit requirements before work."],
    waste: 5,
  },
];

export const categories = [...new Set(calculators.map((calculator) => calculator.category))];

export function getCalculator(slug: string) {
  return calculators.find((calculator) => calculator.slug === slug);
}

export function relatedCalculators(calculator: CalculatorDefinition, limit = 3) {
  const sameCategory = calculators.filter((item) => item.category === calculator.category && item.slug !== calculator.slug);
  const others = calculators.filter((item) => item.category !== calculator.category);
  return [...sameCategory, ...others].slice(0, limit);
}
