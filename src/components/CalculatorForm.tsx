import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { CalculatorInput, RoofingMaterial, RoofPitch, PricingFactor } from '../types/roofing';
import MeasurementsStep from './steps/MeasurementsStep';
import RoofDetailsStep from './steps/RoofDetailsStep';
import MaterialSelectionStep from './steps/MaterialSelectionStep';
import AddOnsStep from './steps/AddOnsStep';
import ContactInfoStep from './steps/ContactInfoStep';

interface CalculatorFormProps {
  materials: RoofingMaterial[];
  pitches: RoofPitch[];
  factors: PricingFactor[];
  onCalculate: (input: CalculatorInput, contactData: any) => void;
}

const steps = [
  { id: 'measurements', label: 'Measurements', description: 'Roof size & specifications' },
  { id: 'details', label: 'Details', description: 'Pitch & complexity' },
  { id: 'material', label: 'Material', description: 'Choose roofing type' },
  { id: 'addons', label: 'Add-ons', description: 'Special features' },
  { id: 'contact', label: 'Contact', description: 'Your information' },
];

interface FormData {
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

const initialFormData: FormData = {
  roofSquareFootage: 2000,
  roofPitchId: '',
  numStories: 1,
  roofComplexity: 'simple',
  materialId: '',
  skylightCount: 0,
  chimneyCount: 0,
  valleyCount: 0,
  includesTearoff: true,
  includesPermits: true,
  hurricaneRatedReq: false,
  ventilationUpgrade: false,
  insuranceClaimAssist: false,
};

export default function CalculatorForm({
  materials,
  pitches,
  factors,
  onCalculate,
}: CalculatorFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    preferredContact: 'email',
    notes: '',
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onCalculate(formData, contactData);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.roofSquareFootage > 0;
      case 1:
        return formData.roofPitchId !== '';
      case 2:
        return formData.materialId !== '';
      case 3:
        return true;
      case 4:
        return contactData.name && contactData.email && contactData.phone;
      default:
        return false;
    }
  };

  const renderStep = () => {
    const stepId = steps[currentStep].id;

    switch (stepId) {
      case 'measurements':
        return (
          <MeasurementsStep
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 'details':
        return (
          <RoofDetailsStep
            formData={formData}
            setFormData={setFormData}
            pitches={pitches}
          />
        );
      case 'material':
        return (
          <MaterialSelectionStep
            formData={formData}
            setFormData={setFormData}
            materials={materials}
          />
        );
      case 'addons':
        return (
          <AddOnsStep
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 'contact':
        return (
          <ContactInfoStep
            contactData={contactData}
            setContactData={setContactData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {steps.map((step, idx) => (
            <div
              key={step.id}
              className={`flex-1 text-center ${idx < steps.length - 1 ? 'relative' : ''}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 font-semibold transition-colors ${
                  idx <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {idx + 1}
              </div>
              <div className={`text-sm font-medium ${idx <= currentStep ? 'text-gray-900' : 'text-gray-500'}`}>
                {step.label}
              </div>
              <div className="text-xs text-gray-500">{step.description}</div>

              {idx < steps.length - 1 && (
                <div
                  className={`absolute top-5 left-1/2 w-full h-0.5 ${
                    idx < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                  style={{ marginLeft: '1.25rem' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        {renderStep()}
      </div>

      <div className="flex justify-between gap-4">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={20} />
          Previous
        </button>

        {currentStep < steps.length - 1 ? (
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight size={20} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Get My Quote
          </button>
        )}
      </div>
    </div>
  );
}
