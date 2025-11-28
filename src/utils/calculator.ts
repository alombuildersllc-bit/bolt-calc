import { CalculatorInput, CalculationResult, RoofingMaterial, RoofPitch, PricingFactor } from '../types/roofing';

export function calculateQuote(
  input: CalculatorInput,
  material: RoofingMaterial,
  pitch: RoofPitch,
  factors: PricingFactor[]
): CalculationResult {
  const sqft = input.roofSquareFootage;

  const getLaborFactor = () => factors.find(f => f.factor_name === 'Labor Cost Base')?.base_percentage || 35;
  const getWasteFactor = () => factors.find(f => f.factor_name === 'Waste Factor')?.base_percentage || 12.5;
  const getDisposalCost = () => factors.find(f => f.factor_name === 'Disposal/Tearoff')?.base_percentage || 1.5;
  const getPermitFactor = () => factors.find(f => f.factor_name === 'Permit Base')?.base_percentage || 2.5;
  const getHurricanePremium = () => factors.find(f => f.factor_name === 'Hurricane Protection Premium')?.base_percentage || 15;
  const getComplexitySurcharge = (level: string) => {
    if (level === 'moderate') {
      return factors.find(f => f.factor_name === 'Complexity Surcharge (Moderate)')?.base_percentage || 10;
    }
    if (level === 'high') {
      return factors.find(f => f.factor_name === 'Complexity Surcharge (High)')?.base_percentage || 20;
    }
    return 0;
  };
  const getStoryMultiplier = () => factors.find(f => f.factor_name === 'Story Multiplier (2+ Stories)')?.base_percentage || 15;
  const getFeaturePremium = () => factors.find(f => f.factor_name === 'Feature Premium (per feature)')?.base_percentage || 200;

  let materialCost = material.base_price_per_sqft * sqft;
  const wasteFactor = getWasteFactor() / 100;
  materialCost = materialCost * (1 + wasteFactor);

  if (input.hurricaneRatedReq && !material.hurricane_rated) {
    materialCost = materialCost * (1 + getHurricanePremium() / 100);
  }

  let baseLaborCost = materialCost * (getLaborFactor() / 100);
  baseLaborCost = baseLaborCost * pitch.labor_multiplier;

  const complexitySurcharge = getComplexitySurcharge(input.roofComplexity) / 100;
  let laborCost = baseLaborCost * (1 + complexitySurcharge);

  if (input.numStories >= 2) {
    laborCost = laborCost * (1 + getStoryMultiplier() / 100);
  }

  let disposalCost = 0;
  if (input.includesTearoff) {
    disposalCost = sqft * getDisposalCost();
  }

  const totalFeatures = input.skylightCount + input.chimneyCount + input.valleyCount;
  let otherCosts = totalFeatures * getFeaturePremium();

  if (input.ventilationUpgrade) {
    otherCosts += sqft * 0.5;
  }

  if (input.insuranceClaimAssist) {
    otherCosts += 500;
  }

  let permitCost = 0;
  const projectSubtotal = materialCost + laborCost + disposalCost + otherCosts;
  if (input.includesPermits) {
    permitCost = projectSubtotal * (getPermitFactor() / 100);
  }

  const totalEstimate = materialCost + laborCost + permitCost + disposalCost + otherCosts;

  const projectTimelineDays = Math.ceil(sqft / 500) + (input.includesTearoff ? 2 : 0);

  return {
    materialCost: Math.round(materialCost * 100) / 100,
    laborCost: Math.round(laborCost * 100) / 100,
    permitCost: Math.round(permitCost * 100) / 100,
    disposalCost: Math.round(disposalCost * 100) / 100,
    otherCosts: Math.round(otherCosts * 100) / 100,
    totalEstimate: Math.round(totalEstimate * 100) / 100,
    projectTimelineDays,
    breakdown: {
      materials: `Materials & Installation: $${(materialCost).toFixed(2)}`,
      labor: `Labor: $${(laborCost).toFixed(2)}`,
      permits: `Permits: $${(permitCost).toFixed(2)}`,
      disposal: `Disposal/Tearoff: $${(disposalCost).toFixed(2)}`,
      other: `Additional Features: $${(otherCosts).toFixed(2)}`,
    },
  };
}

export function generateQuoteNumber(): string {
  return `ROOF-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}
