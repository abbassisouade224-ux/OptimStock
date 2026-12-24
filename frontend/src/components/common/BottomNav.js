import React from 'react';
import { useTranslation } from 'react-i18next';
import './BottomNav.css';

export default function BottomNav({ activeTab, setActiveTab }) {
  const { t } = useTranslation();

  const tabs = [
    { id: 'accueil', label: t('nav.accueil'), icon: '🏠' },
    { id: 'stock', label: t('nav.stock'), icon: '📦' },
    { id: 'caisse', label: t('nav.caisse'), icon: '🧾' },
    { id: 'credit', label: t('nav.credit'), icon: '🤝' },
    { id: 'plus', label: t('nav.plus'), icon: '⋯' },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={activeTab === tab.id ? 'nav-item active' : 'nav-item'}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}