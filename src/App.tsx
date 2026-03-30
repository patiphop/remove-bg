import { useState, useCallback, useEffect } from 'react';
import { removeBackground } from '@imgly/background-removal';
import ImageUploader from './components/ImageUploader';
import ImagePreview from './components/ImagePreview';
import ProcessedDisplay from './components/ProcessedDisplay';
import ProgressBar from './components/ProgressBar';
import ErrorMessage from './components/ErrorMessage';
import ModelSelector from './components/ModelSelector';
import { ModelType } from './types';
import {
  validateImageFile,
  cleanupObjectURL,
  fileToDataURL,
} from './utils/imageUtils';

type ProcessingStage = 'idle' | 'downloading' | 'processing' | 'complete';

function App() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<ProcessingStage>('idle');
  const [selectedModel, setSelectedModel] = useState<ModelType>('isnet_fp16');

  // Cleanup object URLs when component unmounts or images change
  useEffect(() => {
    return () => {
      if (originalImageUrl) {
        cleanupObjectURL(originalImageUrl);
      }
      if (processedImageUrl) {
        cleanupObjectURL(processedImageUrl);
      }
    };
  }, []);

  const handleImageSelect = useCallback(async (file: File) => {
    // Validate file
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return;
    }

    // Clear previous results
    setError(null);
    setProcessedImageUrl(null);
    setProgress(0);
    setStage('idle');

    // Create preview URL
    try {
      const dataUrl = await fileToDataURL(file);
      setOriginalImage(file);
      setOriginalImageUrl(dataUrl);
    } catch (err) {
      setError('Failed to read image file');
      console.error(err);
    }
  }, []);

  const handleRemoveImage = useCallback(() => {
    if (originalImageUrl) {
      cleanupObjectURL(originalImageUrl);
    }
    if (processedImageUrl) {
      cleanupObjectURL(processedImageUrl);
    }
    setOriginalImage(null);
    setOriginalImageUrl(null);
    setProcessedImageUrl(null);
    setError(null);
    setProgress(0);
    setStage('idle');
  }, [originalImageUrl, processedImageUrl]);

  const handleRemoveBackground = useCallback(async () => {
    if (!originalImage || !originalImageUrl) {
      setError('Please select an image first');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProgress(0);
    setStage('downloading');

    try {
      const config = {
        device: 'gpu' as const,
        model: selectedModel,
        output: {
          format: 'image/png' as const,
          quality: 0.8,
          type: 'foreground' as const,
        },
        progress: (key: string, current: number, total: number) => {
          const percentage = Math.round((current / total) * 100);
          setProgress(percentage);

          // Update stage based on progress
          if (percentage < 100 && key.includes('model')) {
            setStage('downloading');
          } else if (percentage === 100) {
            setStage('processing');
          }
        },
      };

      // Remove background
      const blob = await removeBackground(originalImageUrl, config);

      // Create URL for processed image
      const url = URL.createObjectURL(blob);
      setProcessedImageUrl(url);
      setStage('complete');
      setProgress(100);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to remove background';
      setError(errorMessage);
      console.error('Background removal error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [originalImage, originalImageUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Background Remover
          </h1>
          <p className="text-lg text-gray-600">
            Remove image backgrounds instantly in your browser
          </p>
          <p className="text-sm text-gray-500 mt-2">
            100% private • No server upload • Works offline
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <ErrorMessage
            message={error}
            onDismiss={() => setError(null)}
          />
        )}

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          {!originalImage ? (
            <>
              <ModelSelector
                selected={selectedModel}
                onChange={setSelectedModel}
                disabled={isProcessing}
              />

              <ImageUploader
                onImageSelect={handleImageSelect}
                disabled={isProcessing}
              />

              {/* Info Box */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">
                  How it works
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Upload an image (JPG, PNG, WebP, GIF)</li>
                  <li>
                    • First use: Downloads AI model (20-80MB depending on quality) - one-time only
                  </li>
                  <li>• Background is removed in your browser</li>
                  <li>• Download the result as a PNG with transparency</li>
                </ul>
              </div>
            </>
          ) : (
            <div>
              {/* Original Image */}
              <ImagePreview
                imageUrl={originalImageUrl!}
                onRemove={handleRemoveImage}
              />

              {/* Progress Bar */}
              {isProcessing && (
                <div className="mt-6">
                  <ProgressBar
                    progress={progress}
                    message={
                      stage === 'downloading'
                        ? 'Downloading AI model (first time only)...'
                        : 'Removing background...'
                    }
                  />
                </div>
              )}

              {/* Action Buttons */}
              {!isProcessing && !processedImageUrl && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={handleRemoveBackground}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      />
                    </svg>
                    Remove Background
                  </button>
                </div>
              )}

              {/* Processed Image */}
              {processedImageUrl && (
                <ProcessedDisplay
                  processedUrl={processedImageUrl}
                  originalFilename={originalImage.name}
                />
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            Powered by{' '}
            <a
              href="https://github.com/patiphop"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700"
            >
              Patiphop Ungudchuak
            </a>{' '}
            • Runs entirely in your browser
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
