export interface RoofingMaterial {
  id: string;
  name: string;
  category: string;
  base_price_per_sqft: number;
  durability_years: number;
  hurricane_rated: boolean;
  description: string;
  image_url: string | null;
  sort_order: number;
}

export interface RoofPitch {
  id: string;
  pitch_display: string;
  pitch_ratio: string;
  labor_multiplier: number;
  complexity_level: string;
  description: string;
  sort_order: number;
}

export interface PricingFactor {
  id: string;
  factor_name: string;
  base_percentage: number;
  description: string;
  factor_type: string;
  active: boolean;
}

export interface Quote {
  id: string;
  quote_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string | null;
  customer_city: string | null;
  customer_zip: string | null;
  roof_square_footage: number;
  roof_pitch_id: string;
  num_stories: number;
  roof_complexity: string;
  material_id: string;
  skylight_count: number;
  chimney_count: number;
  valley_count: number;
  includes_tearoff: boolean;
  includes_permits: boolean;
  hurricane_rated_req: boolean;
  ventilation_upgrade: boolean;
  insurance_claim_assist: boolean;
  material_cost: number;
  labor_cost: number;
  permit_cost: number;
  disposal_cost: number;
  other_costs: number;
  total_estimate: number;
  waste_percentage: number;
  project_timeline_days: number;
  preferred_contact_method: string;
  notes: string | null;
  quote_valid_until: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface CalculatorInput {
  roofSquareFootage: number;
  roofPitchId: string;
  numStories: number;
  roofComplexity: string;
  materialId: string;
  skylightCount: number;
  chimneyCount: number;
  valleyCount: number;
  includesTearoff: boolean;
  includesPermits: boolean;
  hurricaneRatedReq: boolean;
  ventilationUpgrade: boolean;
  insuranceClaimAssist: boolean;
}

export interface CalculationResult {
  materialCost: number;
  laborCost: number;
  permitCost: number;
  disposalCost: number;
  otherCosts: number;
  totalEstimate: number;
  projectTimelineDays: number;
  breakdown: {
    materials: string;
    labor: string;
    permits: string;
    disposal: string;
    other: string;
  };
}
