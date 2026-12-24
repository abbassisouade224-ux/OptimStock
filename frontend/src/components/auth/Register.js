import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Register.css';

export default function Register({ onRegister, onSwitchToLogin }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [storeName, setStoreName] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Derb-Omar, Casablanca');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!storeName.trim() || !fullName.trim() || !phone.trim() || !city.trim()) {
      setError(t('register.error'));
      return;
    }
    setError('');
    onRegister({ storeName, fullName, phone, city });
  };

  return (
    <div className="register-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="register-header">
        <button
          type="button"
          className="register-back-btn"
          onClick={onSwitchToLogin}
          aria-label="Retour"
        >
          {isRTL ? '→' : '←'}
        </button>
        <h3>{t('register.headerTitle')}</h3>
      </div>

      <div className="register-intro">
        <h2>{t('register.title')}</h2>
        <p>{t('register.subtitle')}</p>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t('register.storeName')}</label>
          <div className="input-with-icon">
            <input
              type="text"
              placeholder={t('register.storePlaceholder')}
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
            />
            <span className="input-icon">🏪</span>
          </div>
        </div>

        <div className="form-group">
          <label>{t('register.fullName')}</label>
          <div className="input-with-icon">
            <input
              type="text"
              placeholder={t('register.namePlaceholder')}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <span className="input-icon">👤</span>
          </div>
        </div>

        <div className="form-group">
          <label>{t('register.phone')}</label>
          <div className="input-with-icon">
            <input
              type="tel"
              placeholder={t('register.phonePlaceholder')}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <span className="input-icon">📞</span>
          </div>
        </div>

        <div className="form-group">
          <label>{t('register.city')}</label>
          <div className="input-with-icon">
            <input
              type="text"
              placeholder={t('register.cityPlaceholder')}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <span className="input-icon">📍</span>
          </div>
        </div>

        {error && <p className="register-error">{error}</p>}

        <button type="submit" className="btn-register-submit">
          {t('register.submit')}
        </button>
      </form>

      <div className="register-footer">
        <p>
          {t('register.alreadyAccount')}{' '}
          <button
            type="button"
            className="link-login"
            onClick={onSwitchToLogin}
          >
            {t('register.loginLink')}
          </button>
        </p>
        <span className="register-terms">{t('register.terms')}</span>
      </div>
    </div>
  );
}