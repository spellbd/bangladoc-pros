
import React from 'react';
import { db } from '@/offline/db';
import { Trash2, FileText } from 'lucide-react';

const SettingsPanel: React.FC = () => {
  const handleClearData = async () => {
    const confirmation = window.confirm("Are you sure you want to clear all learned corrections and ignored words? This action cannot be undone.");
    if (confirmation) {
      await db.clearData();
      alert("All offline data has been cleared.");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-gray-800">Settings</h2>
      
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 className="font-medium text-gray-900">Offline Data</h3>
        <p className="text-sm text-gray-500 mt-1 mb-4">
          BanglaDoc Pro learns from your corrections to provide better suggestions when you're offline. You can clear this learned data at any time.
        </p>
        <button
          onClick={handleClearData}
          className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Learned Data
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 className="font-medium text-gray-900">Legal & Support</h3>
        <div className="mt-4 space-y-2">
          <a href="/PRIVACY.md" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary hover:underline">
            <FileText className="mr-2 h-4 w-4" /> Privacy Policy
          </a>
          <a href="/TERMS.md" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary hover:underline">
            <FileText className="mr-2 h-4 w-4" /> Terms of Service
          </a>
           <a href="/SUPPORT.md" target="_blank" rel="noopener noreferrer" className="flex items-center text-primary hover:underline">
            <FileText className="mr-2 h-4 w-4" /> Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
