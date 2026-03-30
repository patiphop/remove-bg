import { downloadImage, cleanupObjectURL } from '../utils/imageUtils';

interface ProcessedDisplayProps {
  processedUrl: string;
  originalFilename?: string;
}

export default function ProcessedDisplay({
  processedUrl,
  originalFilename = 'image'
}: ProcessedDisplayProps) {
  const handleDownload = () => {
    const filename = `${originalFilename.split('.')[0]}-no-bg.png`;
    downloadImage(processedUrl, filename);
  };

  return (
    <div className="mt-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Checkerboard pattern to show transparency */}
        <div className="relative">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(45deg, #ccc 25%, transparent 25%),
                linear-gradient(-45deg, #ccc 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #ccc 75%),
                linear-gradient(-45deg, transparent 75%, #ccc 75%)
              `,
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
            }}
          />
          <img
            src={processedUrl}
            alt="Background removed"
            className="relative w-full h-auto max-h-96 object-contain"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-4">
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors shadow-lg"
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
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download PNG
        </button>
      </div>

      <p className="mt-2 text-sm text-gray-600 text-center">
        Background has been removed. Download as PNG with transparency.
      </p>
    </div>
  );
}
