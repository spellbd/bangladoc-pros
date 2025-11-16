
import React from 'react';
import { useApp } from '@/context/AppContext';
import OnlineOfflineIndicator from './OnlineOfflineIndicator';
import { Play, FileText, SlidersHorizontal } from 'lucide-react';

interface DashboardProps {
  setActiveView: (view: 'spell' | 'structure') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  const { runAnalysis, isLoading, spellingErrors, structuralIssues, clearResults } = useApp();

  const totalIssues = spellingErrors.length + structuralIssues.length;

  const handleRunAnalysis = async () => {
    await runAnalysis();
    if(spellingErrors.length > 0) {
      setActiveView('spell');
    } else if (structuralIssues.length > 0) {
      setActiveView('structure');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
      <OnlineOfflineIndicator />
      
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">Welcome to BanglaDoc Pro</h2>
        <p className="text-gray-600">Your assistant for perfect Bangla documents.</p>
      </div>
      
      <button
        onClick={handleRunAnalysis}
        disabled={isLoading}
        className="w-full max-w-xs flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : (
          <>
            <Play className="mr-2 h-5 w-5" />
            Check Document
          </>
        )}
      </button>

      {totalIssues > 0 && !isLoading && (
        <div className="w-full max-w-xs p-4 bg-white rounded-lg shadow-sm border border-gray-200 space-y-4">
          <h3 className="font-semibold text-gray-700">Analysis Complete!</h3>
          <div className="flex justify-around">
            <button onClick={() => setActiveView('spell')} className="flex flex-col items-center text-red-600 hover:text-red-800">
              <FileText className="h-6 w-6" />
              <span className="text-sm font-medium">{spellingErrors.length} Spelling</span>
            </button>
            <button onClick={() => setActiveView('structure')} className="flex flex-col items-center text-blue-600 hover:text-blue-800">
              <SlidersHorizontal className="h-6 w-6" />
              <span className="text-sm font-medium">{structuralIssues.length} Structure</span>
            </button>
          </div>
           <button onClick={clearResults} className="text-xs text-gray-500 hover:underline mt-2">
            Clear Results
          </button>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
