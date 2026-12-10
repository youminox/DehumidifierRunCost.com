export const AMAZON_TAG_US = "dehumidifierruncost-20";
export const AMAZON_TAG_ES = "dehumidifierruncost-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: "dehumidifier" | "watt-meter" | "hygrometer" | "drain-pump" | "accessory";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  specs?: string;
}

export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  MIDEA_CUBE_50: {
    id: "midea-cube-50",
    badge: "Best Overall Efficiency",
    title: "Midea Cube 50-Pint Smart Wi-Fi Dehumidifier",
    subtitle: "Lift-and-twist nesting tank with Energy Star Most Efficient rating and app scheduling.",
    features: [
      "Up to 4,500 sq ft coverage with ~480–540W compressor draw",
      "Extendable tank holds 3x water for fewer emptying trips",
      "Built-in Wi-Fi humidistat & continuous drain hose included",
    ],
    categoryType: "dehumidifier",
    queryUS: "Midea Cube 50 Pint Smart Dehumidifier Energy Star",
    queryES: "Midea Cube Deshumidificador Inteligente Wi-Fi",
    ctaLabel: "Check Price on Amazon",
    specs: "50 Pint | ~510W | IEF 2.15 L/kWh",
  },
  FRIGIDAIRE_50_PUMP: {
    id: "frigidaire-50-pump",
    badge: "Best Basement Built-In Pump",
    title: "Frigidaire 50-Pint Dehumidifier with Built-In Pump",
    subtitle: "Reliable basement workhorse that pumps condensate vertically up to 15 feet.",
    features: [
      "Integrated condensate pump for basement utility sinks",
      "Low-temperature operation down to 41°F with auto-defrost",
      "Washable mesh filter with clean-filter alert",
    ],
    categoryType: "dehumidifier",
    queryUS: "Frigidaire 50 Pint Dehumidifier Built In Pump",
    queryES: "Frigidaire Deshumidificador Bomba Drenaje",
    ctaLabel: "Check Price on Amazon",
    specs: "50 Pint | ~550W | Built-in Pump",
  },
  HOMELABS_35: {
    id: "homelabs-35",
    badge: "Best Laundry & Medium Room",
    title: "hOmeLabs 35-Pint Energy Star Dehumidifier",
    subtitle: "Compact, quiet compressor cycling ideal for laundry rooms, bedrooms, and small basements.",
    features: [
      "Draws ~380–420W during active compressor cycles",
      "Turbo mode speeds up indoor clothes drying",
      "Auto-restart after power outages",
    ],
    categoryType: "dehumidifier",
    queryUS: "hOmeLabs 35 Pint Energy Star Dehumidifier",
    queryES: "Deshumidificador 20L bajo consumo Energy Star",
    ctaLabel: "Check Price on Amazon",
    specs: "35 Pint | ~400W | Quiet 47 dBA",
  },
  ALORAIR_CRAWL: {
    id: "alorair-crawl",
    badge: "Best Crawl Space & Beach House",
    title: "AlorAir Sentinel HD55 Commercial Crawl Space Dehumidifier",
    subtitle: "Epoxy-coated coils resist coastal salt air and damp crawl spaces with low amp draw.",
    features: [
      "55 PPD at AHAM (~440W / 4.2A) with MERV-8 filtration",
      "Hot-gas valve defrost for cold basements down to 33.8°F",
      "Corrosion-resistant coils suited for coastal beach houses",
    ],
    categoryType: "dehumidifier",
    queryUS: "AlorAir Sentinel HD55 Crawl Space Dehumidifier",
    queryES: "Deshumidificador industrial sotano bajo consumo",
    ctaLabel: "Check Price on Amazon",
    specs: "55 Pint | ~440W | MERV-8",
  },
  KILL_A_WATT_P4400: {
    id: "kill-a-watt-p4400",
    badge: "Essential Measurement Tool",
    title: "P3 P4400 Kill A Watt Electricity Usage Monitor",
    subtitle: "Measure true cumulative kWh when your dehumidifier compressor cycles on and off.",
    features: [
      "Tracks cumulative kWh, real-time Watts, Amps, and Voltage",
      "Reveals true 24-hour and 7-day duty cycle cost",
      "Simple plug-in setup rated for 15A / 1875W appliances",
    ],
    categoryType: "watt-meter",
    queryUS: "P3 P4400 Kill A Watt Electricity Usage Monitor",
    queryES: "Medidor consumo electrico enchufe vatimetro kWh",
    ctaLabel: "Check Price on Amazon",
    specs: "15A Max | Cumulative kWh | LCD",
  },
  KASA_KP115_PLUG: {
    id: "kasa-kp115",
    badge: "Best Smart Cycle Logger",
    title: "TP-Link Kasa Smart Plug with Energy Monitoring (15A)",
    subtitle: "Log hourly compressor on/off cycles and monthly kWh directly from your phone.",
    features: [
      "Real-time wattage graph shows exact compressor cycling",
      "UL certified 15A / 1800W safe for 35–70 pint dehumidifiers",
      "Set off-peak schedules to avoid high TOU utility rates",
    ],
    categoryType: "watt-meter",
    queryUS: "Kasa Smart Plug Energy Monitoring 15A UL",
    queryES: "Enchufe inteligente monitor consumo energia 16A",
    ctaLabel: "Check Price on Amazon",
    specs: "15A | Wi-Fi kWh Log | Schedules",
  },
  GOVEE_H5075: {
    id: "govee-h5075",
    badge: "Best Smart Hygrometer",
    title: "Govee Bluetooth Thermo-Hygrometer H5075",
    subtitle: "Verify your dehumidifier's built-in sensor accuracy and export 2-year humidity logs.",
    features: [
      "Swiss-made Sensirion sensor (±3% RH accuracy)",
      "App graphs humidity drops during compressor cycles",
      "In-app calibration offset for exact salt-test tuning",
    ],
    categoryType: "hygrometer",
    queryUS: "Govee Hygrometer Thermometer H5075 Bluetooth",
    queryES: "Govee Termohigrometro Bluetooth H5075",
    ctaLabel: "Check Price on Amazon",
    specs: "±3% RH | 2-Yr CSV Data | LCD",
  },
  THERMOPRO_TP50: {
    id: "thermopro-tp50",
    badge: "Best Budget Dual-Zone Sensor",
    title: "ThermoPro TP50 Digital Hygrometer & Comfort Gauge",
    subtitle: "Fast-refresh tabletop sensor to check basement vs. laundry room humidity.",
    features: [
      "24-hour high/low humidity & temperature memory",
      "10-second refresh rate catches rapid laundry spikes",
      "Magnetic back and tabletop stand",
    ],
    categoryType: "hygrometer",
    queryUS: "ThermoPro TP50 Digital Hygrometer Indoor Thermometer",
    queryES: "ThermoPro TP50 Higrometro Digital",
    ctaLabel: "Check Price on Amazon",
    specs: "10s Refresh | High/Low | AAA",
  },
  LITTLE_GIANT_PUMP: {
    id: "little-giant-pump",
    badge: "Best External Condensate Pump",
    title: "Little Giant VCMA-15ULS Condensate Removal Pump",
    subtitle: "Heavy-duty automatic pump with overflow safety switch for continuous basement draining.",
    features: [
      "15 ft vertical lift handles deep basements",
      "Built-in safety switch shuts off dehumidifier if clogged",
      "65 GPH flow rate with 1/2-gal collection tank",
    ],
    categoryType: "drain-pump",
    queryUS: "Little Giant VCMA-15ULS Condensate Pump Safety Switch",
    queryES: "Bomba condensados aire acondicionado deshumidificador",
    ctaLabel: "Check Price on Amazon",
    specs: "15 ft Lift | Safety Switch | 65 GPH",
  },
  DRAIN_HOSE_KIT: {
    id: "drain-hose-kit",
    badge: "Essential Continuous Drain",
    title: "12 ft Braided Dehumidifier Drain Hose with Brass Swivel",
    subtitle: "Kink-resistant 3/4-inch garden hose thread (GHT) line for hands-free gravity drainage.",
    features: [
      "Fits standard 3/4\" GHT dehumidifier drain spouts",
      "Extra-thick braided PVC resists kinks and algae buildup",
      "Includes rubber washer for leak-free basement runs",
    ],
    categoryType: "accessory",
    queryUS: "Dehumidifier Drain Hose 12 ft 3/4 GHT braided",
    queryES: "Manguera drenaje continuo deshumidificador",
    ctaLabel: "Check Price on Amazon",
    specs: "12 ft | 3/4\" GHT | Kink-Free",
  },
};

export function pickCatalogItem(focus: string | undefined, cluster: string): AmazonProductRecommendation {
  const f = (focus || "").toLowerCase();
  const c = (cluster || "").toLowerCase();

  if (f.includes("kill a watt") || f.includes("watt meter") || c.includes("watt-meters")) {
    return f.includes("smart") || f.includes("plug") ? CATALOG.KASA_KP115_PLUG : CATALOG.KILL_A_WATT_P4400;
  }
  if (f.includes("hygrometer") || f.includes("controller") || c.includes("hygrometers")) {
    return f.includes("smart") || f.includes("bluetooth") || f.includes("wifi") ? CATALOG.GOVEE_H5075 : CATALOG.THERMOPRO_TP50;
  }
  if (f.includes("pump") || f.includes("hose") || c.includes("drain-pumps")) {
    return f.includes("hose") && !f.includes("pump") ? CATALOG.DRAIN_HOSE_KIT : CATALOG.LITTLE_GIANT_PUMP;
  }
  if (f.includes("crawl") || f.includes("beach") || f.includes("coastal") || c.includes("coastal")) {
    return CATALOG.ALORAIR_CRAWL;
  }
  if (f.includes("laundry") || f.includes("35") || f.includes("small") || f.includes("bedroom")) {
    return CATALOG.HOMELABS_35;
  }
  if (f.includes("pump") || f.includes("basement")) {
    return CATALOG.FRIGIDAIRE_50_PUMP;
  }
  return CATALOG.MIDEA_CUBE_50;
}
