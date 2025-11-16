
import React from 'react';
import { useApp } from '@/context/AppContext';
import { Check, Wand2 } from 'lucide-react';

const StructuralPanel: React.FC = () => {
  const { structuralIssues, executeFix, isLoading } = useApp();
  
  if (isLoading) {
    return <div className="text-center text-gray-500">Loading structural issues...</div>;
  }

  if (structuralIssues.length === 0) {
    return (
      <div className="text-center p-8 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg">
        <Check className="mx-auto h-12 w-12 text-blue-500" />
        <h3 className="mt-2 text-lg font-medium text-blue-800">Great Structure!</h3>
        <p className="mt-1 text-sm text-blue-600">No formatting or structural issues were found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Structural Improvements ({structuralIssues.length})</h2>
      <ul className="space-y-3">
        {structuralIssues.map((issue) => (
          <li key={issue.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-800">{issue.description}</p>
              <p className="text-sm text-gray-500">{issue.details}</p>
            </div>
            <button
              onClick={() => executeFix(issue.id)}
              className="flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
              aria-label={`Fix ${issue.description}`}
            >
              <Wand2 className="mr-2 h-4 w-4" />
              Fix
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StructuralPanel;
