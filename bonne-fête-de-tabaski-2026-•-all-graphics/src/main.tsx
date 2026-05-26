// Global safeguard to defend against environments/sandboxes where canvas.getBoundingClientRect is missing
if (typeof window !== 'undefined') {
  // Ensure Object.prototype has a safe fallback for getBoundingClientRect
  // This catches any mock object, partial element, or canvas wrapper used by third-party libraries
  try {
    if (!('getBoundingClientRect' in Object.prototype)) {
      Object.defineProperty(Object.prototype, 'getBoundingClientRect', {
        value: function () {
          return {
            width: this.width || window.innerWidth || 800,
            height: this.height || window.innerHeight || 600,
            top: 0,
            left: 0,
            bottom: window.innerHeight || 600,
            right: window.innerWidth || 800,
            x: 0,
            y: 0,
            toJSON: () => {}
          };
        },
        writable: true,
        configurable: true
      });
    }
  } catch (e) {
    console.error('Failed to patch Object.prototype.getBoundingClientRect', e);
  }

  if (typeof HTMLCanvasElement !== 'undefined' && typeof HTMLCanvasElement.prototype.getBoundingClientRect !== 'function') {
    HTMLCanvasElement.prototype.getBoundingClientRect = function () {
      return {
        width: this.width || 800,
        height: this.height || 600,
        top: 0, left: 0, bottom: 0, right: 0, x: 0, y: 0,
        toJSON: () => {}
      };
    };
  }
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
