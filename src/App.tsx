import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Dashboard from './components/Dashboard';
import SpellCheckerPanel from './components/SpellCheckerPanel';
import StructuralPanel from './components/StructuralPanel';
import SettingsPanel from './components/SettingsPanel';
import NotificationToast from './components/NotificationToast';
import { FileText, SlidersHorizontal, Settings, Home } from 'lucide-react';

type View = 'dashboard' | 'spell' | 'structure' | 'settings';

const AppContent: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const { notification, hideNotification } = useApp();

  const renderView = () => {
    switch (activeView) {
      case 'spell':
        return <SpellCheckerPanel />;
      case 'structure':
        return <StructuralPanel />;
      case 'settings':
        return <SettingsPanel />;
      case 'dashboard':
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };

  const NavButton = ({ view, icon: Icon, label }: { view: View, icon: React.ElementType, label: string }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex-1 flex flex-col items-center justify-center p-2 text-xs rounded-md transition-colors ${activeView === view ? 'bg-primary-100 text-primary-700' : 'text-gray-500 hover:bg-gray-100'}`}
      aria-current={activeView === view ? 'page' : undefined}
    >
      <Icon className="h-5 w-5 mb-1" />
      <span>{label}</span>
    </button>
  );
  
  return (
    <div className="flex flex-col h-screen font-sans">
      <header className="p-4 bg-white border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-800">BanglaDoc Pro</h1>
      </header>
      
      <main className="flex-1 overflow-y-auto bg-gray-50 p-4">
        {renderView()}
      </main>
      
      <footer className="bg-white border-t border-gray-200 p-2">
        <nav className="flex items-center justify-around">
          <NavButton view="dashboard" icon={Home} label="Home" />
          <NavButton view="spell" icon={FileText} label="Spelling" />
          <NavButton view="structure" icon={SlidersHorizontal} label="Structure" />
          <NavButton view="settings" icon={Settings} label="Settings" />
        </nav>
      </footer>

      {notification && <NotificationToast notification={notification} onDismiss={hideNotification} />}
    </div>
  );
};


const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App;
