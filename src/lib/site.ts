export const SITE_NAME = "DehumidifierRunCost";
export const SITE_DOMAIN = "DehumidifierRunCost.com";
export const SITE_URL = "https://dehumidifierruncost.com";
export const SITE_TAGLINE = "Dehumidifier Monthly Electricity Cost Calculator & Real-World Cycling Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Peru";
export const LEGAL_EMAIL = "info@charlielingan.com";

export const CHAT_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/dehumidifierruncost-chat";
export const CHAT_MODEL_DEFAULT = "gpt-4o-mini";

export const CLUSTER_META: Record<
  string,
  { name: string; type: "transactional" | "informational"; description: string }
> = {
  "dehumidifiers-by-room-and-space": {
    name: "Dehumidifiers by Room & Space",
    type: "transactional",
    description: "Best dehumidifiers sized for basements, laundry rooms, beach houses, crawl spaces, garages, and closets.",
  },
  "dehumidifiers-by-capacity-and-wattage": {
    name: "Capacity & Low-Wattage Units",
    type: "transactional",
    description: "Top-rated 20-pint to 120-pint models ranked by Integrated Energy Factor (IEF) and real watt draw.",
  },
  "head-to-head-dehumidifier-comparisons": {
    name: "Model vs. Model Comparisons",
    type: "transactional",
    description: "Side-by-side electricity cost, compressor duty cycle, and moisture removal matchups.",
  },
  "single-model-run-cost-reviews": {
    name: "Single-Model Run Cost Reviews",
    type: "transactional",
    description: "Individual lab-style breakdowns of wattage, compressor cycling, noise, and monthly kWh bills.",
  },
  "watt-meters-and-power-monitors": {
    name: "Watt Meters & Power Monitors",
    type: "transactional",
    description: "Kill A Watt meters, Wi-Fi energy smart plugs, and clamp meters for measuring compressor cycling.",
  },
  "hygrometers-and-humidity-controllers": {
    name: "Hygrometers & Controllers",
    type: "transactional",
    description: "Calibratable digital thermo-hygrometers, wireless sensors, and plug-in humidistat controllers.",
  },
  "condensate-drain-pumps-and-hoses": {
    name: "Drain Pumps & Continuous Hoses",
    type: "transactional",
    description: "Condensate lift pumps, braided continuous drain hoses, gravity kits, and overflow safety switches.",
  },
  "smart-and-energy-star-dehumidifiers": {
    name: "Smart & Energy Star Units",
    type: "transactional",
    description: "Energy Star Most Efficient, inverter-driven, and Wi-Fi scheduling dehumidifiers for off-peak savings.",
  },
  "coastal-cold-and-special-climate-units": {
    name: "Coastal & Cold-Basement Units",
    type: "transactional",
    description: "Desiccant and low-temperature compressor models engineered for salt air and unheated basements.",
  },
  "accessories-filters-and-maintenance-kits": {
    name: "Filters, Pads & Maintenance",
    type: "transactional",
    description: "MERV replacement filters, anti-vibration mats, drip pans, coil cleaners, and heavy-duty cords.",
  },
  "electricity-cost-and-kwh-guides": {
    name: "Electricity Cost & kWh Guides",
    type: "informational",
    description: "Step-by-step formulas and state-by-state utility rate tables to estimate monthly dehumidifier bills.",
  },
  "compressor-cycling-and-measurement": {
    name: "Compressor Cycling & Testing",
    type: "informational",
    description: "How to measure true energy use when a compressor cycles on and off rather than running 24/7.",
  },
  "room-and-climate-sizing-guides": {
    name: "Room & Climate Sizing Guides",
    type: "informational",
    description: "Moisture load calculations for damp basements, laundry rooms, and humid coastal beach houses.",
  },
  "efficiency-and-bill-reduction-tips": {
    name: "Efficiency & Bill Reduction",
    type: "informational",
    description: "Practical ways to cut dehumidifier electricity costs with optimal RH setpoints, airflow, and drainage.",
  },
  "troubleshooting-and-maintenance": {
    name: "Troubleshooting & Maintenance",
    type: "informational",
    description: "Diagnosing nonstop cycling, iced coils, high watt spikes, and condensate pump head limits.",
  },
  "hygrometer-and-monitoring-guides": {
    name: "Hygrometer & Sensor Guides",
    type: "informational",
    description: "Salt-test calibration, sensor placement, and relative humidity vs. dew point explained.",
  },
};
