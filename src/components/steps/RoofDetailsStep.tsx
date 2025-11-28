import { RoofPitch } from '../../types/roofing';

interface Props {
  formData: any;
  setFormData: (data: any) => void;
  pitches: RoofPitch[];
}

export default function RoofDetailsStep({ formData, setFormData, pitches }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Roof Details</h2>
      <p className="text-gray-600 mb-6">Tell us about your roof configuration</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Roof Pitch (Slope)
          </label>
          <div className="grid grid-cols-1 gap-3">
            {pitches.map((pitch) => (
              <button
                key={pitch.id}
                onClick={() => setFormData({ ...formData, roofPitchId: pitch.id })}
                className={`p-4 rounded-lg text-left border-2 transition-colors ${
                  formData.roofPitchId === pitch.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-gray-900">{pitch.pitch_display}</div>
                <div className="text-sm text-gray-600">{pitch.description}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Complexity: {pitch.complexity_level}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Roof Complexity
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['simple', 'moderate', 'high'].map((complexity) => (
              <button
                key={complexity}
                onClick={() => setFormData({ ...formData, roofComplexity: complexity })}
                className={`p-3 rounded-lg font-medium capitalize transition-colors ${
                  formData.roofComplexity === complexity
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {complexity === 'simple' && 'Simple'}
                {complexity === 'moderate' && 'Moderate'}
                {complexity === 'high' && 'Complex'}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Simple: rectangular roof. Moderate: a few valleys/dormers. Complex: multiple valleys, turrets, skylights.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">What's Your Roof Pitch?</h3>
          <p className="text-sm text-gray-700">
            Pitch is the slope of your roof. To estimate: measure up 12 inches horizontally, then measure vertically to the roof surface. That vertical measurement is your pitch (e.g., 6:12 means 6 inches of rise per 12 inches of run).
          </p>
        </div>
      </div>
    </div>
  );
}
