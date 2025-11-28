import { CheckCircle, FileText, Clock, AlertCircle } from 'lucide-react';
import { CalculationResult } from '../types/roofing';
import { formatCurrency } from '../utils/calculator';

interface QuoteResultsProps {
  result: CalculationResult;
  quoteNumber: string;
  roofSquareFootage: number;
  projectTimelineDays: number;
  onNewQuote: () => void;
}

export default function QuoteResults({
  result,
  quoteNumber,
  roofSquareFootage,
  projectTimelineDays,
  onNewQuote,
}: QuoteResultsProps) {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Quote Generated!</h1>
        <p className="text-gray-600 text-lg">Your personalized roofing estimate is ready</p>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-lg p-8 mb-8 border border-blue-200">
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <div className="text-gray-600 text-sm mb-1">Quote Number</div>
            <div className="text-3xl font-bold text-gray-900 font-mono">{quoteNumber}</div>
          </div>
          <div>
            <div className="text-gray-600 text-sm mb-1">Total Estimate</div>
            <div className="text-4xl font-bold text-blue-600">
              {formatCurrency(result.totalEstimate)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4">
            <div className="text-gray-600 text-xs mb-1">Roof Area</div>
            <div className="text-2xl font-bold text-gray-900">{roofSquareFootage.toLocaleString()}</div>
            <div className="text-gray-600 text-xs">sq ft</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-1 text-gray-600 text-xs mb-1">
              <Clock size={14} />
              Timeline
            </div>
            <div className="text-2xl font-bold text-gray-900">{projectTimelineDays}</div>
            <div className="text-gray-600 text-xs">business days</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-gray-600 text-xs mb-1">Per Sq Ft</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(result.totalEstimate / roofSquareFootage).toFixed(2)}
            </div>
            <div className="text-gray-600 text-xs">average</div>
          </div>
        </div>

        <div className="space-y-3 bg-white bg-opacity-60 rounded-lg p-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-700">Materials & Installation</span>
            <span className="font-semibold">{formatCurrency(result.materialCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-700">Labor</span>
            <span className="font-semibold">{formatCurrency(result.laborCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-700">Permits</span>
            <span className="font-semibold">{formatCurrency(result.permitCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-700">Disposal/Tearoff</span>
            <span className="font-semibold">{formatCurrency(result.disposalCost)}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-700">Additional Features</span>
            <span className="font-semibold">{formatCurrency(result.otherCosts)}</span>
          </div>
          <div className="flex justify-between items-center py-3 bg-blue-600 bg-opacity-10 px-4 rounded-lg border-t-2 border-blue-200 mt-4">
            <span className="font-bold text-gray-900">Total Estimate</span>
            <span className="text-2xl font-bold text-blue-600">{formatCurrency(result.totalEstimate)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <FileText className="text-blue-600 mt-1 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">About This Quote</h3>
              <p className="text-sm text-gray-700">
                This is a preliminary estimate based on the information you provided. A final quote requires an on-site inspection by one of our licensed contractors to assess roof condition, structural requirements, and any additional factors.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-orange-600 mt-1 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Florida Requirements</h3>
              <p className="text-sm text-gray-700">
                Florida building codes require impact-resistant roofing in many coastal areas. Our team will verify your specific requirements during the consultation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <h3 className="font-bold text-gray-900 mb-4">What Happens Next</h3>
        <ol className="space-y-3">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <span className="text-gray-700">We've received your quote request and will review it shortly</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <span className="text-gray-700">Our team will contact you within 24 hours to schedule a free on-site inspection</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <span className="text-gray-700">We'll provide a detailed, binding quote after assessment</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
            <span className="text-gray-700">Discuss financing options, timeline, and next steps</span>
          </li>
        </ol>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onNewQuote}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Get Another Quote
        </button>
        <button
          onClick={() => window.print()}
          className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Print Quote
        </button>
      </div>

      <div className="text-center mt-8 text-gray-600 text-sm">
        <p>Questions? Call us at <span className="font-bold text-gray-900">(305) 555-0123</span> or email support</p>
      </div>
    </div>
  );
}
