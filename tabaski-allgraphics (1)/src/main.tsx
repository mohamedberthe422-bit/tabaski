// Global safeguard to defend against environments/sandboxes where canvas.getBoundingClientRect is missing
if (typeof window !== 'undefined') {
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
  
  // Also safeguard document.createElement('canvas') for virtual/mock elements in sandboxes
  const originalCreateElement = document.createElement;
  document.createElement = function (tagName: string, options?: ElementCreationOptions) {
    const el = originalCreateElement.call(document, tagName, options);
    if (el && tagName.toLowerCase() === 'canvas') {
      if (typeof el.getBoundingClientRect !== 'function') {
        el.getBoundingClientRect = function () {
          return {
            width: (el as any).width || 800,
            height: (el as any).height || 600,
            top: 0, left: 0, bottom: 0, right: 0, x: 0, y: 0,
            toJSON: () => {}
          };
        };
      }
    }
    return el;
  };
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
