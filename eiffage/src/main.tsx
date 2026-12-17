import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from '@primereact/ui/config';
import './index.css'
import App from './App.tsx'
import aura from '@primeuix/themes/aura';
import './i18n';
import { AuthProvider } from './core/auth/AuthProvider';

const primereact = {
  theme: {
    preset: aura
  },
  license: import.meta.env.VITE_PRIMEUI_LICENSE
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider {...primereact}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
