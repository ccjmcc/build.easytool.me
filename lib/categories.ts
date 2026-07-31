import type { CalculatorDefinition } from "./calculators";

export type CategoryGuide = {
  slug: string;
  name: CalculatorDefinition["category"];
  summary: string;
  introduction: string;
  planningSteps: string[];
  commonMistakes: string[];
  faqs: { question: string; answer: string }[];
};

export const categoryGuides: CategoryGuide[] = [
  {
    slug: "concrete-and-masonry",
    name: "Concrete & masonry",
    summary: "Concrete, brick and block calculators for slabs, footings, walls and small pours.",
    introduction: "Concrete and masonry orders begin with geometry, but the purchasing unit changes by material. Ready-mix is normally ordered by cubic yard, bagged mix by whole bag, and brick or block by piece. These calculators keep the measurement, waste and packaging assumptions visible so you can compare the estimate with the supplier's product data before ordering.",
    planningSteps: ["Separate the project into simple slabs, strips, walls or piers.", "Measure finished dimensions and use the specified thickness or joint size.", "Calculate each section, then add quantities that use the same material.", "Confirm bag yield, unit coverage and delivery minimums with the supplier."],
    commonMistakes: ["Using excavation size instead of finished concrete dimensions.", "Forgetting thickened slab edges, steps, piers or grade beams.", "Treating nominal brick and block sizes as actual unit dimensions.", "Using a quantity calculator as a substitute for structural design."],
    faqs: [
      { question: "How much extra concrete should I order?", answer: "A modest allowance is common for uneven subgrade, spillage and measurement error, but the right percentage depends on the pour and supplier minimums. Adjust the waste field instead of relying on a fixed rule." },
      { question: "Should I use bags or ready-mix concrete?", answer: "Bags are convenient for small repairs and isolated posts. Larger pours usually become more practical as ready-mix, subject to local delivery minimums and site access." },
      { question: "Do these tools design a footing or wall?", answer: "No. They estimate material quantity only. Dimensions, reinforcement, strength and code compliance must come from the project requirements and qualified professionals." },
    ],
  },
  {
    slug: "ground-and-landscape",
    name: "Ground & landscape",
    summary: "Estimate gravel, sand, mulch, topsoil and asphalt by volume, weight and cost.",
    introduction: "Bulk landscape and paving materials are sold by volume or weight, while moisture, compaction and material grade can change the delivered quantity. Start with the compacted or finished depth your project requires, then compare the calculator's cubic-yard and ton estimates with the local yard's ordering unit.",
    planningSteps: ["Divide curved or irregular areas into smaller measurable shapes.", "Use finished coverage dimensions and the intended compacted depth.", "Check whether the supplier sells by cubic yard, ton or bag.", "Confirm density, compaction allowance and truck capacity locally."],
    commonMistakes: ["Confusing loose delivery depth with compacted finished depth.", "Using one density for every gravel, soil or sand product.", "Ignoring moisture when comparing weight estimates.", "Forgetting geotextile, edging, base layers or delivery fees."],
    faqs: [
      { question: "Why do cubic yards and tons not convert exactly?", answer: "Cubic yards measure volume and tons measure weight. The conversion depends on density, which varies with aggregate size, soil composition, moisture and compaction." },
      { question: "How do I measure an irregular garden bed?", answer: "Split it into rectangles or other simple sections, calculate each section separately and add the quantities. A small editable allowance can cover measurement uncertainty." },
      { question: "Does the estimate include compaction?", answer: "The calculator reports geometric volume and an editable waste allowance. Ask the material supplier or project specification for the appropriate compaction factor." },
    ],
  },
  {
    slug: "interior-finishes",
    name: "Interior finishes",
    summary: "Plan paint, flooring, tile and drywall quantities with coverage, packaging and waste controls.",
    introduction: "Finish materials are often purchased in whole cans, boxes or sheets. Product coverage and layout have a larger effect than raw room area alone, so each calculator exposes the values that matter: coats, openings, box coverage, tile size, sheet size and waste. Use the result as an order-planning check against the exact product label.",
    planningSteps: ["Measure each room, wall or surface separately.", "Subtract openings only when the product guidance supports it.", "Enter the coverage printed on the selected can, box or sheet.", "Round packaging up and keep matching-lot material for repairs."],
    commonMistakes: ["Assuming every paint covers the same area in one coat.", "Using room floor area to estimate wall finishes.", "Ignoring pattern matching, diagonal layouts or damaged pieces.", "Forgetting trim, underlayment, primer, fasteners or joint materials."],
    faqs: [
      { question: "How much flooring waste should I use?", answer: "Straightforward layouts often need less waste than diagonal, herringbone or rooms with many cuts. Set the percentage for the actual layout and follow the manufacturer's ordering guidance." },
      { question: "Should doors and windows be subtracted from paint area?", answer: "Large openings can be subtracted, but small deductions may be offset by touch-ups and surface variation. The paint calculator lets you enter the total opening area explicitly." },
      { question: "Why are boxes and sheets rounded up?", answer: "Retail packaging is normally sold only as whole units. Rounding up also prevents a fractional result from understating the amount you can actually purchase." },
    ],
  },
  {
    slug: "roof-and-exterior",
    name: "Roof & exterior",
    summary: "Roofing, shingle and fence calculators for preliminary exterior material planning.",
    introduction: "Exterior projects combine geometry with exposure, pitch, layout and local installation requirements. These tools estimate roof area, squares, bundles or fence materials while keeping waste and spacing assumptions editable. Safe measurement and product-specific instructions remain essential before purchase or installation.",
    planningSteps: ["Use plans or safe ground-based measurements whenever possible.", "Record roof pitch, fence run length and opening locations accurately.", "Adjust waste for valleys, hips, corners, gates and layout complexity.", "Confirm product exposure, bundle coverage and local code requirements."],
    commonMistakes: ["Using building footprint as sloped roof area without a pitch factor.", "Ignoring starter, ridge, flashing, underlayment or ventilation materials.", "Counting gate openings as ordinary fence panels.", "Measuring a roof in unsafe conditions."],
    faqs: [
      { question: "What is a roofing square?", answer: "One roofing square represents 100 square feet of roof surface. The number of bundles per square depends on the specific shingle product." },
      { question: "Does the roofing calculator include pitch?", answer: "Yes. It applies a pitch multiplier to a simple rectangular building footprint. Complex roofs should be divided into sections or measured from plans." },
      { question: "Are posts and gates included in a fence estimate?", answer: "The fence calculator estimates posts, sections and cost from editable spacing assumptions. Gate hardware, bracing and site-specific terminal posts should be verified separately." },
    ],
  },
  {
    slug: "measurement",
    name: "Measurement",
    summary: "Convert project dimensions into square footage, cubic feet, cubic yards and metric units.",
    introduction: "Reliable material estimates start with consistent measurements. These general-purpose tools convert rectangular dimensions into area or volume and show both US customary and metric results. They are useful as a first step before moving to a material-specific calculator with density, coverage or packaging rules.",
    planningSteps: ["Sketch the project and label every dimension with its unit.", "Split L-shaped and irregular spaces into simple rectangles.", "Calculate each section in consistent units before adding totals.", "Move the measured area or volume into the relevant material calculator."],
    commonMistakes: ["Mixing feet, inches and meters without conversion.", "Using linear feet where square feet or cubic feet are required.", "Rounding every intermediate measurement too early.", "Assuming geometric volume includes compaction or packaging waste."],
    faqs: [
      { question: "What is the difference between square feet and cubic feet?", answer: "Square feet measure two-dimensional area. Cubic feet measure three-dimensional volume and require length, width and depth or height." },
      { question: "How many cubic feet are in a cubic yard?", answer: "There are 27 cubic feet in one cubic yard because a yard is three feet in each of three dimensions: 3 × 3 × 3." },
      { question: "How should I handle an L-shaped room?", answer: "Divide it into two non-overlapping rectangles, calculate the area of each and add the results. Keep the original measurements for checking." },
    ],
  },
];

export function getCategoryGuide(slug: string) {
  return categoryGuides.find((guide) => guide.slug === slug);
}

export function getCategoryGuideByName(name: CalculatorDefinition["category"]) {
  return categoryGuides.find((guide) => guide.name === name);
}
