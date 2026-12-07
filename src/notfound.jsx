import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import NotFound from './components/legal/NotFound.jsx';
import { SiteProvider } from './site/SiteProvider';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider>
      <NotFound />
    </SiteProvider>
  </StrictMode>
);
