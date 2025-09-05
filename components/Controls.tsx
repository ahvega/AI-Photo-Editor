
import React from 'react';

interface ControlsProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onSubmit: () => void;
  onClear: () => void;
  isLoading: boolean;
  hasImage: boolean;
}

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
  </svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.144-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.057-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);


export const Controls: React.FC<ControlsProps> = ({ prompt, onPromptChange, onSubmit, onClear, isLoading, hasImage }) => {
  return (
    <div className="space-y-4">
      <label htmlFor="prompt" className="block text-sm font-medium text-base-content dark:text-base-dark-content">
        Describe your edit
      </label>
      <textarea
        id="prompt"
        rows={3}
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        disabled={!hasImage || isLoading}
        placeholder={hasImage ? "e.g., 'add a cute cat wearing a wizard hat next to the person'" : "Upload an image first"}
        className="w-full p-3 bg-base-100 dark:bg-base-dark-200 border border-base-300 dark:border-base-dark-300 rounded-lg shadow-sm focus:ring-brand-primary focus:border-brand-primary transition duration-150 ease-in-out placeholder-gray-400 dark:placeholder-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onSubmit}
          disabled={!hasImage || !prompt || isLoading}
          className="flex-1 inline-flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <SparklesIcon className="-ml-1 mr-2 h-5 w-5" />
          )}
          <span>{isLoading ? 'Generating...' : 'Generate'}</span>
        </button>
        <button
          onClick={onClear}
          disabled={isLoading}
          className="inline-flex items-center justify-center px-4 py-3 border border-base-300 dark:border-base-dark-300 text-base font-medium rounded-md shadow-sm text-base-content dark:text-base-dark-content bg-base-100 dark:bg-base-dark-200 hover:bg-base-200 dark:hover:bg-base-dark-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 disabled:opacity-50 transition-colors"
        >
          <TrashIcon className="-ml-1 mr-2 h-5 w-5" />
          <span>Clear All</span>
        </button>
      </div>
    </div>
  );
};
