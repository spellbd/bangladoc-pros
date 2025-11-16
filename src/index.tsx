import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// This file is primarily for standalone development and testing in a browser.
// The add-in's actual entry point is main.ts which uses Office.onReady().

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
