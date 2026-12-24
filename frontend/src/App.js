import React, { useState } from 'react';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import Stock from './components/stock/Stock';
import Caisse from './components/caisse/Caisse';
import CreditList from './components/credit/CreditList';
import DamanForm from './components/daman/DamanForm';
import ChatWindow from './components/omar/ChatWindow';
import BottomNav from './components/common/BottomNav';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState('login'); 
  const [activeTab, setActiveTab] = useState('accueil');
  const [showPlusMenu, setShowPlusMenu] = useState(false);

  if (!isLoggedIn) {
    if (authView === 'register') {
      return (
        <Register
          onRegister={() => setIsLoggedIn(true)}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
        onSwitchToRegister={() => setAuthView('register')}
      />
    );
  }

  const handleNavChange = (tab) => {
    if (tab === 'plus') {
      setShowPlusMenu(!showPlusMenu);
    } else {
      setActiveTab(tab);
      setShowPlusMenu(false);
    }
  };

  const openFromMenu = (page) => {
    setActiveTab(page);
    setShowPlusMenu(false);
  };

  return (
    <div className="mobile-container">
      {activeTab === 'accueil' && <Dashboard onNavigate={handleNavChange} />}
      {activeTab === 'stock' && <Stock />}
      {activeTab === 'caisse' && <Caisse />}
      {activeTab === 'credit' && <CreditList />}
      {activeTab === 'daman' && <DamanForm />}
      {activeTab === 'omar' && <ChatWindow />}

      {showPlusMenu && (
        <div
          className="plus-menu-overlay"
          onClick={() => setShowPlusMenu(false)}
        >
          <div
            className="plus-menu-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => openFromMenu('omar')}>
              🤖 Assistant Omar
            </button>
            <button type="button" onClick={() => openFromMenu('daman')}>
              🧾 Daman &amp; Caisse
            </button>
            <button type="button" onClick={() => openFromMenu('credit')}>
              🤝 Salaf / Crédit
            </button>
          </div>
        </div>
      )}

      <BottomNav
        activeTab={
          activeTab === 'daman' || activeTab === 'omar' ? 'plus' : activeTab
        }
        setActiveTab={handleNavChange}
      />
    </div>
  );
}