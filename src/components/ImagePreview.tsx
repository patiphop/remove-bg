interface ImagePreviewProps {
  imageUrl: string;
  onRemove?: () => void;
}

export default function ImagePreview({ imageUrl, onRemove }: ImagePreviewProps) {
  return (
    <div className="relative">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img
          src={imageUrl}
          alt="Preview"
          className="w-full h-auto max-h-96 object-contain"
        />
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors shadow-lg"
          aria-label="Remove image"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      <div className="mt-2 text-center">
        <p className="text-sm text-gray-600">Original image</p>
      </div>
    </div>
  );
}
