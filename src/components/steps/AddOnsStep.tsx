interface Props {
  formData: any;
  setFormData: (data: any) => void;
}

export default function AddOnsStep({ formData, setFormData }: Props) {
  const toggleCheckbox = (field: string) => {
    setFormData({ ...formData, [field]: !formData[field] });
  };

  const incrementCounter = (field: string) => {
    setFormData({ ...formData, [field]: formData[field] + 1 });
  };

  const decrementCounter = (field: string) => {
    if (formData[field] > 0) {
      setFormData({ ...formData, [field]: formData[field] - 1 });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Special Features</h2>
      <p className="text-gray-600 mb-6">Tell us about any special roof features</p>

      <div className="space-y-6">
        <div className="border-b pb-6">
          <h3 className="font-medium text-gray-900 mb-4">Roof Features</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium text-gray-700">Skylights</label>
                <p className="text-sm text-gray-600">Number of skylights on your roof</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decrementCounter('skylightCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold">{formData.skylightCount}</span>
                <button
                  onClick={() => incrementCounter('skylightCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium text-gray-700">Chimneys</label>
                <p className="text-sm text-gray-600">Number of chimneys requiring flashing</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decrementCounter('chimneyCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold">{formData.chimneyCount}</span>
                <button
                  onClick={() => incrementCounter('chimneyCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium text-gray-700">Valleys</label>
                <p className="text-sm text-gray-600">Complex roof valleys</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decrementCounter('valleyCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold">{formData.valleyCount}</span>
                <button
                  onClick={() => incrementCounter('valleyCount')}
                  className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-b pb-6">
          <h3 className="font-medium text-gray-900 mb-4">Additional Options</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg">
              <input
                type="checkbox"
                checked={formData.includesTearoff}
                onChange={() => toggleCheckbox('includesTearoff')}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <div>
                <div className="font-medium text-gray-700">Remove Old Roof</div>
                <p className="text-sm text-gray-600">Tear off and dispose of existing roofing</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg">
              <input
                type="checkbox"
                checked={formData.includesPermits}
                onChange={() => toggleCheckbox('includesPermits')}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <div>
                <div className="font-medium text-gray-700">Include Permits</div>
                <p className="text-sm text-gray-600">Building permits and inspections</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg">
              <input
                type="checkbox"
                checked={formData.ventilationUpgrade}
                onChange={() => toggleCheckbox('ventilationUpgrade')}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <div>
                <div className="font-medium text-gray-700">Ventilation Upgrade</div>
                <p className="text-sm text-gray-600">Improved roof ventilation (recommended in Florida)</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg">
              <input
                type="checkbox"
                checked={formData.hurricaneRatedReq}
                onChange={() => toggleCheckbox('hurricaneRatedReq')}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <div>
                <div className="font-medium text-gray-700">Hurricane Rated Materials Required</div>
                <p className="text-sm text-gray-600">Enforce impact-resistant materials</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg">
              <input
                type="checkbox"
                checked={formData.insuranceClaimAssist}
                onChange={() => toggleCheckbox('insuranceClaimAssist')}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <div>
                <div className="font-medium text-gray-700">Insurance Claim Assistance</div>
                <p className="text-sm text-gray-600">Help with insurance claim documentation</p>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
