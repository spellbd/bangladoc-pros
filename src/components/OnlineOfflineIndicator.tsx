
import React from 'react';
import { useApp } from '@/context/AppContext';
import { Wifi, WifiOff } from 'lucide-react';

const OnlineOfflineIndicator: React.FC = () => {
  const { isOnline } = useApp();

  return (
    <div
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
        isOnline ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
      }`}
    >
      {isOnline ? (
        <Wifi className="mr-2 h-4 w-4" />
      ) : (
        <WifiOff className="mr-2 h-4 w-4" />
      )}
      {isOnline ? 'Online Mode' : 'Offline Mode'}
    </div>
  );
};

export default OnlineOfflineIndicator;
