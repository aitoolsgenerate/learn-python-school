import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssSchoolApp } from './css-school/CssSchoolApp';
import './index.css';

createRoot(document.getElementById('css-school-root')!).render(
  <StrictMode>
    <CssSchoolApp />
  </StrictMode>
);
