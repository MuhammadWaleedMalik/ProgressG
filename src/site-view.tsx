'use client';
import { StrictMode } from 'react';
import App from './App';
import { BrowserRouter } from "react-router-dom";
import './index.css';
export default function SiteView() {
  return <div id="root"><StrictMode>

<BrowserRouter >
  <App />
</BrowserRouter>

    
  </StrictMode></div>;
}
