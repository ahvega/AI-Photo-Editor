
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => (
  <div className="absolute inset-0 bg-base-dark-200/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl z-10">
    <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-base-dark-content text-sm">{message}</p>
  </div>
);

const DownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);


interface ImageDisplayProps {
  label: string;
  imageUrl: string | null;
  isLoading?: boolean;
  loadingMessage?: string;
  aiText?: string | null;
  isDownloadable?: boolean;
}

const ImageCard: React.FC<ImageDisplayProps> = ({ label, imageUrl, isLoading = false, loadingMessage = "Generating...", aiText, isDownloadable = false }) => {
  const handleDownload = () => {
    if (imageUrl) {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `ai-edited-image-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };
    
  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg text-base-content dark:text-base-dark-content">{label}</h3>
        {isDownloadable && imageUrl && (
            <button 
              onClick={handleDownload}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-base-300 dark:hover:bg-base-dark-300 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              title="Download Image"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
        )}
      </div>
      <div className="aspect-square w-full bg-base-100 dark:bg-base-dark-200 rounded-xl flex items-center justify-center relative overflow-hidden shadow-inner">
        {isLoading && <Loader message={loadingMessage} />}
        {imageUrl ? (
          <img src={imageUrl} alt={label} className="w-full h-full object-contain" />
        ) : (
          !isLoading && <p className="text-gray-400 dark:text-gray-500 text-sm">Your image will appear here</p>
        )}
      </div>
       {aiText && (
            <div className="mt-3 p-3 bg-base-100 dark:bg-base-dark-200 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-300 italic">{aiText}</p>
            </div>
        )}
    </div>
  );
};


interface ImageDisplayContainerProps {
  originalImage: string | null;
  editedImage: string | null;
  isLoading: boolean;
  aiText: string | null;
}

export const ImageDisplay: React.FC<ImageDisplayContainerProps> = ({ originalImage, editedImage, isLoading, aiText }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
      <ImageCard label="Original" imageUrl={originalImage} />
      <ImageCard label="Edited" imageUrl={editedImage} isLoading={isLoading} aiText={aiText} isDownloadable={true} />
    </div>
  );
};
