import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource-variable/noto-sans-kr';
import './styles/site.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
);
