import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Daman.css';

const HISTORY_GIVEN = [
  { id: 1, title: 'Daman donné', item: 'Machine à laver', date: '12 Déc 2024' },
  { id: 2, title: 'Daman donné', item: 'Frigo LG', date: '08 Déc 2024' },
  { id: 3, title: 'Daman donné', item: 'Micro-ondes', date: '02 Déc 2024' },
];

const HISTORY_RECEIVED = [
  { id: 1, title: 'Daman reçu', item: 'iPhone 13 Pro', date: '14 Déc 2024' },
  { id: 2, title: 'Daman reçu', item: 'PC Portable Dell', date: '10 Déc 2024' },
  { id: 3, title: 'Daman reçu', item: 'Climatiseur Samsung', date: '05 Déc 2024' },
];

export default function DamanForm() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [tab, setTab] = useState('given');
  const [showQr, setShowQr] = useState(false);

  const currentHistory = tab === 'given' ? HISTORY_GIVEN : HISTORY_RECEIVED;
  const currentProduct =
    tab === 'given'
      ? { name: 'TV Samsung', client: 'Client Youssef', icon: '📺' }
      : { name: 'PC Portable HP', client: 'Client Samir', icon: '💻' };

  return (
    <div className="daman-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="daman-header">
        <h2>{t('daman.title')}</h2>
      </div>

      <div className="daman-tabs">
        <button
          type="button"
          className={tab === 'given' ? 'daman-tab active' : 'daman-tab'}
          onClick={() => setTab('given')}
        >
          {t('daman.given')}
        </button>
        <button
          type="button"
          className={tab === 'received' ? 'daman-tab active' : 'daman-tab'}
          onClick={() => setTab('received')}
        >
          {t('daman.received')}
        </button>
      </div>

      <div className="daman-main-card">
        <div className="daman-product-row">
          <div className="daman-icon-box">{currentProduct.icon}</div>
          <div>
            <h3>{currentProduct.name}</h3>
            <p>{currentProduct.client}</p>
          </div>
        </div>

        <p className="daman-return">{t('daman.returnBefore')}</p>
        <div className="daman-days-badge">
          ⚠️ {t('daman.daysLeft')}
        </div>
      </div>

      <button
        type="button"
        className="btn-daman-qr"
        onClick={() => setShowQr(true)}
      >
        🧾 {t('daman.generateQr')}
      </button>

      <div className="daman-history">
        <h4>
          {t('daman.history')} ({tab === 'given' ? t('daman.given') : t('daman.received')})
        </h4>
        {currentHistory.map((entry) => (
          <div key={entry.id} className="history-card">
            <div className="history-left">
              <span className="history-check">✔</span>
              <div className="history-text">
                <strong>{entry.title}</strong>
                <p>{entry.item}</p>
              </div>
            </div>
            <span className="history-date">{entry.date}</span>
          </div>
        ))}
      </div>

      {showQr && (
        <div className="modal-overlay" onClick={() => setShowQr(false)}>
          <div
            className="modal-card printable-receipt"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ textAlign: 'center', color: '#0a4d3c', marginBottom: '6px' }}>
              Reçu Daman — OptimStock
            </h3>
            <p style={{ textAlign: 'center', fontSize: '11px', color: '#64748b' }}>
              {tab === 'given' ? 'Daman Donné' : 'Daman Reçu'}
            </p>
            <div style={{ textAlign: 'center', margin: '12px 0' }}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
                  `OptimStock Daman | ${tab === 'given' ? 'Donné' : 'Reçu'} | ${currentProduct.name} | ${currentProduct.client}`
                )}`}
                alt="QR Code Daman"
                style={{ width: '140px', height: '140px', borderRadius: '8px' }}
              />
            </div>
            <div
              style={{
                background: '#f8fafc',
                padding: '10px',
                borderRadius: '10px',
                fontSize: '12px',
                marginBottom: '12px',
              }}
            >
              <p><strong>Produit :</strong> {currentProduct.name}</p>
              <p><strong>Client :</strong> {currentProduct.client}</p>
              <p><strong>Échéance :</strong> {t('daman.returnBefore')}</p>
            </div>
            <div className="modal-actions no-print">
              <button
                type="button"
                className="btn-primary"
                onClick={() => window.print()}
              >
                Imprimer / PDF
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setShowQr(false)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}