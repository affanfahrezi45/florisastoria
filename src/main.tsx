/**
 * @file main.tsx
 * Titik Masuk Utama Aplikasi FlorisaStoria
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/main.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Elemen root (#root) tidak ditemukan di dalam dokumen HTML.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

