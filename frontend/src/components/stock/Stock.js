import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Stock.css';

const INITIAL_STOCK = [
  { id: 1, name: 'Huile 1L', qty: 0, price: 25, icon: '🍾', status: 'low' },
  { id: 2, name: 'Sucre 1kg', qty: 18, price: 14, icon: '🍚', status: 'ok' },
  { id: 3, name: 'Thé Vert', qty: 0, price: 32, icon: '🍵', status: 'low' },
  { id: 4, name: 'Lait UHT', qty: 6, price: 12, icon: '🥛', status: 'expiring' },
  { id: 5, name: 'Farine 1kg', qty: 24, price: 18, icon: '🌾', status: 'ok' },
  { id: 6, name: 'Café Moulu', qty: 4, price: 28, icon: '☕', status: 'expiring' },
];

export default function Stock() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [products, setProducts] = useState(INITIAL_STOCK);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newName, setNewName] = useState('');
  const [newQty, setNewQty] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' ? true : p.status === filter;
    return matchSearch && matchFilter;
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const qtyNum = Number(newQty) || 0;
    const priceNum = Number(newPrice) || 0;

    const newItem = {
      id: Date.now(),
      name: newName.trim(),
      qty: qtyNum,
      price: priceNum,
      icon: '📦',
      status: qtyNum === 0 ? 'low' : 'ok',
    };

    setProducts([newItem, ...products]);
    setNewName('');
    setNewQty('');
    setNewPrice('');
    setShowAddModal(false);
  };

  return (
    <div className="stock-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="stock-header">
        <h2>{t('stock.title')}</h2>
        <p>{t('stock.subtitle')}</p>
      </div>

      <input
        type="text"
        className="stock-search"
        placeholder={`🔍 ${t('stock.search')}`}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="stock-filters">
        <button
          type="button"
          className={filter === 'all' ? 'filter-chip active' : 'filter-chip'}
          onClick={() => setFilter('all')}
        >
          {t('stock.all')}
        </button>
        <button
          type="button"
          className={filter === 'low' ? 'filter-chip active' : 'filter-chip'}
          onClick={() => setFilter('low')}
        >
          {t('stock.low')}
        </button>
        <button
          type="button"
          className={filter === 'expiring' ? 'filter-chip active' : 'filter-chip'}
          onClick={() => setFilter('expiring')}
        >
          {t('stock.expiring')}
        </button>
      </div>

      <button
        type="button"
        className="btn-add-stock"
        onClick={() => setShowAddModal(true)}
      >
        {t('stock.addBtn')}
      </button>

      <div className="stock-list">
        {filteredProducts.map((item) => (
          <div key={item.id} className="stock-card">
            <div className="stock-left">
              <div className="stock-icon">{item.icon}</div>
              <div>
                <strong>{item.name}</strong>
                <p>
                  {item.qty} pcs • {item.price} DH
                </p>
              </div>
            </div>
            <span className={`stock-badge ${item.status}`}>
              {item.status === 'ok' && t('stock.inStock')}
              {item.status === 'low' && t('stock.outOfStock')}
              {item.status === 'expiring' && t('stock.expiringBadge')}
            </span>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('stock.addBtn')}</h3>
            <form onSubmit={handleAddProduct}>
              <input
                type="text"
                className="modal-input"
                placeholder={t('stock.namePlaceholder')}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
              <input
                type="number"
                className="modal-input"
                placeholder={t('stock.qtyPlaceholder')}
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)}
                required
              />
              <input
                type="number"
                className="modal-input"
                placeholder={t('stock.pricePlaceholder')}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {t('stock.save')}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowAddModal(false)}
                >
                  {t('stock.cancel')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}