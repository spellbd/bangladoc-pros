
import React from 'react';
import { useApp } from '@/context/AppContext';
import { X, Check, ThumbsDown } from 'lucide-react';

const SpellCheckerPanel: React.FC = () => {
  const { spellingErrors, replaceWord, ignoreWord, isLoading } = useApp();

  if (isLoading) {
    return <div className="text-center text-gray-500">Loading spelling issues...</div>;
  }
  
  if (spellingErrors.length === 0) {
    return (
      <div className="text-center p-8 bg-green-50 border-2 border-dashed border-green-200 rounded-lg">
        <Check className="mx-auto h-12 w-12 text-green-500" />
        <h3 className="mt-2 text-lg font-medium text-green-800">No Spelling Errors Found</h3>
        <p className="mt-1 text-sm text-green-600">The document looks perfect spelling-wise!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Spelling Suggestions ({spellingErrors.length})</h2>
      <ul className="space-y-3">
        {spellingErrors.map((error) => (
          <li key={error.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="mb-3">
              <p className="text-sm text-gray-500 italic">"...{error.context}..."</p>
              <p className="mt-1">
                Found: <span className="font-bold text-red-600">{error.word}</span>
              </p>
            </div>
            {error.suggestions.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Suggestions:</p>
                <div className="flex flex-wrap gap-2">
                  {error.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => replaceWord(error.id, suggestion)}
                      className="px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full hover:bg-primary-200 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No suggestions available.</p>
            )}
             <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                <button
                    onClick={() => ignoreWord(error.word)}
                    className="flex items-center text-xs text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <ThumbsDown className="mr-1 h-3 w-3" />
                    Ignore
                </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpellCheckerPanel;
