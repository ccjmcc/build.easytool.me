export type CalculatorGuide = {
  metaDescription: string;
  overview: string;
  example: { title: string; body: string };
  bestFor: string[];
  faqs: { question: string; answer: string }[];
};

export const calculatorGuides: Record<string, CalculatorGuide> = {
  "concrete-calculator": {
    metaDescription: "Calculate concrete cubic yards, cubic feet, approximate weight, 60 lb bags and material cost for slabs, patios, driveways and pads.",
    overview: "Use this calculator when the pour can be represented as one or more rectangular sections. Measure the finished length and width, enter the specified concrete thickness, and calculate separate sections for steps, thickened edges or grade beams. The waste control is applied after the geometric volume so you can see the base quantity before adding an allowance.",
    example: { title: "Example: a 12 × 20 ft patio", body: "A 12 ft by 20 ft slab at 4 in thick contains 80 cubic feet, or about 2.96 cubic yards, before waste. With a 10% allowance, the planning quantity is about 3.26 cubic yards. A ready-mix supplier may round that amount or apply a minimum order." },
    bestFor: ["Rectangular slabs, patios and equipment pads", "Preliminary ready-mix quantity and cost comparisons", "Checking how thickness or waste changes an order"],
    faqs: [
      { question: "How many cubic feet are in one cubic yard of concrete?", answer: "One cubic yard contains 27 cubic feet. Divide cubic feet by 27 to convert the geometric volume to cubic yards." },
      { question: "Does the concrete estimate include a sub-base or reinforcement?", answer: "No. It estimates concrete volume only. Gravel base, reinforcement, forms, labor, delivery charges and structural requirements must be planned separately." },
    ],
  },
  "concrete-bag-calculator": {
    metaDescription: "Estimate 40, 60 or 80 lb concrete mix bags for a slab or small pour using project dimensions, bag yield, waste and price.",
    overview: "Bagged concrete is normally practical for small pours where ready-mix delivery is not economical. Enter the finished dimensions and choose the exact bag size you intend to buy. The calculator uses nominal yields for comparison, but the yield printed on the selected product remains the value to trust for the final purchase.",
    example: { title: "Example: a 4 × 4 ft pad", body: "A 4 ft by 4 ft pad at 4 in thick contains about 5.33 cubic feet before waste. With a 10% allowance, the order volume is about 5.87 cubic feet. At a nominal 0.45 cubic feet per 60 lb bag, that rounds up to 14 whole bags." },
    bestFor: ["Fence-post bases, repairs and small equipment pads", "Comparing common concrete bag sizes", "Estimating whole bags and a preliminary material cost"],
    faqs: [
      { question: "Why does the calculator round concrete bags up?", answer: "Concrete mix is sold in whole bags, and a fractional bag cannot be purchased. Rounding up avoids understating the order quantity." },
      { question: "Can two brands of the same bag weight have different yields?", answer: "Yes. Mix design, aggregate and water requirements can change yield. Check the package data for the exact product before ordering." },
    ],
  },
  "concrete-slab-calculator": {
    metaDescription: "Estimate concrete cubic yards and cost for a rectangular slab, garage floor, walkway, patio or pad with editable thickness and waste.",
    overview: "This slab-focused estimator makes thickness the key input because even a small thickness change affects the entire footprint. Use the finished concrete dimensions rather than the excavation size, and calculate thickened edges, turned-down sections or separate pads as additional volumes before combining them.",
    example: { title: "Example: a 24 × 24 ft garage slab", body: "A 24 ft by 24 ft slab at 4 in thick contains 192 cubic feet, or about 7.11 cubic yards. Adding a 10% allowance produces a planning quantity of about 7.82 cubic yards before supplier rounding or delivery minimums." },
    bestFor: ["Garage and shed slabs", "Patios, walkways and rectangular pads", "Comparing slab thickness and ready-mix cost"],
    faqs: [
      { question: "Should a thickened slab edge be included?", answer: "Yes, but calculate only the extra volume beyond the main slab thickness so the shared portion is not counted twice." },
      { question: "Does this calculator determine the correct slab thickness?", answer: "No. Thickness, strength, reinforcement and base preparation must come from the project design, applicable code and site conditions." },
    ],
  },
  "concrete-footing-calculator": {
    metaDescription: "Calculate concrete cubic yards for continuous rectangular strip footings using total run length, width, depth, quantity and waste.",
    overview: "Use the footing calculator for continuous rectangular runs that share the same width and depth. Add the lengths of matching runs, enter dimensions from the project requirements, and calculate isolated pads, piers or stepped sections separately. The result is a quantity estimate, not a foundation design.",
    example: { title: "Example: two 40 ft footing runs", body: "Two 40 ft runs that are 16 in wide and 8 in deep contain about 71.1 cubic feet, or 2.63 cubic yards, before waste. A 10% allowance raises the planning quantity to roughly 2.90 cubic yards." },
    bestFor: ["Continuous strip footings", "Matching foundation-wall footing runs", "Comparing volume before and after waste"],
    faqs: [
      { question: "Can this tool size a footing?", answer: "No. It only calculates volume from dimensions you provide. Footing width, depth, reinforcement and concrete strength require project-specific design and code review." },
      { question: "How should stepped footings be measured?", answer: "Divide the footing into sections with consistent dimensions, calculate each section separately and add the resulting volumes." },
    ],
  },
  "gravel-calculator": {
    metaDescription: "Estimate gravel cubic yards, approximate tons and delivered material cost for driveways, paths, drainage zones and base layers.",
    overview: "Gravel may be sold by weight or volume, so this tool reports both. Measure the coverage area, enter the intended finished depth, and replace the default density or pricing assumptions with local supplier information when available. Moisture, aggregate size and compaction can all change delivered weight.",
    example: { title: "Example: a 20 × 10 ft gravel area", body: "At a 3 in depth, a 20 ft by 10 ft area contains 50 cubic feet, or about 1.85 cubic yards, before waste. At an assumed density of 105 lb per cubic foot, that is about 2.63 tons before the selected allowance." },
    bestFor: ["Driveway top-up and base layers", "Garden paths and drainage zones", "Comparing bulk-yard and ton pricing"],
    faqs: [
      { question: "Why do gravel tons vary for the same number of yards?", answer: "Tons measure weight while yards measure volume. Aggregate size, rock type, moisture and compaction change the density and therefore the weight." },
      { question: "Should depth be entered before or after compaction?", answer: "Use the required finished depth, then ask the supplier or project specification how much loose material is needed to achieve it after compaction." },
    ],
  },
  "asphalt-calculator": {
    metaDescription: "Estimate hot-mix asphalt tons and material cost from paved area, compacted depth, density and waste for a driveway or rectangular surface.",
    overview: "Asphalt quantity depends on compacted area, lift thickness and mix density. Enter the finished dimensions and intended compacted depth, then confirm the density and minimum delivery quantity with the asphalt producer. Complex tapers and variable-depth repairs should be divided into separate sections.",
    example: { title: "Example: a 50 × 10 ft driveway section", body: "At a compacted depth of 2 in, a 50 ft by 10 ft section contains about 83.3 cubic feet. Using a planning density of 145 lb per cubic foot gives roughly 6.04 tons before waste and supplier rounding." },
    bestFor: ["Simple rectangular driveway sections", "Preliminary hot-mix tonnage", "Testing the effect of compacted lift thickness"],
    faqs: [
      { question: "Is asphalt ordered from loose or compacted volume?", answer: "Project thickness is generally specified as compacted thickness. The producer or paving contractor accounts for placement and compaction when planning delivery." },
      { question: "Does this estimate include an aggregate base?", answer: "No. It covers asphalt mix only. Base stone, tack coat, excavation, disposal, labor and equipment are separate." },
    ],
  },
  "sand-calculator": {
    metaDescription: "Calculate sand cubic yards, approximate tons and cost for bedding, leveling, masonry or landscape areas using editable depth and density.",
    overview: "Sand products differ significantly in gradation, moisture and bulk density. Use this calculator for geometric volume first, then compare its approximate tonnage with a local supplier's product data. Measure each area separately when depths or sand types differ.",
    example: { title: "Example: a 20 × 10 ft bedding layer", body: "A 2 in layer over 200 square feet contains about 33.3 cubic feet, or 1.23 cubic yards. At an assumed dry bulk density of 100 lb per cubic foot, the weight is approximately 1.67 tons before waste." },
    bestFor: ["Paver or pipe bedding estimates", "Landscape and play-area fill", "Comparing volume and weight ordering units"],
    faqs: [
      { question: "Does wet sand weigh more than dry sand?", answer: "Yes. Moisture can materially increase delivered weight, so a generic density conversion should be treated as an approximation." },
      { question: "Can masonry sand and fill sand use the same density?", answer: "Not reliably. Product gradation and moisture differ. Replace the planning density with supplier information whenever possible." },
    ],
  },
  "mulch-calculator": {
    metaDescription: "Estimate mulch cubic yards, 2 cu ft bags and material cost for rectangular landscape beds using depth, waste and local pricing.",
    overview: "Mulch is commonly sold by the cubic yard or in bags, making a volume-first estimate useful for comparing purchase options. Measure only the bed area to be covered and use the intended finished depth. Split curved beds into smaller rectangles or estimate them as separate shapes.",
    example: { title: "Example: a 12 × 8 ft garden bed", body: "At a 3 in depth, a 12 ft by 8 ft bed contains 24 cubic feet, or about 0.89 cubic yard, before waste. With a 5% allowance, that is about 0.93 cubic yard or 13 bags at 2 cubic feet each." },
    bestFor: ["Rectangular planting beds", "Comparing bagged and bulk mulch", "Planning a refresh layer at a chosen depth"],
    faqs: [
      { question: "How deep should mulch be?", answer: "The appropriate depth depends on the existing layer, plant needs and material type. Enter the depth you actually plan to add rather than assuming a universal value." },
      { question: "Should mulch be piled against a tree trunk?", answer: "No. Keep mulch away from trunks and building cladding to avoid trapping moisture against vulnerable surfaces." },
    ],
  },
  "topsoil-calculator": {
    metaDescription: "Estimate topsoil cubic yards, approximate weight and cost for lawns, raised areas and garden beds with editable depth and settlement allowance.",
    overview: "Topsoil is normally ordered by volume, while its weight changes with moisture and composition. Measure the finished coverage area and depth, then allow for settlement only when it is appropriate for the placement method. Supplier blend, screening and delivery minimums should be checked separately.",
    example: { title: "Example: a 20 × 10 ft lawn repair", body: "A 4 in layer over a 20 ft by 10 ft area contains about 66.7 cubic feet, or 2.47 cubic yards. With a 10% allowance for handling and settlement, the planning quantity is about 2.72 cubic yards." },
    bestFor: ["Lawn repair and grading areas", "Garden-bed soil additions", "Bulk topsoil volume and price comparisons"],
    faqs: [
      { question: "Why is topsoil weight only approximate?", answer: "Moisture, organic matter, mineral content and compaction all change bulk density. Suppliers usually price and load topsoil by their own measured unit." },
      { question: "Does the estimate include settlement?", answer: "Only through the waste or allowance percentage you choose. Adjust it to match the material and placement conditions instead of relying on the default." },
    ],
  },
  "cubic-yard-calculator": {
    metaDescription: "Convert rectangular length, width and depth into cubic feet, cubic yards and cubic meters for soil, debris, containers and bulk materials.",
    overview: "This general volume calculator is useful before moving to a material-specific estimator. Keep all dimensions in the correct units, divide irregular spaces into non-overlapping rectangles, and remember that geometric volume does not account for compaction, bulking or container voids.",
    example: { title: "Example: exactly three cubic yards", body: "An area 18 ft long by 9 ft wide at a depth of 6 in contains 81 cubic feet. Dividing by 27 converts the result to exactly 3 cubic yards." },
    bestFor: ["Bulk soil, gravel or debris volume", "Rectangular bins and containers", "Checking cubic-foot to cubic-yard conversions"],
    faqs: [
      { question: "How many cubic feet are in a cubic yard?", answer: "There are 27 cubic feet in one cubic yard because one yard equals three feet in each of three dimensions: 3 × 3 × 3." },
      { question: "Does cubic-yard volume equal delivered material quantity?", answer: "Not always. Loose fill, compaction, moisture, settling and supplier rounding can make the delivered quantity differ from geometric volume." },
    ],
  },
  "square-footage-calculator": {
    metaDescription: "Calculate square feet, square yards, square meters and perimeter from rectangular dimensions for rooms, walls, floors and outdoor areas.",
    overview: "Accurate area is the starting point for most coverage-based material estimates. Measure length and width in consistent units, split L-shaped spaces into rectangles, and add the sections. Subtract openings only when the material calculation actually requires it.",
    example: { title: "Example: a 15 × 12 ft room", body: "A rectangular room that is 15 ft long and 12 ft wide has an area of 180 square feet. The same area is 20 square yards or approximately 16.72 square meters, and its perimeter is 54 feet." },
    bestFor: ["Room and floor area", "Wall or yard coverage", "Converting US customary and metric area units"],
    faqs: [
      { question: "How do I calculate an L-shaped room?", answer: "Divide it into two non-overlapping rectangles, calculate each area and add the results. Sketching the sections helps prevent overlap or omissions." },
      { question: "What is the difference between square feet and linear feet?", answer: "Square feet measure two-dimensional area. Linear feet measure a one-dimensional length and cannot be converted without another dimension such as width." },
    ],
  },
  "paint-calculator": {
    metaDescription: "Estimate interior wall paint gallons and cost from room dimensions, wall height, openings, coats, coverage and waste allowance.",
    overview: "Paint quantity depends on paintable wall area, number of coats and the coverage of the selected product. Enter total door and window area separately, then replace the default coverage with the value printed on the paint can. Porous surfaces, dramatic color changes and application method can reduce real coverage.",
    example: { title: "Example: a 12 × 10 ft room", body: "With 8 ft walls, the four walls total 352 square feet. Subtracting 42 square feet of doors and windows leaves 310 square feet. Two coats plus 8% waste require about 670 square feet of coverage, which rounds up to 2 gallons at 350 square feet per gallon." },
    bestFor: ["Four-wall rectangular rooms", "Comparing one-coat and two-coat quantities", "Using product-specific coverage and price"],
    faqs: [
      { question: "Should doors and windows be subtracted?", answer: "Large openings can be subtracted from gross wall area. Small deductions may be offset by touch-ups and surface variation, so measure them consistently." },
      { question: "Is primer included in the paint gallons?", answer: "No. Primer coverage and coat count can differ from finish paint and should be estimated as a separate product." },
    ],
  },
  "flooring-calculator": {
    metaDescription: "Estimate flooring square footage, whole boxes and material cost for laminate, vinyl plank, hardwood or carpet with editable waste.",
    overview: "Flooring is purchased by coverage, often in whole boxes. Measure each room section, add the areas and set waste according to the layout, board direction and number of cuts. Use the coverage printed on the exact box because nominal package sizes vary by product.",
    example: { title: "Example: a 15 × 12 ft room", body: "The room area is 180 square feet. A 10% layout allowance raises the order area to 198 square feet. If one box covers 22 square feet, the order rounds to 9 whole boxes." },
    bestFor: ["Laminate, vinyl plank and hardwood orders", "Whole-box quantity comparisons", "Testing straight versus complex layout waste"],
    faqs: [
      { question: "How much flooring waste should I use?", answer: "Simple straight layouts usually need less than diagonal or patterned work. Follow manufacturer guidance and increase the allowance for many cuts or irregular rooms." },
      { question: "Does the calculator include underlayment and trim?", answer: "No. Underlayment, transitions, adhesive, fasteners, baseboard and other accessories require separate measurements." },
    ],
  },
  "tile-calculator": {
    metaDescription: "Calculate tile pieces, whole boxes, order area and cost from surface dimensions, tile size, pieces per box and layout waste.",
    overview: "Tile orders must account for both covered area and whole-package purchasing. Enter the actual project dimensions, tile face size, pieces per box and a waste allowance suited to the pattern. Openings, borders and areas using a different tile should be calculated separately.",
    example: { title: "Example: an 8 × 10 ft surface", body: "The base area is 80 square feet. With 12% waste, the order area is 89.6 square feet. Using 12 × 24 in tiles, each nominally covering 2 square feet, the estimate rounds up to 45 tiles before whole-box rounding." },
    bestFor: ["Floor and wall tile layouts", "Piece and whole-box ordering", "Comparing tile sizes and waste percentages"],
    faqs: [
      { question: "Does grout-joint width change tile count?", answer: "This calculator uses tile face area for a practical order estimate. Layout modules, cuts and manufacturer coverage should be checked for the selected tile and joint." },
      { question: "Why should matching dye lots be purchased together?", answer: "Color and caliber can vary between production lots. Buying the planned quantity at once reduces the risk of visible differences during installation or repair." },
    ],
  },
  "drywall-calculator": {
    metaDescription: "Estimate 4 × 8, 4 × 10 or 4 × 12 drywall sheets for four walls and an optional ceiling using openings and waste.",
    overview: "Drywall quantity is based on surface area, but sheet orientation and seam layout determine practical waste. Enter room dimensions, wall height and total openings, choose a sheet size, and decide whether the ceiling is included. Board type, thickness and fire or moisture ratings are separate decisions.",
    example: { title: "Example: a 12 × 10 ft room", body: "With 8 ft walls and a ceiling, the gross surface area is 472 square feet. After subtracting 42 square feet of openings and adding 10% waste, the order area is 473 square feet, which rounds up to 15 sheets at 4 × 8 ft." },
    bestFor: ["Rectangular room walls and ceilings", "Comparing common sheet sizes", "Preliminary sheet and board-cost estimates"],
    faqs: [
      { question: "Should drywall openings be subtracted?", answer: "Large openings can be subtracted, but offcuts may not be reusable. Keep a realistic waste allowance and plan the sheet layout before buying." },
      { question: "Does this include joint compound or fasteners?", answer: "No. It estimates board sheets only. Joint compound, tape, screws, corner bead and specialty accessories are separate." },
    ],
  },
  "roofing-calculator": {
    metaDescription: "Estimate sloped roof area, roofing squares, shingle bundles and material cost from footprint, pitch and waste for a simple roof.",
    overview: "This calculator converts a rectangular building footprint to sloped roof area using a pitch multiplier. It is intended for simple preliminary estimates from plans or safe ground measurements. Hips, valleys, dormers, overhangs and separate roof planes should be measured as distinct sections.",
    example: { title: "Example: a 40 × 30 ft footprint", body: "A 6-in-12 pitch applies a multiplier of about 1.118 to the 1,200 square foot footprint, giving roughly 1,342 square feet of roof surface. With 12% waste, the order area is about 1,503 square feet, or 15.03 roofing squares." },
    bestFor: ["Simple gable-roof planning", "Converting pitch to sloped area", "Preliminary roofing squares and bundles"],
    faqs: [
      { question: "What is one roofing square?", answer: "A roofing square is 100 square feet of roof surface. It is an ordering unit, not the same as the building footprint." },
      { question: "Are starter, ridge and underlayment included?", answer: "No. Starter strip, ridge cap, underlayment, flashing, ventilation and fasteners require separate takeoffs." },
    ],
  },
  "shingle-calculator": {
    metaDescription: "Calculate roofing squares and shingle bundles for a simple pitched roof using building footprint, roof pitch, bundles per square and waste.",
    overview: "Use this estimator after confirming the roof planes and pitch from plans or safe measurements. The calculator turns sloped area into roofing squares, then applies the package rate you enter. Product coverage for field shingles, starter and ridge materials should be checked independently.",
    example: { title: "Example: bundles for a 40 × 30 ft building", body: "At a 6-in-12 pitch with 12% waste, the example footprint produces about 15.03 roofing squares. If the selected shingles require three bundles per square, the field-shingle estimate rounds up to 46 bundles." },
    bestFor: ["Field-shingle bundle estimates", "Comparing bundles-per-square packaging", "Simple roof planes with an editable waste factor"],
    faqs: [
      { question: "Do all shingles use three bundles per square?", answer: "No. Packaging varies by product and design. Enter the bundles-per-square value from the manufacturer rather than assuming three." },
      { question: "Why can a complex roof need more waste?", answer: "Valleys, hips, dormers, short courses and pattern alignment create more cuts and unusable offcuts than a simple rectangular plane." },
    ],
  },
  "brick-calculator": {
    metaDescription: "Estimate bricks for a rectangular wall using net wall area, brick face dimensions, mortar joint, openings, waste and unit price.",
    overview: "Brick count depends on the installed face module, not just the bare brick dimensions. Enter wall length and height, subtract measured openings, and use the actual brick face plus joint size. Corners, patterns, breakage and specialty units can require additional material.",
    example: { title: "Example: a 20 × 8 ft wall", body: "With no openings, the wall has 160 square feet of face area. A 7.625 × 2.25 in brick with a 0.375 in joint creates an 8 × 2.625 in module, producing 1,098 bricks before waste. An 8% allowance raises the estimate to 1,185 bricks." },
    bestFor: ["Straight brick veneer wall areas", "Testing brick and mortar-joint modules", "Preliminary unit count and cost"],
    faqs: [
      { question: "Should nominal or actual brick dimensions be entered?", answer: "Enter the actual face dimensions of the chosen brick and the intended mortar joint. Their sum forms the installed module used for coverage." },
      { question: "Does the brick estimate include mortar?", answer: "No. It estimates brick units only. Mortar quantity depends on unit size, joint profile, wall construction and job conditions." },
    ],
  },
  "concrete-block-calculator": {
    metaDescription: "Estimate concrete masonry units for a rectangular wall using net area, block face size, mortar joint, openings, waste and price.",
    overview: "Concrete block is often described by nominal dimensions that include the mortar joint. Measure the wall face, subtract openings and confirm whether your entered unit size is actual or nominal. Bond beams, lintels, corners and other specialty units need a separate count.",
    example: { title: "Example: a 20 × 8 ft CMU wall", body: "A wall with no openings has 160 square feet of face area. A nominal 16 × 8 in block module covers about 0.889 square foot, giving 180 blocks before waste. A 7% allowance rounds the plan to 193 blocks." },
    bestFor: ["Straight CMU wall faces", "Opening and waste adjustments", "Preliminary standard-unit count and cost"],
    faqs: [
      { question: "Does an 8 × 8 × 16 block measure exactly that size?", answer: "Those are nominal dimensions and generally include the mortar joint. Actual unit dimensions are smaller; confirm the module used by the selected product." },
      { question: "Are bond-beam and corner blocks included?", answer: "No. The result is a general face-unit count. Specialty units, reinforcement, grout and mortar require a project-specific takeoff." },
    ],
  },
  "fence-calculator": {
    metaDescription: "Estimate fence sections, panels, posts and section cost from total run length, panel width, gate openings and local pricing.",
    overview: "Use the fence calculator for one straight run at a consistent panel or section width. Subtract gate openings, then calculate disconnected runs separately because each run needs terminal posts. Corners, slopes, bracing, hardware and local setback requirements remain separate planning items.",
    example: { title: "Example: a 100 ft straight run", body: "With 8 ft sections and no gate, a 100 ft run requires 13 sections after rounding up. A continuous straight run then needs 14 posts. Adding a gate or splitting the fence into separate runs changes the terminal-post count." },
    bestFor: ["Straight panel or rail fence runs", "Panel and post quantity planning", "Comparing section width and price"],
    faqs: [
      { question: "Why is the number of posts usually one more than sections?", answer: "A continuous run needs a post at both ends, with each adjoining section sharing the post between them. Corners and separate runs can add more." },
      { question: "Does the fence estimate include gate hardware?", answer: "No. Gates, hinges, latches, bracing, concrete, fasteners and specialty terminal posts should be planned separately." },
    ],
  },
};

export function getCalculatorGuide(slug: string) {
  return calculatorGuides[slug];
}
