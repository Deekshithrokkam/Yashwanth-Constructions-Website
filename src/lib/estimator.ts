export type ProjectType = "Residential" | "Villa" | "Apartment" | "Commercial" | "Office";
export type ConstructionQuality = "Standard" | "Premium" | "Luxury";

export const PROJECT_TYPES: ProjectType[] = ["Residential", "Villa", "Apartment", "Commercial", "Office"];
export const QUALITY_OPTIONS: ConstructionQuality[] = ["Standard", "Premium", "Luxury"];

// Rate per sq.ft, per floor.
export const QUALITY_RATES: Record<ConstructionQuality, number> = {
  Standard: 1800,
  Premium: 2500,
  Luxury: 3500,
};

export const QUALITY_DESCRIPTIONS: Record<ConstructionQuality, string> = {
  Standard: "Quality essentials — solid structure, trusted brands",
  Premium: "Elevated finishes, branded fittings, better insulation",
  Luxury: "Designer finishes, premium fittings, top-tier materials",
};

export interface EstimateResult {
  rate: number;
  total: number;
}

/** Estimated Cost = Plot Area × Number of Floors × Rate */
export function calculateEstimate(
  plotArea: number,
  floors: number,
  quality: ConstructionQuality
): EstimateResult {
  const rate = QUALITY_RATES[quality];
  const safeArea = Number.isFinite(plotArea) && plotArea > 0 ? plotArea : 0;
  const safeFloors = Number.isFinite(floors) && floors > 0 ? floors : 0;
  return { rate, total: Math.round(safeArea * safeFloors * rate) };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
