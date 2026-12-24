import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Caisse.css';

const PRODUCTS = [
  { id: 1, name: 'Huile', price: 25, icon: '🫗', code: '61110001' },
  { id: 2, name: 'Sucre', price: 14, icon: '🍚', code: '61110002' },
  { id: 3, name: 'Thé', price: 32, icon: '🍵', code: '61110003' },
  { id: 4, name: 'Lait', price: 12, icon: '🥛', code: '61110004' },
  { id: 5, name: 'Farine', price: 18, icon: '🌾', code: '61110005' },
  { id: 6, name: 'Café', price: 28, icon: '☕', code: '61110006' },
];

export default function Caisse() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [cart, setCart] = useState(PRODUCTS);
  const [payment, setPayment] = useState('cash');
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [scanCode, setScanCode] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastSale, setLastSale] = useState(null);

  const visibleProducts = showAllProducts ? PRODUCTS : PRODUCTS.slice(0, 4);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, idx) => idx !== indexToRemove));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = payment === 'family' ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handleScanAdd = (e) => {
    e.preventDefault();
    const found =
      PRODUCTS.find((p) => p.code === scanCode.trim()) || PRODUCTS[0];
    addToCart(found);
    setScanCode('');
    setShowScanner(false);
  };

  const handleValidate = () => {
    setLastSale({
      items: [...cart],
      subtotal,
      discount,
      total,
      payment,
      date: new Date().toLocaleString(),
    });
    setShowInvoice(true);
    setCart([]);
  };

  const paymentLabel =
    payment === 'cash'
      ? t('caisse.cash')
      : payment === 'credit'
      ? t('caisse.credit')
      : t('caisse.family');

  return (
    <div className="caisse-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="caisse-header">
        <div className="offline-pill">
          <span>⟳</span> {t('caisse.offline')}
        </div>
        <div className="caisse-title-row">
          <div>
            <h2>OptimStock</h2>
            <p>{t('caisse.subtitle')}</p>
          </div>
          <div className="caisse-avatar">👤</div>
        </div>
        <button
          type="button"
          className="btn-scan"
          onClick={() => setShowScanner(true)}
        >
          <span>║█║</span> {t('caisse.scan')}
        </button>
      </div>

      <div className="caisse-section">
        <div className="section-header">
          <h4 className="section-title">{t('caisse.products')}</h4>
          <button
            type="button"
            className="see-all-btn"
            onClick={() => setShowAllProducts(!showAllProducts)}
          >
            {showAllProducts ? 'Réduire ▲' : t('caisse.seeAll')}
          </button>
        </div>

        <div className="products-grid">
          {visibleProducts.map((p) => (
            <button
              key={p.id}
              type="button"
              className="product-tile"
              onClick={() => addToCart(p)}
            >
              <span className="product-icon">{p.icon}</span>
              <strong>{p.name}</strong>
              <span className="product-price">{p.price} DH</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cart-box">
        <span className="cart-icon">🧺</span>
        <div className="cart-details">
          <strong>
            {t('caisse.cart')} ({cart.length})
          </strong>
          {cart.length === 0 ? (
            <p>{t('caisse.empty')}</p>
          ) : (
            <>
              <p className="cart-total-line">
                {t('caisse.total')} : <strong>{total} DH</strong>
                {discount > 0 && ` (Remise -${discount} DH)`}
              </p>
              <div className="cart-items-chips">
                {cart.map((item, idx) => (
                  <span key={idx} className="cart-chip">
                    {item.name} {item.price}
                    <button
                      type="button"
                      className="chip-remove"
                      onClick={() => removeFromCart(idx)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="caisse-section">
        <h4 className="section-title">{t('caisse.payment')}</h4>
        <div className="payment-row">
          <button
            type="button"
            className={payment === 'cash' ? 'pay-btn active' : 'pay-btn'}
            onClick={() => setPayment('cash')}
          >
            {t('caisse.cash')}
          </button>
          <button
            type="button"
            className={payment === 'credit' ? 'pay-btn active' : 'pay-btn'}
            onClick={() => setPayment('credit')}
          >
            {t('caisse.credit')}
          </button>
          <button
            type="button"
            className={payment === 'family' ? 'pay-btn active' : 'pay-btn'}
            onClick={() => setPayment('family')}
          >
            {t('caisse.family')}
          </button>
        </div>

        <div className="payment-info">
          {payment === 'cash' && `Paiement immédiat : ${total} DH en espèces`}
          {payment === 'credit' &&
            `À enregistrer en Salaf (Crédit client) : ${total} DH`}
          {payment === 'family' &&
            `Remise -10% appliquée : -${discount} DH (Total : ${total} DH)`}
        </div>
      </div>

      <button
        type="button"
        className="btn-validate"
        onClick={handleValidate}
        disabled={cart.length === 0}
      >
        📄 {t('caisse.validate')}
      </button>

      {showScanner && (
        <div className="modal-overlay" onClick={() => setShowScanner(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Scanner Code-barres</h3>
            <div className="scanner-preview">
              <div className="scanner-line" />
              <p>Caméra prête (Mode simulation)</p>
            </div>
            <form onSubmit={handleScanAdd}>
              <input
                type="text"
                className="modal-input"
                placeholder="Ex: 61110001 (Huile), 61110002 (Sucre)"
                value={scanCode}
                onChange={(e) => setScanCode(e.target.value)}
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Ajouter au panier
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowScanner(false)}
                >
                  Fermer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showInvoice && lastSale && (
        <div className="modal-overlay" onClick={() => setShowInvoice(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>🧾 Facture OptimStock</h3>
            <p className="invoice-date">{lastSale.date}</p>
            <div className="invoice-items">
              {lastSale.items.map((item, idx) => (
                <div key={idx} className="invoice-row">
                  <span>{item.name}</span>
                  <span>{item.price} DH</span>
                </div>
              ))}
              {lastSale.discount > 0 && (
                <div className="invoice-row discount">
                  <span>Remise Famille (-10%)</span>
                  <span>-{lastSale.discount} DH</span>
                </div>
              )}
              <div className="invoice-row total">
                <strong>Total</strong>
                <strong>{lastSale.total} DH</strong>
              </div>
            </div>
            <p className="invoice-pay">
              Mode : <strong>{paymentLabel}</strong>
            </p>
            <div className="modal-actions">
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
                onClick={() => setShowInvoice(false)}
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