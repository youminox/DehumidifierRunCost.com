#!/usr/bin/env node
/**
 * Builds data/seo-plan.json with EXACTLY:
 * - 1,500 transactional entries (requiresImage: true, minWords: 1100)
 * - 100 informational entries (requiresImage: false, minWords: 850)
 * Compact 1-line-per-object JSON array format with 0% keyword cannibalization.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing",
  "50mm shallow depth-of-field close-up",
  "three-quarter wide interior angle",
  "diagonal candid hallway perspective",
  "low-angle floor-level perspective",
  "eye-level side-profile shot",
  "40mm clean corner framing",
  "85mm tight hardware detail shot",
];

const LIGHTINGS = [
  "soft morning window light",
  "crisp 4500K neutral indoor LED lighting",
  "warm late-afternoon sunlight",
  "bright overcast coastal daylight",
  "clean utility room overhead lighting",
  "subtle ambient basement daylight",
];

const SETTINGS = [
  "finished suburban basement with concrete wall and oak trim",
  "compact US laundry room beside a front-load washer",
  "sunlit coastal beach house living room with pine floors",
  "encapsulated crawl space with vapor barrier",
  "tidy attached two-car garage workshop",
  "modern apartment bathroom with white ceramic tile",
  "clean home utility closet next to a floor drain",
  "bright mudroom with slatted bench and tiled floor",
];

const PALETTES = [
  "matte white enamel, brushed steel, slate gray, teal accents",
  "charcoal chassis, chrome fittings, warm oak, navy towels",
  "crisp white body, brass hose fittings, cool concrete gray",
  "silver metallic trim, digital amber readout, soft beige wall",
  "clean white plastic, dark rubber anti-vibration mat, sage green",
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function makeVisualBrief(index, subject, action) {
  return {
    subject,
    action,
    setting: SETTINGS[index % SETTINGS.length],
    lighting: LIGHTINGS[(index * 3) % LIGHTINGS.length],
    palette: PALETTES[(index * 7) % PALETTES.length],
    cameraAngle: CAMERA_ANGLES[(index * 5) % CAMERA_ANGLES.length],
  };
}

const entries = [];
const usedSlugs = new Set();
const usedKeywords = new Set();

function addEntry(item) {
  const slug = slugify(item.slug);
  const kw = item.primaryKeyword.toLowerCase().trim();
  if (usedSlugs.has(slug)) {
    throw new Error(`Duplicate slug detected: ${slug}`);
  }
  if (usedKeywords.has(kw)) {
    throw new Error(`Duplicate primaryKeyword detected: ${kw}`);
  }
  usedSlugs.add(slug);
  usedKeywords.add(kw);
  entries.push({ ...item, slug, primaryKeyword: kw, status: "pending" });
}

let txIndex = 0;

function addTx({ cluster, slug, primaryKeyword, searchIntentSummary, title, amazonProductFocus, visualSubject, visualAction }) {
  txIndex += 1;
  addEntry({
    id: `tx-${String(txIndex).padStart(4, "0")}`,
    type: "transactional",
    cluster,
    slug,
    primaryKeyword,
    searchIntentSummary,
    title,
    targetTransactionalSlug: slugify(slug),
    amazonProductFocus,
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: makeVisualBrief(txIndex, visualSubject, visualAction),
  });
}

// 1. dehumidifiers-by-room-and-space (240)
const rooms = [
  ["unfinished basement", "Unfinished Basement"],
  ["finished basement", "Finished Basement"],
  ["damp basement", "Damp Basement"],
  ["cold basement", "Cold Basement"],
  ["large basement", "Large Basement"],
  ["walkout basement", "Walkout Basement"],
  ["laundry room", "Laundry Room"],
  ["indoor clothes drying room", "Indoor Clothes Drying Room"],
  ["coastal beach house", "Coastal Beach House"],
  ["oceanfront condo", "Oceanfront Condo"],
  ["encapsulated crawl space", "Encapsulated Crawl Space"],
  ["dirt floor crawl space", "Dirt-Floor Crawl Space"],
  ["attached garage", "Attached Garage"],
  ["woodworking workshop", "Woodworking Workshop"],
  ["windowless bathroom", "Windowless Bathroom"],
  ["master bathroom", "Master Bathroom"],
  ["walk-in closet", "Walk-In Closet"],
  ["rv camper", "RV and Camper"],
  ["boat cabin", "Boat Cabin"],
  ["home gym", "Home Gym"],
  ["wine cellar", "Wine Cellar"],
  ["sunroom", "Sunroom"],
  ["mudroom", "Mudroom"],
  ["studio apartment", "Studio Apartment"],
];
const roomQualifiers = [
  ["with built-in pump", "With Built-In Drain Pump", "built-in pump dehumidifier"],
  ["low electricity cost", "With Low Monthly Electricity Cost", "energy star dehumidifier"],
  ["under 250 dollars", "Under $250", "budget dehumidifier"],
  ["quiet operation", "For Quiet Operation", "quiet dehumidifier"],
  ["continuous drain hose", "With Continuous Drain Hose", "continuous drain dehumidifier"],
  ["500 sq ft", "Up to 500 Sq Ft", "30 pint dehumidifier"],
  ["1000 sq ft", "Up to 1,000 Sq Ft", "35 pint dehumidifier"],
  ["1500 sq ft", "Up to 1,500 Sq Ft", "50 pint dehumidifier"],
  ["2500 sq ft", "Up to 2,500 Sq Ft", "50 pint smart dehumidifier"],
  ["auto defrost", "With Auto Defrost", "low temp dehumidifier"],
];
for (const [rKw, rTitle] of rooms) {
  for (const [qKw, qTitle, focus] of roomQualifiers) {
    addTx({
      cluster: "dehumidifiers-by-room-and-space",
      slug: `best-dehumidifier-for-${rKw}-${qKw}`,
      primaryKeyword: `best dehumidifier for ${rKw} ${qKw}`,
      searchIntentSummary: `Commercial buyer intent for a dehumidifier tailored to a ${rKw} (${qKw})`,
      title: `Best Dehumidifier for ${rTitle} ${qTitle} (Run Cost Tested)`,
      amazonProductFocus: focus,
      visualSubject: `residential dehumidifier sized for a ${rKw}`,
      visualAction: `operating steadily with digital display showing 50% humidity`,
    });
  }
}

// 2. dehumidifiers-by-capacity-and-wattage (180)
const capacities = [
  "20-pint", "22-pint", "25-pint", "30-pint", "32-pint", "35-pint",
  "40-pint", "45-pint", "50-pint", "55-pint", "60-pint", "65-pint",
  "70-pint", "75-pint", "80-pint", "90-pint", "100-pint", "120-pint",
];
const capAngles = [
  ["low wattage", "Low-Wattage Models", "energy star dehumidifier"],
  ["under 400 watts", "Under 400 Watts", "low watt dehumidifier"],
  ["high ief rating", "Highest IEF Efficiency", "high efficiency dehumidifier"],
  ["energy star most efficient", "Energy Star Most Efficient", "midea cube dehumidifier"],
  ["low amp draw", "Low Amp Draw (Under 5A)", "low amp dehumidifier"],
  ["115v standard outlet", "For Standard 115V Outlets", "115v dehumidifier"],
  ["monthly cost breakdown", "Monthly Electricity Cost Picks", "energy star dehumidifier"],
  ["budget friendly", "Best Budget Picks", "budget dehumidifier"],
  ["with drain pump", "With Built-In Condensate Pump", "built-in pump dehumidifier"],
  ["quiet compressor", "Quietest Compressor Picks", "quiet dehumidifier"],
];
for (const cap of capacities) {
  const capTitle = cap.replace("-", "-");
  for (const [aKw, aTitle, focus] of capAngles) {
    addTx({
      cluster: "dehumidifiers-by-capacity-and-wattage",
      slug: `best-${cap}-dehumidifier-${aKw}`,
      primaryKeyword: `best ${cap.replace("-", " ")} dehumidifier ${aKw}`,
      searchIntentSummary: `Commercial buyer comparison for ${cap} dehumidifiers ranked by ${aKw}`,
      title: `Best ${capTitle.toUpperCase()} Dehumidifier: ${aTitle}`,
      amazonProductFocus: focus,
      visualSubject: `${cap} capacity home dehumidifier`,
      visualAction: `plugged into a wall watt meter beside a floor drain`,
    });
  }
}

// 3. head-to-head-dehumidifier-comparisons (300)
const compModels = [
  "Midea Cube 50", "Frigidaire 50", "hOmeLabs 35", "GE 50", "Honeywell 50",
  "Waykar 50", "AlorAir HD55", "Santa Fe Compact70", "AprilAire E070", "Toshiba 50",
  "Hisense 50", "Danby 50", "Whirlpool 50", "LG PuriCare 50", "Kesnos 50",
  "Vremi 50", "Eva-Dry 333", "Pro Breeze 30", "Ivation 50", "Black+Decker 50",
  "Soleus Air 50", "Keystone 50", "Costway 50", "Shinco 50", "Amana 50",
];
const compContexts = [
  ["for-basement-run-cost", "for Basement Run Cost"],
  ["for-laundry-room", "for Laundry Room"],
  ["for-beach-house", "for Coastal Beach House"],
  ["wattage-and-cycling", "Wattage & Cycling Test"],
  ["noise-and-efficiency", "Noise & Efficiency"],
];
let compCount = 0;
outerComp: for (let i = 0; i < compModels.length; i++) {
  for (let j = i + 1; j < compModels.length; j++) {
    for (const [ctxSlug, ctxTitle] of compContexts) {
      if (compCount >= 300) break outerComp;
      const mA = compModels[i];
      const mB = compModels[j];
      addTx({
        cluster: "head-to-head-dehumidifier-comparisons",
        slug: `${mA}-vs-${mB}-${ctxSlug}`,
        primaryKeyword: `${mA.toLowerCase()} vs ${mB.toLowerCase()} ${ctxSlug.replace(/-/g, " ")}`,
        searchIntentSummary: `Head-to-head commercial comparison between ${mA} and ${mB} (${ctxTitle})`,
        title: `${mA} vs ${mB} ${ctxTitle}: Monthly Bill & Specs`,
        amazonProductFocus: `${mA} dehumidifier`,
        visualSubject: `two modern residential dehumidifiers side by side`,
        visualAction: `comparing compressor power draw on dual watt meters`,
      });
      compCount++;
    }
  }
}

// 4. single-model-run-cost-reviews (240)
const brandLines = [
  "Midea Cube", "Frigidaire Gallery", "hOmeLabs Pure", "GE Smart", "Honeywell TP",
  "Waykar Pro", "AlorAir Sentinel", "Santa Fe Oasis", "AprilAire E-Series", "Toshiba Smart",
  "Hisense Energy", "Danby Premiere", "Whirlpool Dry", "LG Inverter", "Kesnos PD",
  "Vremi Compact", "Pro Breeze Omni", "Ivation Energy", "Keystone Cool", "Shinco Eco",
  "Soleus Air", "Costway Home", "Amana Comfort", "Midea ComfortSense",
];
const skuVariants = [
  "20 Pint", "25 Pint", "30 Pint", "35 Pint", "40 Pint",
  "45 Pint", "50 Pint", "55 Pint", "65 Pint", "70 Pint",
];
for (const brand of brandLines) {
  for (const sku of skuVariants) {
    addTx({
      cluster: "single-model-run-cost-reviews",
      slug: `${brand}-${sku}-dehumidifier-run-cost-review`,
      primaryKeyword: `${brand.toLowerCase()} ${sku.toLowerCase()} dehumidifier run cost review`,
      searchIntentSummary: `Single-model commercial review and monthly electricity cost analysis for ${brand} ${sku}`,
      title: `${brand} ${sku} Dehumidifier Review: Real Watts & Monthly Cost`,
      amazonProductFocus: `${brand} ${sku} dehumidifier`,
      visualSubject: `${brand} ${sku} dehumidifier`,
      visualAction: `running in a residential space with condensate bucket visible`,
    });
  }
}

// 5. watt-meters-and-power-monitors (130)
const meterTypes = [
  "kill a watt meter", "wifi energy monitor smart plug", "15a appliance power meter",
  "clamp ammeter", "heavy duty 20a watt meter", "din rail kwh meter",
  "bluetooth power usage monitor", "dual outlet watt meter", "zigbee energy monitoring plug",
  "inline cord power meter", "lcd cumulative kwh meter", "surge protected watt monitor",
  "home energy panel monitor",
];
const meterUses = [
  "for dehumidifier cycling", "for basement appliances", "with hourly kwh logging",
  "for 115v compressors", "for beach house rentals", "with cost per kwh calculator",
  "for laundry room outlets", "for crawl space circuits", "with mobile app alerts",
  "for accurate duty cycle testing",
];
for (const mt of meterTypes) {
  for (const mu of meterUses) {
    addTx({
      cluster: "watt-meters-and-power-monitors",
      slug: `best-${mt}-${mu}`,
      primaryKeyword: `best ${mt} ${mu}`,
      searchIntentSummary: `Commercial buyer guide for a ${mt} optimized ${mu}`,
      title: `Best ${mt.replace(/\b\w/g, (c) => c.toUpperCase())} ${mu.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "kill a watt electricity monitor",
      visualSubject: `digital plug-in watt meter on a wall outlet`,
      visualAction: `monitoring a connected dehumidifier power cord`,
    });
  }
}

// 6. hygrometers-and-humidity-controllers (130)
const hygroTypes = [
  "digital thermo hygrometer", "bluetooth humidity sensor", "wifi hygrometer with alerts",
  "salt calibratable hygrometer", "plug in humidistat controller", "dual zone hygrometer",
  "swiss sensor hygrometer", "dew point hygrometer", "crawl space remote hygrometer",
  "basement wireless hygrometer", "backlit lcd hygrometer", "usb data logger hygrometer",
  "industrial accuracy hygrometer",
];
const hygroUses = [
  "for basement monitoring", "for dehumidifier calibration", "for coastal beach houses",
  "for laundry rooms", "for wine cellars", "for crawl spaces",
  "with csv data export", "with smart alerts", "for home gyms", "for closet humidity",
];
for (const ht of hygroTypes) {
  for (const hu of hygroUses) {
    addTx({
      cluster: "hygrometers-and-humidity-controllers",
      slug: `best-${ht}-${hu}`,
      primaryKeyword: `best ${ht} ${hu}`,
      searchIntentSummary: `Commercial buyer guide for a ${ht} ${hu}`,
      title: `Best ${ht.replace(/\b\w/g, (c) => c.toUpperCase())} ${hu.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "govee bluetooth hygrometer",
      visualSubject: `compact digital thermo-hygrometer on a shelf`,
      visualAction: `measuring room humidity beside a running dehumidifier`,
    });
  }
}

// 7. condensate-drain-pumps-and-hoses (110)
const pumpTypes = [
  "external condensate drain pump", "15 ft lift condensate pump", "20 ft high lift drain pump",
  "safety switch condensate pump", "quiet basement drain pump", "mini condensate removal pump",
  "12 ft braided drain hose", "20 ft continuous drain hose", "25 ft heavy duty drain hose",
  "3 4 inch ght swivel drain kit", "gravity drain hose with check valve",
];
const pumpUses = [
  "for basement dehumidifiers", "for utility sink draining", "for crawl space drainage",
  "for laundry room setups", "to prevent bucket overflow", "for continuous 24 7 operation",
  "for low clearance units", "for concrete floor drains", "for beach house basements",
  "with kink resistant tubing",
];
for (const pt of pumpTypes) {
  for (const pu of pumpUses) {
    addTx({
      cluster: "condensate-drain-pumps-and-hoses",
      slug: `best-${pt}-${pu}`,
      primaryKeyword: `best ${pt} ${pu}`,
      searchIntentSummary: `Commercial buyer guide for ${pt} ${pu}`,
      title: `Best ${pt.replace(/\b\w/g, (c) => c.toUpperCase())} ${pu.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "little giant condensate pump",
      visualSubject: `condensate removal pump connected with clear vinyl tubing`,
      visualAction: `draining water upward from a basement dehumidifier`,
    });
  }
}

// 8. smart-and-energy-star-dehumidifiers (70)
const smartFeatures = [
  "energy star most efficient dehumidifier", "inverter variable speed dehumidifier",
  "wifi app controlled dehumidifier", "alexa compatible dehumidifier",
  "off peak timer scheduling dehumidifier", "auto humidity sensing dehumidifier",
  "dual inverter quiet dehumidifier",
];
const smartSpaces = [
  "for large basements", "for 2000 sq ft homes", "for laundry rooms",
  "for coastal homes", "for overnight bedroom use", "for lower electric bills",
  "with continuous pump", "under 300 dollars", "for multi room coverage",
  "with energy tracking",
];
for (const sf of smartFeatures) {
  for (const ss of smartSpaces) {
    addTx({
      cluster: "smart-and-energy-star-dehumidifiers",
      slug: `best-${sf}-${ss}`,
      primaryKeyword: `best ${sf} ${ss}`,
      searchIntentSummary: `Commercial guide for ${sf} ${ss}`,
      title: `Best ${sf.replace(/\b\w/g, (c) => c.toUpperCase())} ${ss.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "midea cube smart dehumidifier",
      visualSubject: `modern Energy Star smart dehumidifier`,
      visualAction: `operating quietly in an open living space`,
    });
  }
}

// 9. coastal-cold-and-special-climate-units (60)
const specialTypes = [
  "desiccant dehumidifier", "low temperature basement dehumidifier",
  "salt air resistant coastal dehumidifier", "ultra quiet 42 dba dehumidifier",
  "commercial grade portable dehumidifier", "compact thermoelectric vs compressor unit",
];
const specialContexts = [
  "for 40 degree basements", "for unheated garages", "for oceanfront beach houses",
  "for humid tropical climates", "for crawl spaces in winter", "for boat and marine storage",
  "for sensitive sleepers", "for historic damp homes", "for pool rooms",
  "for high moisture flood recovery",
];
for (const st of specialTypes) {
  for (const sc of specialContexts) {
    addTx({
      cluster: "coastal-cold-and-special-climate-units",
      slug: `best-${st}-${sc}`,
      primaryKeyword: `best ${st} ${sc}`,
      searchIntentSummary: `Specialized buyer guide for ${st} ${sc}`,
      title: `Best ${st.replace(/\b\w/g, (c) => c.toUpperCase())} ${sc.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "alorair sentinel crawl space dehumidifier",
      visualSubject: `rugged low-temperature or coastal dehumidifier`,
      visualAction: `mounted or positioned in a damp utility environment`,
    });
  }
}

// 10. accessories-filters-and-maintenance-kits (40)
const accTypes = [
  "merv 8 replacement filter", "merv 13 dehumidifier filter", "anti vibration rubber pad",
  "heavy duty appliance drip pan", "non corrosive coil cleaner spray", "12 awg appliance extension cord",
  "wheeled dehumidifier dolly", "condensate line algae tablets",
];
const accUses = [
  "for basement dehumidifiers", "for noise reduction", "for hardwood floor protection",
  "for seasonal maintenance", "for safe 15a power delivery",
];
for (const at of accTypes) {
  for (const au of accUses) {
    addTx({
      cluster: "accessories-filters-and-maintenance-kits",
      slug: `best-${at}-${au}`,
      primaryKeyword: `best ${at} ${au}`,
      searchIntentSummary: `Buyer guide for ${at} ${au}`,
      title: `Best ${at.replace(/\b\w/g, (c) => c.toUpperCase())} ${au.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      amazonProductFocus: "dehumidifier drain hose kit",
      visualSubject: `dehumidifier maintenance accessory kit`,
      visualAction: `arranged neatly beside a home dehumidifier`,
    });
  }
}

// ============================================================================
// INFORMATIONAL ARTICLES (100 total, requiresImage: false, minWords: 850)
// ============================================================================
let infoIndex = 0;
function addInfo({ cluster, slug, primaryKeyword, searchIntentSummary, title, targetTransactionalSlug, amazonProductFocus }) {
  infoIndex += 1;
  addEntry({
    id: `info-${String(infoIndex).padStart(3, "0")}`,
    type: "informational",
    cluster,
    slug,
    primaryKeyword,
    searchIntentSummary,
    title,
    targetTransactionalSlug,
    amazonProductFocus,
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
  });
}

// Info Cluster 1: electricity-cost-and-kwh-guides (25)
const infoCostTopics = [
  ["how-much-does-a-50-pint-dehumidifier-cost-per-month", "how much does a 50 pint dehumidifier cost per month", "How Much Does a 50-Pint Dehumidifier Cost Per Month to Run?", "best-50-pint-dehumidifier-monthly-cost-breakdown"],
  ["how-much-does-a-35-pint-dehumidifier-cost-per-month", "how much does a 35 pint dehumidifier cost per month", "How Much Does a 35-Pint Dehumidifier Cost Per Month?", "best-35-pint-dehumidifier-monthly-cost-breakdown"],
  ["how-much-does-a-70-pint-dehumidifier-cost-per-month", "how much does a 70 pint dehumidifier cost per month", "How Much Does a 70-Pint Dehumidifier Cost Per Month?", "best-70-pint-dehumidifier-monthly-cost-breakdown"],
  ["how-much-does-a-20-pint-dehumidifier-cost-per-month", "how much does a 20 pint dehumidifier cost per month", "How Much Does a 20-Pint Dehumidifier Cost Per Month?", "best-20-pint-dehumidifier-monthly-cost-breakdown"],
  ["how-to-calculate-dehumidifier-kwh-and-monthly-bill", "how to calculate dehumidifier kwh", "How to Calculate Dehumidifier kWh and Monthly Electricity Bills", "best-kill-a-watt-meter-for-dehumidifier-cycling"],
  ["dehumidifier-running-24-7-electricity-cost", "dehumidifier running 24 7 cost", "What Happens to Your Electric Bill When a Dehumidifier Runs 24/7?", "best-energy-star-most-efficient-dehumidifier-for-lower-electric-bills"],
  ["dehumidifier-wattage-chart-by-pint-size", "dehumidifier wattage chart by pint size", "Dehumidifier Wattage Chart by Pint Size (20 to 120 Pints)", "best-50-pint-dehumidifier-low-wattage"],
  ["energy-star-vs-non-energy-star-dehumidifier-kwh-savings", "energy star dehumidifier electricity savings", "Energy Star vs. Standard Dehumidifiers: Real Annual kWh Savings", "best-energy-star-most-efficient-dehumidifier-for-large-basements"],
  ["dehumidifier-electricity-cost-in-california", "dehumidifier electricity cost in california", "Dehumidifier Electricity Cost in California (High Tier kWh Rates)", "best-50-pint-dehumidifier-high-ief-rating"],
  ["dehumidifier-electricity-cost-in-florida", "dehumidifier electricity cost in florida", "Dehumidifier Electricity Cost in Florida Coastal Homes", "best-dehumidifier-for-coastal-beach-house-low-electricity-cost"],
  ["dehumidifier-electricity-cost-in-texas", "dehumidifier electricity cost in texas", "Dehumidifier Electricity Cost in Texas Humid Climates", "best-50-pint-dehumidifier-low-wattage"],
  ["dehumidifier-electricity-cost-in-new-york", "dehumidifier electricity cost in new york", "Dehumidifier Electricity Cost in New York Basements", "best-dehumidifier-for-unfinished-basement-low-electricity-cost"],
  ["dehumidifier-electricity-cost-in-spain-kwh", "dehumidifier electricity cost in spain", "Dehumidifier Electricity Cost in Spain (EUR/kWh Guide)", "best-35-pint-dehumidifier-low-wattage"],
  ["does-fan-only-mode-use-much-electricity-on-a-dehumidifier", "dehumidifier fan only electricity usage", "Does Fan-Only Mode Use Much Electricity on a Dehumidifier?", "best-wifi-energy-monitor-smart-plug-for-dehumidifier-cycling"],
  ["dehumidifier-vs-air-conditioner-electricity-cost", "dehumidifier vs air conditioner electricity cost", "Dehumidifier vs. Air Conditioner: Which Costs Less Per Month?", "best-35-pint-dehumidifier-energy-star-most-efficient"],
  ["whole-house-dehumidifier-vs-portable-running-cost", "whole house vs portable dehumidifier running cost", "Whole-House vs. Portable Dehumidifier Running Cost Comparison", "best-70-pint-dehumidifier-high-ief-rating"],
  ["desiccant-vs-compressor-dehumidifier-electricity-cost", "desiccant vs compressor dehumidifier power consumption", "Desiccant vs. Compressor Dehumidifier Power Consumption Explained", "best-desiccant-dehumidifier-for-40-degree-basements"],
  ["mini-peltier-dehumidifier-electricity-cost-vs-efficiency", "peltier dehumidifier electricity cost", "Why Mini Peltier Dehumidifiers Cost More Per Pint Removed", "best-20-pint-dehumidifier-low-wattage"],
  ["time-of-use-electricity-rates-and-dehumidifier-scheduling", "time of use electricity rates dehumidifier", "How Time-of-Use (TOU) Utility Rates Affect Dehumidifier Costs", "best-off-peak-timer-scheduling-dehumidifier-for-lower-electric-bills"],
  ["how-ief-integrated-energy-factor-predicts-run-cost", "integrated energy factor dehumidifier explained", "Integrated Energy Factor (IEF) Explained: How to Predict Run Cost", "best-50-pint-dehumidifier-high-ief-rating"],
  ["average-amps-drawn-by-a-home-dehumidifier", "how many amps does a dehumidifier use", "How Many Amps Does a Dehumidifier Use on a 15A Circuit?", "best-50-pint-dehumidifier-low-amp-draw"],
  ["dehumidifier-startup-surge-watts-vs-running-watts", "dehumidifier startup surge watts", "Dehumidifier Startup Surge Watts vs. Running Watts Explained", "best-15a-appliance-power-meter-for-115v-compressors"],
  ["cost-to-run-a-dehumidifier-in-a-laundry-room", "cost to run dehumidifier in laundry room", "How Much Does It Cost to Run a Dehumidifier in a Laundry Room?", "best-dehumidifier-for-laundry-room-low-electricity-cost"],
  ["cost-to-run-a-dehumidifier-in-a-beach-house", "cost to run dehumidifier in beach house", "How Much Does It Cost to Run a Dehumidifier in a Beach House?", "best-dehumidifier-for-coastal-beach-house-low-electricity-cost"],
  ["seasonal-dehumidifier-electricity-budget-spring-vs-summer", "seasonal dehumidifier electricity budget", "Seasonal Dehumidifier Electricity Budget: Spring vs. Peak Summer", "best-wifi-energy-monitor-smart-plug-with-hourly-kwh-logging"],
];
for (const [slug, kw, title, target] of infoCostTopics) {
  addInfo({
    cluster: "electricity-cost-and-kwh-guides",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Educational cost calculation guide answering ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "kill a watt electricity monitor",
  });
}

// Info Cluster 2: compressor-cycling-and-measurement (20)
const infoCycleTopics = [
  ["how-to-measure-dehumidifier-power-when-compressor-cycles", "how to measure dehumidifier power compressor cycles", "How to Measure Dehumidifier Power Consumption When the Compressor Cycles", "best-kill-a-watt-meter-for-dehumidifier-cycling"],
  ["what-is-dehumidifier-compressor-duty-cycle", "dehumidifier compressor duty cycle", "What Is Compressor Duty Cycle and Why Nameplate Watts Mislead You?", "best-wifi-energy-monitor-smart-plug-for-accurate-duty-cycle-testing"],
  ["24-hour-vs-7-day-watt-meter-test-for-dehumidifiers", "24 hour vs 7 day watt meter test dehumidifier", "24-Hour vs. 7-Day Watt Meter Testing for Accurate Monthly Bills", "best-kill-a-watt-meter-with-hourly-kwh-logging"],
  ["how-to-separate-fan-watts-from-compressor-watts", "separate fan watts from compressor watts dehumidifier", "How to Separate Fan-Only Watts from Compressor Watts on a Smart Plug", "best-wifi-energy-monitor-smart-plug-for-dehumidifier-cycling"],
  ["why-dehumidifier-compressor-cycles-on-and-off-frequently", "why dehumidifier compressor cycles frequently", "Why Your Dehumidifier Compressor Cycles On and Off Every Few Minutes", "best-plug-in-humidistat-controller-for-dehumidifier-calibration"],
  ["how-defrost-cycles-affect-dehumidifier-kwh-usage", "defrost cycle dehumidifier kwh usage", "How Auto-Defrost Cycles Affect Cold-Basement kWh Usage", "best-low-temperature-basement-dehumidifier-for-40-degree-basements"],
  ["using-a-smart-plug-safely-with-a-dehumidifier", "smart plug safe for dehumidifier", "Can You Safely Use a Smart Plug Energy Monitor on a Dehumidifier?", "best-15a-appliance-power-meter-for-115v-compressors"],
  ["how-to-log-hourly-dehumidifier-cycles-without-smart-wifi", "log hourly dehumidifier cycles", "How to Log Hourly Dehumidifier Cycles Without Built-In Wi-Fi", "best-wifi-energy-monitor-smart-plug-with-mobile-app-alerts"],
  ["measuring-dehumidifier-power-factor-and-va-vs-watts", "dehumidifier power factor watts vs va", "Understanding Power Factor (Watts vs. VA) on Residential Dehumidifiers", "best-clamp-ammeter-for-115v-compressors"],
  ["how-inverter-compressors-change-dehumidifier-cycling", "inverter compressor dehumidifier cycling", "How Variable-Speed Inverter Compressors Change Cycling & Efficiency", "best-inverter-variable-speed-dehumidifier-for-lower-electric-bills"],
  ["estimating-effective-run-hours-from-tank-emptying-frequency", "estimate dehumidifier run hours from bucket", "Estimating Effective Compressor Run Hours From Bucket Emptying Frequency", "best-50-pint-dehumidifier-monthly-cost-breakdown"],
  ["how-to-read-kill-a-watt-cumulative-kwh-for-monthly-cost", "read kill a watt cumulative kwh dehumidifier", "How to Convert a 7-Day Kill A Watt kWh Reading Into a 30-Day Bill", "best-kill-a-watt-meter-with-cost-per-kwh-calculator"],
  ["why-short-cycling-spikes-dehumidifier-wear-and-watts", "dehumidifier short cycling spikes watts", "Why Short-Cycling Spikes Compressor Wear and Startup Wattage", "best-digital-thermo-hygrometer-for-dehumidifier-calibration"],
  ["measuring-basement-vs-laundry-room-duty-cycle-differences", "basement vs laundry room dehumidifier duty cycle", "Basement vs. Laundry Room: How Moisture Sources Alter Duty Cycle", "best-dehumidifier-for-laundry-room-quiet-operation"],
  ["testing-two-dehumidifiers-side-by-side-with-dual-meters", "test two dehumidifiers side by side", "How to Benchmark Two Dehumidifiers Side by Side with Watt Meters", "best-dual-outlet-watt-meter-for-dehumidifier-cycling"],
  ["how-clogged-air-filters-increase-compressor-run-time", "clogged filter increases dehumidifier run time", "How a Dirty Intake Filter Increases Compressor Run Time and kWh", "best-merv-8-replacement-filter-for-basement-dehumidifiers"],
  ["ambient-temperature-impact-on-dehumidifier-watt-draw", "ambient temperature dehumidifier watt draw", "How Room Temperature Changes Dehumidifier Watt Draw and Pint Output", "best-low-temperature-basement-dehumidifier-for-unheated-garages"],
  ["when-a-dehumidifier-fan-runs-continuously-power-impact", "dehumidifier fan runs continuously power impact", "Fan Runs Continuously vs. Auto-Fan Mode: Real Monthly Cost Difference", "best-energy-star-most-efficient-dehumidifier-for-lower-electric-bills"],
  ["how-to-verify-manufacturer-wattage-claims-at-home", "verify dehumidifier wattage claims at home", "How to Verify Manufacturer Wattage & IEF Claims at Home", "best-15a-appliance-power-meter-for-accurate-duty-cycle-testing"],
  ["beach-house-open-door-humidity-spikes-and-cycling", "beach house humidity spikes dehumidifier cycling", "How Open Beach House Doors Double Your Dehumidifier Duty Cycle", "best-salt-air-resistant-coastal-dehumidifier-for-oceanfront-beach-houses"],
];
for (const [slug, kw, title, target] of infoCycleTopics) {
  addInfo({
    cluster: "compressor-cycling-and-measurement",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Technical measurement guide for ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "kasa smart plug energy monitoring",
  });
}

// Info Cluster 3: room-and-climate-sizing-guides (20)
const infoSizingTopics = [
  ["what-size-dehumidifier-for-a-1000-sq-ft-basement", "what size dehumidifier for 1000 sq ft basement", "What Size Dehumidifier Do You Need for a 1,000 Sq Ft Basement?", "best-dehumidifier-for-finished-basement-1000-sq-ft"],
  ["what-size-dehumidifier-for-a-1500-sq-ft-basement", "what size dehumidifier for 1500 sq ft basement", "What Size Dehumidifier Do You Need for a 1,500 Sq Ft Basement?", "best-dehumidifier-for-unfinished-basement-1500-sq-ft"],
  ["what-size-dehumidifier-for-a-2500-sq-ft-basement", "what size dehumidifier for 2500 sq ft basement", "Sizing a Dehumidifier for a 2,500 Sq Ft Damp Basement", "best-dehumidifier-for-large-basement-2500-sq-ft"],
  ["ideal-basement-humidity-level-to-prevent-mold-and-save-energy", "ideal basement humidity level", "Ideal Basement Humidity Level (45–50% RH) for Mold Prevention & Lower Bills", "best-dehumidifier-for-damp-basement-low-electricity-cost"],
  ["dehumidifier-sizing-for-a-laundry-room-drying-rack", "dehumidifier sizing for laundry room", "Sizing a Dehumidifier for a Laundry Room & Indoor Drying Rack", "best-dehumidifier-for-indoor-clothes-drying-room-500-sq-ft"],
  ["coastal-beach-house-humidity-load-explained", "coastal beach house humidity load", "Why Coastal Beach Houses Need Higher-Capacity Dehumidifiers", "best-dehumidifier-for-coastal-beach-house-1500-sq-ft"],
  ["crawl-space-moisture-load-and-vapor-barrier-sizing", "crawl space dehumidifier sizing", "Crawl Space Dehumidifier Sizing: Sealed vs. Vented Foundations", "best-dehumidifier-for-encapsulated-crawl-space-continuous-drain-hose"],
  ["aham-vs-doe-pint-ratings-explained", "aham vs doe dehumidifier pint rating", "DOE vs. AHAM Pint Ratings Explained (Why 50 Pints Used to Be 70)", "best-50-pint-dehumidifier-high-ief-rating"],
  ["is-oversizing-a-dehumidifier-better-for-electricity-bills", "oversizing dehumidifier electricity bills", "Does Oversizing a Dehumidifier Save or Waste Electricity?", "best-70-pint-dehumidifier-low-wattage"],
  ["garage-workshop-humidity-control-to-prevent-tool-rust", "garage humidity control prevent tool rust", "Garage & Workshop Humidity Control: Preventing Rust Without High Bills", "best-dehumidifier-for-woodworking-workshop-auto-defrost"],
  ["bathroom-exhaust-fan-vs-small-dehumidifier", "bathroom exhaust fan vs dehumidifier", "Bathroom Exhaust Fan vs. Compact Dehumidifier for Windowless Baths", "best-dehumidifier-for-windowless-bathroom-quiet-operation"],
  ["rv-and-camper-winter-storage-humidity-guide", "rv camper winter humidity guide", "RV & Camper Storage Humidity Guide: Avoiding Musty Odors", "best-dehumidifier-for-rv-camper-low-electricity-cost"],
  ["wine-cellar-ideal-humidity-without-overcooling", "wine cellar ideal humidity", "Maintaining 55–65% RH in a Wine Cellar Without Spiking Power Draw", "best-dehumidifier-for-wine-cellar-quiet-operation"],
  ["walk-in-closet-musty-smell-and-moisture-sizing", "walk in closet humidity control", "Walk-In Closet Humidity Control: Sizing & Airflow Basics", "best-dehumidifier-for-walk-in-closet-500-sq-ft"],
  ["unfinished-concrete-basement-moisture-seepage-rate", "unfinished concrete basement moisture rate", "How Unfinished Concrete Walls Increase Dehumidifier Run Hours", "best-dehumidifier-for-unfinished-basement-continuous-drain-hose"],
  ["two-small-dehumidifiers-vs-one-large-unit", "two small dehumidifiers vs one large", "Two 30-Pint Dehumidifiers vs. One 60-Pint Unit: Cost & Coverage", "best-60-pint-dehumidifier-monthly-cost-breakdown"],
  ["sunroom-and-enclosed-porch-summer-humidity-sizing", "sunroom humidity sizing", "Sunroom & Enclosed Porch Humidity Sizing Guide", "best-dehumidifier-for-sunroom-1000-sq-ft"],
  ["home-gym-sweat-and-humidity-load-calculation", "home gym humidity control", "Home Gym Humidity Load: Sizing a Unit for Basement Workouts", "best-dehumidifier-for-home-gym-1000-sq-ft"],
  ["boat-cabin-marine-dehumidifier-sizing-basics", "boat cabin dehumidifier sizing", "Boat Cabin & Marine Dehumidifier Sizing for Docked Vessels", "best-dehumidifier-for-boat-cabin-low-electricity-cost"],
  ["how-ceiling-height-affects-dehumidifier-pint-needs", "ceiling height dehumidifier sizing", "How High Ceilings & Open Stairwells Affect Dehumidifier Sizing", "best-dehumidifier-for-walkout-basement-1500-sq-ft"],
];
for (const [slug, kw, title, target] of infoSizingTopics) {
  addInfo({
    cluster: "room-and-climate-sizing-guides",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Sizing and room moisture guide for ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "50 pint smart dehumidifier",
  });
}

// Info Cluster 4: efficiency-and-bill-reduction-tips (15)
const infoEffTopics = [
  ["how-to-reduce-dehumidifier-electricity-bill", "how to reduce dehumidifier electricity bill", "9 Proven Ways to Cut Your Dehumidifier Electricity Bill by 25–40%", "best-energy-star-most-efficient-dehumidifier-for-lower-electric-bills"],
  ["best-humidity-setting-for-dehumidifier-efficiency", "best humidity setting for dehumidifier", "What Is the Best Humidity Setting (% RH) for Lowest Electricity Cost?", "best-digital-thermo-hygrometer-for-dehumidifier-calibration"],
  ["where-to-place-a-dehumidifier-in-a-basement-for-best-airflow", "where to place dehumidifier in basement", "Where to Place a Dehumidifier in a Basement for Maximum Airflow", "best-dehumidifier-for-finished-basement-1500-sq-ft"],
  ["does-continuous-drain-save-electricity-vs-bucket", "continuous drain vs bucket dehumidifier efficiency", "Does Continuous Draining Save Electricity Compared to Bucket Mode?", "best-12-ft-braided-drain-hose-for-basement-dehumidifiers"],
  ["pairing-a-ceiling-fan-or-box-fan-with-a-dehumidifier", "using fan with dehumidifier efficiency", "Does Running a Circulating Fan Help a Dehumidifier Cycle Off Sooner?", "best-dehumidifier-for-large-basement-low-electricity-cost"],
  ["sealing-basement-rim-joists-to-cut-dehumidifier-run-time", "seal basement rim joists dehumidifier run time", "Air-Sealing Basement Rim Joists to Slash Dehumidifier Run Hours", "best-dehumidifier-for-unfinished-basement-low-electricity-cost"],
  ["using-a-smart-schedule-to-avoid-peak-utility-rates", "dehumidifier smart schedule off peak rates", "Using Smart Schedules to Avoid Peak Afternoon Utility Tariffs", "best-off-peak-timer-scheduling-dehumidifier-for-lower-electric-bills"],
  ["how-often-to-clean-dehumidifier-filter-and-coils", "how often clean dehumidifier filter coils", "How Often Should You Clean Dehumidifier Filters and Coils for Efficiency?", "best-non-corrosive-coil-cleaner-spray-for-seasonal-maintenance"],
  ["does-closing-basement-doors-reduce-dehumidifier-kwh", "closing basement doors reduce dehumidifier kwh", "Closing Doors & Isolating Zones: How Much kWh Does It Actually Save?", "best-dehumidifier-for-walkout-basement-low-electricity-cost"],
  ["drying-clothes-indoors-with-a-dehumidifier-vs-tumble-dryer-cost", "dehumidifier vs tumble dryer cost clothes", "Drying Clothes With a Dehumidifier vs. Electric Dryer: Cost Per Load", "best-dehumidifier-for-indoor-clothes-drying-room-low-electricity-cost"],
  ["when-to-turn-off-your-dehumidifier-in-fall-and-winter", "when to turn off dehumidifier in winter", "When to Turn Off Your Dehumidifier in Fall and Winter", "best-bluetooth-humidity-sensor-for-basement-monitoring"],
  ["anti-vibration-pads-and-airflow-clearance-efficiency", "dehumidifier clearance and vibration pads", "Wall Clearance & Anti-Vibration Pads: Small Tweaks for Quiet Efficiency", "best-anti-vibration-rubber-pad-for-noise-reduction"],
  ["using-a-plug-in-humidistat-to-fix-inaccurate-built-in-sensors", "plug in humidistat fix inaccurate sensor", "Using an External Humidistat to Stop Over-Drying and Wasted Watts", "best-plug-in-humidistat-controller-for-dehumidifier-calibration"],
  ["heat-output-from-a-dehumidifier-and-ac-interaction", "dehumidifier heat output ac cost", "How Dehumidifier Exhaust Heat Affects Your Air Conditioner Bill", "best-35-pint-dehumidifier-high-ief-rating"],
  ["upgrading-from-an-old-70-pint-unit-payback-math", "upgrading old dehumidifier payback math", "When Upgrading an Old High-Watt Dehumidifier Pays for Itself", "best-50-pint-dehumidifier-energy-star-most-efficient"],
];
for (const [slug, kw, title, target] of infoEffTopics) {
  addInfo({
    cluster: "efficiency-and-bill-reduction-tips",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Actionable efficiency and utility bill reduction guide for ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "midea cube 50 pint dehumidifier",
  });
}

// Info Cluster 5: troubleshooting-and-maintenance (12)
const infoTroubleTopics = [
  ["why-does-my-dehumidifier-run-constantly-without-shutting-off", "why dehumidifier runs constantly", "Why Your Dehumidifier Runs Constantly (And How to Fix the Root Cause)", "best-plug-in-humidistat-controller-for-dehumidifier-calibration"],
  ["dehumidifier-coils-freezing-up-causes-and-watt-impact", "dehumidifier coils freezing up", "Why Dehumidifier Coils Freeze Up and How Ice Wastes Electricity", "best-low-temperature-basement-dehumidifier-for-40-degree-basements"],
  ["dehumidifier-running-but-not-collecting-water", "dehumidifier running not collecting water", "Dehumidifier Running Without Collecting Water: Wattage & Compressor Check", "best-kill-a-watt-meter-for-dehumidifier-cycling"],
  ["how-to-install-an-external-condensate-pump-on-any-dehumidifier", "how to install external condensate pump dehumidifier", "How to Install an External Condensate Pump on Any Dehumidifier", "best-external-condensate-drain-pump-for-basement-dehumidifiers"],
  ["condensate-pump-vertical-lift-head-limit-explained", "condensate pump vertical lift head limit", "Condensate Pump Vertical Lift (Head) Limits Explained for Basements", "best-20-ft-high-lift-drain-pump-for-utility-sink-draining"],
  ["how-to-stop-algae-and-slime-in-dehumidifier-drain-hoses", "stop algae in dehumidifier drain hose", "How to Stop Algae Clogs in Continuous Dehumidifier Drain Hoses", "best-condensate-line-algae-tablets-for-seasonal-maintenance"],
  ["why-dehumidifier-trips-gfci-outlet-in-basement", "dehumidifier trips gfci outlet", "Why a Dehumidifier Trips a Basement GFCI Outlet (And Safe Fixes)", "best-12-awg-appliance-extension-cord-for-safe-15a-power-delivery"],
  ["extension-cord-gauge-safety-for-115v-dehumidifiers", "extension cord gauge for dehumidifier", "Safe Extension Cord Gauges (12 AWG vs. 14 AWG) for Dehumidifiers", "best-12-awg-appliance-extension-cord-for-safe-15a-power-delivery"],
  ["dehumidifier-rattling-noise-and-compressor-mount-fixes", "dehumidifier rattling noise fix", "How to Quiet a Rattling Dehumidifier Without Restricting Airflow", "best-anti-vibration-rubber-pad-for-noise-reduction"],
  ["how-to-clean-dehumidifier-evaporator-coils-safely", "how to clean dehumidifier evaporator coils", "Step-by-Step Guide to Cleaning Dehumidifier Evaporator Coils Safely", "best-non-corrosive-coil-cleaner-spray-for-seasonal-maintenance"],
  ["built-in-pump-failure-vs-external-condensate-pump", "built in pump failure vs external condensate pump", "Built-In Dehumidifier Pump Failure: Bypassing to an External Pump", "best-safety-switch-condensate-pump-to-prevent-bucket-overflow"],
  ["when-a-dehumidifier-compressor-draws-amps-but-stays-warm", "dehumidifier compressor draws amps stays warm", "Diagnosing a Warm-Coil Dehumidifier Drawing Full Compressor Amps", "best-50-pint-dehumidifier-monthly-cost-breakdown"],
];
for (const [slug, kw, title, target] of infoTroubleTopics) {
  addInfo({
    cluster: "troubleshooting-and-maintenance",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Diagnostic and maintenance guide for ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "little giant condensate pump",
  });
}

// Info Cluster 6: hygrometer-and-monitoring-guides (8)
const infoHygroTopics = [
  ["how-to-calibrate-a-digital-hygrometer-salt-test", "how to calibrate hygrometer salt test", "How to Calibrate Any Digital Hygrometer With the 75% Salt Test", "best-salt-calibratable-hygrometer-for-dehumidifier-calibration"],
  ["where-to-place-a-hygrometer-relative-to-a-dehumidifier", "where to place hygrometer near dehumidifier", "Where to Place a Hygrometer vs. Your Dehumidifier for True Readings", "best-dual-zone-hygrometer-for-basement-monitoring"],
  ["relative-humidity-vs-dew-point-for-basement-mold", "relative humidity vs dew point basement", "Relative Humidity vs. Dew Point: Which Metric Matters More for Basements?", "best-dew-point-hygrometer-for-basement-monitoring"],
  ["why-built-in-dehumidifier-hygrometers-read-wrong", "why built in dehumidifier hygrometer reads wrong", "Why Built-In Dehumidifier Hygrometers Drift by 5–10% RH", "best-bluetooth-humidity-sensor-for-dehumidifier-calibration"],
  ["how-to-track-coastal-beach-house-humidity-remotely", "track beach house humidity remotely", "How to Track Beach House Humidity & Dehumidifier Cycling Remotely", "best-wifi-hygrometer-with-alerts-for-coastal-beach-houses"],
  ["interpreting-24-hour-hygrometer-csv-graphs", "interpret hygrometer csv graphs", "How to Read 24-Hour Hygrometer CSV Graphs to Spot Compressor Cycles", "best-usb-data-logger-hygrometer-with-csv-data-export"],
  ["wood-moisture-and-mold-thresholds-above-60-rh", "wood moisture mold threshold 60 rh", "Why 60% Relative Humidity Is the Critical Mold & Wood-Warp Threshold", "best-digital-thermo-hygrometer-for-basement-monitoring"],
  ["combining-a-smart-hygrometer-with-a-watt-meter-for-audits", "combine hygrometer with watt meter", "Combining a Smart Hygrometer With a Watt Meter for a 7-Day Energy Audit", "best-wifi-energy-monitor-smart-plug-with-hourly-kwh-logging"],
];
for (const [slug, kw, title, target] of infoHygroTopics) {
  addInfo({
    cluster: "hygrometer-and-monitoring-guides",
    slug,
    primaryKeyword: kw,
    searchIntentSummary: `Sensor calibration and humidity monitoring guide for ${kw}`,
    title,
    targetTransactionalSlug: target,
    amazonProductFocus: "govee bluetooth hygrometer",
  });
}

// Write compact 1-line-per-object JSON array
const lines = ["["];
entries.forEach((entry, idx) => {
  const comma = idx < entries.length - 1 ? "," : "";
  lines.push(JSON.stringify(entry) + comma);
});
lines.push("]");
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

console.log(`Generated ${entries.length} SEO plan entries -> ${OUT_PATH}`);
console.log(`Transactional: ${entries.filter((e) => e.type === "transactional").length}`);
console.log(`Informational: ${entries.filter((e) => e.type === "informational").length}`);
