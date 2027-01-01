import '../src/styles/reset.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/tokens.css';
import '../src/styles/components.css';
import '../src/styles/extended.css';
import '../src/styles/calendar.css';
import '../src/styles/motion.css';
import { ConfirmProvider, ToastProvider } from '../src';
import './demo.css';
import App from './App';
import { AppearanceProvider } from './examples/use-theme/basic';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <ConfirmProvider>
        <AppearanceProvider>
          <App />
        </AppearanceProvider>
      </ConfirmProvider>
    </ToastProvider>
  </StrictMode>,
);
