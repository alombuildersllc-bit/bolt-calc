import { useState, useEffect } from 'react';
import { Hammer } from 'lucide-react';
import CalculatorForm from './components/CalculatorForm';
import QuoteResults from './components/QuoteResults';
import {
  getRoofingMaterials,
  getRoofPitches,
  getPricingFactors,
  saveQuote,
} from './services/supabase';
import { calculateQuote, formatCurrency } from './utils/calculator';
import { RoofingMaterial, RoofPitch, PricingFactor, CalculatorInput, CalculationResult } from './types/roofing';

type AppState = 'loading' | 'calculator' | 'results' | 'error';

export default function App() {
  const [state, setState] = useState<AppState>('loading');
  const [materials, setMaterials] = useState<RoofingMaterial[]>([]);
  const [pitches, setPitches] = useState<RoofPitch[]>([]);
  const [factors, setFactors] = useState<PricingFactor[]>([]);
  const [error, setError] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<RoofingMaterial | null>(null);
  const [selectedPitch, setSelectedPitch] = useState<RoofPitch | null>(null);
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
  const [quoteNumber, setQuoteNumber] = useState<string>('');
  const [calculatorInput, setCalculatorInput] = useState<CalculatorInput | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [matsData, pitchesData, factorsData] = await Promise.all([
          getRoofingMaterials(),
          getRoofPitches(),
          getPricingFactors(),
        ]);
        setMaterials(matsData);
        setPitches(pitchesData);
        setFactors(factorsData);
        setState('calculator');
      } catch (err) {
        setError('Failed to load calculator data. Please refresh the page.');
        setState('error');
        console.error(err);
      }
    };

    loadData();
  }, []);

  const handleCalculate = async (input: CalculatorInput, contactData: any) => {
    try {
      const material = materials.find(m => m.id === input.materialId);
      const pitch = pitches.find(p => p.id === input.roofPitchId);

      if (!material || !pitch) {
        setError('Invalid material or pitch selection');
        setState('error');
        return;
      }

      const result = calculateQuote(input, material, pitch, factors);
      setCalculatorInput(input);
      setSelectedMaterial(material);
      setSelectedPitch(pitch);
      setCalculationResult(result);

      const quoteData = {
        customer_name: contactData.name,
        customer_email: contactData.email,
        customer_phone: contactData.phone,
        customer_address: contactData.address || null,
        customer_city: contactData.city || null,
        customer_zip: contactData.zip || null,
        roof_square_footage: input.roofSquareFootage,
        roof_pitch_id: input.roofPitchId,
        num_stories: input.numStories,
        roof_complexity: input.roofComplexity,
        material_id: input.materialId,
        skylight_count: input.skylightCount,
        chimney_count: input.chimneyCount,
        valley_count: input.valleyCount,
        includes_tearoff: input.includesTearoff,
        includes_permits: input.includesPermits,
        hurricane_rated_req: input.hurricaneRatedReq,
        ventilation_upgrade: input.ventilationUpgrade,
        insurance_claim_assist: input.insuranceClaimAssist,
        material_cost: result.materialCost,
        labor_cost: result.laborCost,
        permit_cost: result.permitCost,
        disposal_cost: result.disposalCost,
        other_costs: result.otherCosts,
        total_estimate: result.totalEstimate,
        waste_percentage: 12.5,
        project_timeline_days: result.projectTimelineDays,
        preferred_contact_method: contactData.preferredContact,
        notes: contactData.notes || null,
      };

      const savedQuote = await saveQuote(quoteData);
      setQuoteNumber(savedQuote?.quote_number || 'PENDING');
      setState('results');
    } catch (err) {
      setError('Failed to generate quote. Please try again.');
      setState('error');
      console.error(err);
    }
  };

  const handleNewQuote = () => {
    setState('calculator');
    setCalculationResult(null);
    setQuoteNumber('');
  };

  if (state === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center px-4">
        <div className="text-center">
          <Hammer className="w-16 h-16 text-white mx-auto mb-4 animate-bounce" />
          <h1 className="text-3xl font-bold text-white mb-2">Florida Roofing Quote</h1>
          <p className="text-blue-100">Loading calculator...</p>
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-white mb-4">Oops!</h1>
          <p className="text-red-100 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white text-red-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Hammer className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Florida Roofing Pre-Quote Calculator</h1>
          </div>
          <p className="text-lg text-gray-600">
            Get an instant estimate for your roofing project in Florida
          </p>
        </div>

        {state === 'calculator' && (
          <CalculatorForm
            materials={materials}
            pitches={pitches}
            factors={factors}
            onCalculate={handleCalculate}
          />
        )}

        {state === 'results' && calculationResult && (
          <QuoteResults
            result={calculationResult}
            quoteNumber={quoteNumber}
            roofSquareFootage={calculatorInput?.roofSquareFootage || 0}
            projectTimelineDays={calculationResult.projectTimelineDays}
            onNewQuote={handleNewQuote}
          />
        )}
      </div>
    </div>
  );
}
