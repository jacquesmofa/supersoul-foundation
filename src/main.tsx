import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/prata/latin-400.css';
import '@fontsource-variable/outfit/index.css';
import '@fontsource/parisienne/latin-400.css';
import 'remixicon/fonts/remixicon.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
