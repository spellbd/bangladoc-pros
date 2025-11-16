// Fix: Corrected the TypeScript reference for Office Add-in types to "office-js". This resolves errors for undefined 'Office' objects.
/// <reference types="office-js" />
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/* global Office, document */

Office.onReady((info) => {
  if (info.host === Office.HostType.Word) {
    const rootElement = document.getElementById('root');
    if (!rootElement) {
      throw new Error("Could not find root element to mount to");
    }

    const root = ReactDOM.createRoot(rootElement);
    // Fix: Replace JSX with React.createElement to be compatible with a .ts file extension.
    root.render(
      React.createElement(React.StrictMode, null, React.createElement(App))
    );
  }
});