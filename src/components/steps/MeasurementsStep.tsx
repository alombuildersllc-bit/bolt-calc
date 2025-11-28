interface Props {
  formData: any;
  setFormData: (data: any) => void;
}

export default function MeasurementsStep({ formData, setFormData }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Roof Measurements</h2>
      <p className="text-gray-600 mb-6">Let's start with the basics about your roof size</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Roof Square Footage
            <span className="text-gray-500 text-xs ml-2">(100-50000 sq ft)</span>
          </label>
          <input
            type="number"
            min="100"
            max="50000"
            value={formData.roofSquareFootage}
            onChange={(e) =>
              setFormData({
                ...formData,
                roofSquareFootage: Math.max(100, Math.min(50000, Number(e.target.value))),
              })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 2500"
          />
          <p className="text-xs text-gray-500 mt-2">
            Not sure? Multiply length × width of your roof, then account for both sides if it's a pitched roof.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Stories
          </label>
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                onClick={() => setFormData({ ...formData, numStories: num })}
                className={`p-3 rounded-lg font-medium transition-colors ${
                  formData.numStories === num
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {num} {num === 1 ? 'Story' : 'Stories'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-2">How to Measure Your Roof</h3>
          <ol className="text-sm text-gray-700 space-y-1">
            <li>1. Measure length and width of each roof plane</li>
            <li>2. Multiply to get square footage per plane</li>
            <li>3. Add all planes together</li>
            <li>4. Or use Google Earth/Zillow for estimates</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
