import { ModelType } from '../types';

interface ModelSelectorProps {
  selected: ModelType;
  onChange: (model: ModelType) => void;
  disabled?: boolean;
}

const models = [
  {
    id: 'isnet' as const,
    name: 'Best Quality',
    description: 'Highest accuracy, larger download (80MB)',
    speed: 'Slow',
    quality: '⭐⭐⭐⭐⭐',
    recommended: false,
  },
  {
    id: 'isnet_fp16' as const,
    name: 'Balanced',
    description: 'Great quality & speed (40MB)',
    speed: 'Fast',
    quality: '⭐⭐⭐⭐',
    recommended: true,
  },
  {
    id: 'isnet_quint8' as const,
    name: 'Fastest',
    description: 'Quick processing, small download (20MB)',
    speed: 'Very Fast',
    quality: '⭐⭐⭐',
    recommended: false,
  },
];

export default function ModelSelector({
  selected,
  onChange,
  disabled,
}: ModelSelectorProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        AI Model Quality
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {models.map((model) => (
          <button
            key={model.id}
            onClick={() => onChange(model.id)}
            disabled={disabled}
            className={`
              relative p-4 rounded-lg border-2 text-left transition-all
              ${
                selected === model.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {model.recommended && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                Recommended
              </span>
            )}
            <div className="font-semibold text-gray-900 mb-1">
              {model.name}
            </div>
            <div className="text-xs text-gray-500 mb-2">
              {model.description}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">
                <span className="font-medium">Speed:</span> {model.speed}
              </span>
              <span className="text-gray-600">{model.quality}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
