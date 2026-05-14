import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { MarketingLanding } from './MarketingLanding';
import './index.css';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const RootComponent = pathname === '/chat' ? App : MarketingLanding;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RootComponent />
  </React.StrictMode>,
);
