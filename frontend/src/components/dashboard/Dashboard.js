import React from 'react';
import { useTranslation } from 'react-i18next';
import './Dashboard.css';

export default function Dashboard({ onNavigate }) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/212600112233?text=' +
        encodeURIComponent(
          'Salam Ahmed, rappel amical pour le crédit de 850 DH chez OptimStock.'
        ),
      '_blank'
    );
  };

  return (
    <div className="dashboard-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="dashboard-header">
        <div>
          <p className="dashboard-greeting">
            {isRTL ? 'مرحباً، حسن' : 'Bonjour, Hassan'}
          </p>
          <h3>{isRTL ? 'محل درب عمر' : 'Magasin Derb-Omar'}</h3>
        </div>
        <div className="dashboard-avatar">H</div>
      </div>

      <div className="profit-card">
        <p className="profit-label">
          {isRTL ? 'اليوم ربحتي' : "Aujourd'hui tu gagnes"}
        </p>
        <h2 className="profit-amount">4 250 DH</h2>
        <span className="profit-badge">
          {isRTL ? '+12% مقارنة بالبارح' : '+12% par rapport à hier'}
        </span>

        <div className="stats-row">
          <div className="stat-box">
            <span>{isRTL ? 'المبيعات' : 'Ventes'}</span>
            <strong>12 800 DH</strong>
          </div>
          <div className="stat-box">
            <span>{isRTL ? 'المصاريف' : 'Dépenses'}</span>
            <strong>320 DH</strong>
          </div>
          <div className="stat-box">
            <span>{isRTL ? 'السلف' : 'Crédit'}</span>
            <strong>1 750 DH</strong>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h4>{isRTL ? 'تنبيهات' : 'Alertes'}</h4>
        <div className="alert-card">
          <div className="alert-item">
            <span className="alert-icon">⚠️</span>
            <div>
              <strong>
                {isRTL ? '3 منتجات سالاو من السطوك' : '3 produits en rupture'}
              </strong>
              <p>
                {isRTL
                  ? 'سطوك ناقص - خاصك تعمر'
                  : 'Stock critique - à réapprovisionner'}
              </p>
            </div>
          </div>
          <div className="alert-item">
            <span className="alert-icon">🕒</span>
            <div>
              <strong>
                {isRTL
                  ? '2 منتجات قراب يساليو'
                  : '2 produits expirent bientôt'}
              </strong>
              <p>
                {isRTL ? 'قل من 5 أيام' : 'DLC dans moins de 5 jours'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-title-row">
          <h4>{isRTL ? 'السلف اللي كيتسنا' : 'Crédits en attente'}</h4>
          <button
            type="button"
            className="see-all-btn"
            onClick={() => onNavigate && onNavigate('credit')}
          >
            {isRTL ? 'شوف الكل' : 'Voir tout >'}
          </button>
        </div>

        <div className="credit-preview-card">
          <div className="credit-preview-left">
            <div className="credit-mini-avatar">A</div>
            <div>
              <strong>
                {isRTL ? 'أحمد كيسالك' : 'Ahmed kayssalek'}
              </strong>
              <p>
                {isRTL ? '850 درهم • هادي 7 أيام' : '850 DH • il y a 7 jours'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn-whatsapp-mini"
            onClick={handleWhatsApp}
          >
            {isRTL ? 'فكّرو واتساب' : 'Rappeler WhatsApp'}
          </button>
        </div>
      </div>
    </div>
  );
}