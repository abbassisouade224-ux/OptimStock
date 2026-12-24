import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n';
import './styles/variables.global.rtl.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement(React.StrictMode, null, React.createElement(App))
);