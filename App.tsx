
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { Controls } from './components/Controls';
import { ImageDisplay } from './components/ImageDisplay';
import { ErrorMessage } from './components/ErrorMessage';
import { editImageWithGemini } from './services/geminiService';
import { EditedImageResult } from './types';

function App() {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [editedImageResult, setEditedImageResult] = useState<EditedImageResult>({ imageUrl: null, text: null });
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clearState = useCallback(() => {
    setOriginalImageFile(null);
    setOriginalImagePreview(null);
    setEditedImageResult({ imageUrl: null, text: null });
    setPrompt('');
    setIsLoading(false);
    setError(null);
    // Revoke previous object URL to prevent memory leaks
    if (originalImagePreview) {
        URL.revokeObjectURL(originalImagePreview);
    }
  }, [originalImagePreview]);
  
  const handleImageSelect = useCallback((file: File) => {
    clearState();
    setOriginalImageFile(file);
    setOriginalImagePreview(URL.createObjectURL(file));
  }, [clearState]);

  const handleSubmit = async () => {
    if (!originalImageFile || !prompt) {
      setError("Please select an image and enter a prompt.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImageResult({ imageUrl: null, text: null });

    try {
      const result = await editImageWithGemini(originalImageFile, prompt);
      setEditedImageResult(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 dark:bg-base-dark text-base-content dark:text-base-dark-content">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-base-100 dark:bg-base-dark-200 p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-bold mb-4">1. Upload Image</h2>
              <div className="aspect-square">
                 <ImageUploader onImageSelect={handleImageSelect} imagePreview={originalImagePreview}/>
              </div>
            </div>
            <div className="bg-base-100 dark:bg-base-dark-200 p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-bold mb-4">2. Edit Instructions</h2>
              <Controls
                prompt={prompt}
                onPromptChange={setPrompt}
                onSubmit={handleSubmit}
                onClear={clearState}
                isLoading={isLoading}
                hasImage={!!originalImageFile}
              />
            </div>
             {error && (
                <ErrorMessage message={error} onClear={() => setError(null)} />
              )}
          </div>

          {/* Right Column: Image Display */}
          <div className="lg:col-span-3">
             <div className="bg-base-100 dark:bg-base-dark-200 p-6 rounded-xl shadow-md sticky top-24">
               <h2 className="text-xl font-bold mb-4">3. View Result</h2>
                <ImageDisplay
                  originalImage={originalImagePreview}
                  editedImage={editedImageResult.imageUrl}
                  aiText={editedImageResult.text}
                  isLoading={isLoading}
                />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
