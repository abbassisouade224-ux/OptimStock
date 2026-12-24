import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './auth.css';

export default function Login({ onLogin, onSwitchToRegister }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="login-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="login-header">
        <h2>OptimStock</h2>
        <p>{isRTL ? 'مرحباً بيك من جديد' : 'Connecte-toi à ton magasin'}</p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{isRTL ? 'رقم الهاتف' : 'Téléphone'}</label>
          <input
            type="tel"
            placeholder="+212 6 00 00 00 00"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>{isRTL ? 'كلمة المرور' : 'Mot de passe'}</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-login-submit">
          {isRTL ? 'تسجيل الدخول' : 'Se connecter'}
        </button>
      </form>

      <div className="login-footer">
        <p>
          {isRTL ? 'مازال ما عندكش حساب؟' : 'Pas encore de compte ?'}{' '}
          <button
            type="button"
            className="link-register"
            onClick={onSwitchToRegister}
          >
            {isRTL ? 'صايب محل جديد' : 'Créer un magasin'}
          </button>
        </p>
      </div>
    </div>
  );
}