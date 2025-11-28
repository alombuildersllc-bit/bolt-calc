import { RoofingMaterial } from '../../types/roofing';
import { Shield } from 'lucide-react';

interface Props {
  formData: any;
  setFormData: (data: any) => void;
  materials: RoofingMaterial[];
}

export default function MaterialSelectionStep({ formData, setFormData, materials }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Material</h2>
      <p className="text-gray-600 mb-6">Select the roofing material that best fits your needs and budget</p>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4">
          {materials.map((material) => (
            <button
              key={material.id}
              onClick={() => setFormData({ ...formData, materialId: material.id })}
              className={`p-4 rounded-lg text-left border-2 transition-colors ${
                formData.materialId === material.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{material.name}</h3>
                    {material.hurricane_rated && (
                      <div className="flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-0.5 rounded text-xs font-medium">
                        <Shield size={12} />
                        Hurricane Rated
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{material.description}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    Durability: {material.durability_years} years
                  </div>
                </div>
                <div className="text-right ml-4 whitespace-nowrap">
                  <div className="text-lg font-bold text-gray-900">
                    ${material.base_price_per_sqft.toFixed(2)}/sqft
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 rounded-lg p-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Budget-Friendly</h4>
            <p className="text-sm text-gray-600">Asphalt shingles offer great value and are the most common choice in Florida.</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Hurricane Protection</h4>
            <p className="text-sm text-gray-600">Metal and tile roofing are excellent for Florida's hurricane season and last longer.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
