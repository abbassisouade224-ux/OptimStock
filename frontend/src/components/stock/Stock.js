import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search, Droplets, Package, Leaf, Milk, Wheat, Coffee,
  Plus, Pencil, Trash2
} from 'lucide-react';
import './Stock.css';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Huile 1L', qty: 0, price: 25, category: 'huile', expiring: false },
  { id: 2, name: 'Sucre 1kg', qty: 18, price: 14, category: 'sucre', expiring: false },
  { id: 3, name: 'Thé Vert', qty: 0, price: 32, category: 'the', expiring: false },
  { id: 4, name: 'Lait UHT', qty: 6, price: 12, category: 'lait', expiring: true },
  { id: 5, name: 'Farine 1kg', qty: 24, price: 18, category: 'farine', expiring: false },
  { id: 6, name: 'Café Moulu', qty: 4, price: 28, category: 'cafe', expiring: true },
];

const STORAGE_KEY = 'optimstock_products';

function getProductIcon(category) {
  const icons = {
    huile: <Droplets size={20} />,
    the: <Leaf size={20} />,
    lait: <Milk size={20} />,
    farine: <Wheat size={20} />,
    cafe: <Coffee size={20} />,
  };
  return icons[category] || <Package size={20} />;
}

export default function Stock() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('tous');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newName, setNewName] = useState('');
  const [newQty, setNewQty] = useState('');
  const [newPrice, setNewPrice] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const filtered = products.filter(p => {
    const matches = p.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'rupture') return matches && p.qty === 0;
    if (filter === 'expire') return matches && p.expiring;
    return matches;
  });

  const openAdd = () => {
    setEditingId(null);
    setNewName('');
    setNewQty('');
    setNewPrice('');
    setShowModal(true);
  };

  const openEdit = p => {
    setEditingId(p.id);
    setNewName(p.name);
    setNewQty(String(p.qty));
    setNewPrice(String(p.price));
    setShowModal(true);
  };

  const saveProduct = e => {
    e.preventDefault();

    const name = newName.trim();
    const qty = Number(newQty);
    const price = Number(newPrice);

    if (!name || newQty === '' || newPrice === '' ||
        !Number.isFinite(qty) || !Number.isFinite(price) ||
        qty < 0 || price < 0) {
      alert(isRTL ? 'المرجو إدخال معلومات صحيحة' : 'Veuillez saisir des informations valides');
      return;
    }

    if (editingId !== null) {
      setProducts(current => current.map(p =>
        p.id === editingId ? { ...p, name, qty, price } : p
      ));
    } else {
      setProducts(current => [
        { id: Date.now(), name, qty, price, category: 'default', expiring: false },
        ...current
      ]);
    }

    setShowModal(false);
  };

  const deleteProduct = id => {
    if (!window.confirm(isRTL ? 'هل تريد حذف هذا المنتج؟' : 'Supprimer ce produit ?')) return;
    setProducts(current => current.filter(p => p.id !== id));
  };

  return (
    <div className="stock-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="stock-header">
        <h2>{isRTL ? 'إدارة المخزون' : 'Gestion du Stock'}</h2>
        <p>{isRTL ? 'تتبع المخزون مباشرة' : 'Suivi du stock en temps réel'}</p>
      </div>

      <div className="stock-search-box" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Search size={18} />
        <input
          placeholder={isRTL ? 'البحث عن منتج...' : 'Rechercher un produit...'}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ border: 'none', outline: 'none', flex: 1, background: 'transparent' }}
        />
      </div>

      <div className="stock-filters">
        {[
          ['tous', isRTL ? 'الكل' : 'Tous'],
          ['rupture', isRTL ? 'نفد المخزون' : 'Rupture'],
          ['expire', isRTL ? 'قريب الانتهاء' : 'Expire bientôt']
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <button type="button" className="btn-add-product" onClick={openAdd}>
        <Plus size={18} /> {isRTL ? 'إضافة منتج' : 'Ajouter un produit'}
      </button>

      <div className="stock-list">
        {filtered.length === 0 && (
          <p style={{ textAlign: 'center', padding: 20 }}>
            {isRTL ? 'لا توجد منتجات' : 'Aucun produit trouvé'}
          </p>
        )}

        {filtered.map(p => {
          const badgeClass = p.qty === 0 ? 'badge-danger' : p.expiring ? 'badge-warn' : 'badge-ok';
          const badgeText = p.qty === 0
            ? (isRTL ? 'نفد المخزون' : 'Rupture')
            : p.expiring
              ? (isRTL ? 'أقل من 5 أيام' : 'Expire < 5j')
              : (isRTL ? 'متوفر' : 'En stock');

          return (
            <div key={p.id} className="stock-card">
              <div className="stock-card-left">
                <div className="stock-emoji">{getProductIcon(p.category)}</div>
                <div>
                  <strong>{p.name}</strong>
                  <p>{p.qty} pcs • {p.price} DH</p>
                </div>
              </div>

              <span className={`stock-badge ${badgeClass}`}>{badgeText}</span>

              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={() => openEdit(p)} title="Modifier">
                  <Pencil size={17} />
                </button>
                <button type="button" onClick={() => deleteProduct(p.id)} title="Supprimer">
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <h3>
              {editingId !== null
                ? (isRTL ? 'تعديل المنتج' : 'Modifier le produit')
                : (isRTL ? 'إضافة منتج جديد' : 'Ajouter un produit')}
            </h3>

            <form onSubmit={saveProduct} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input
                className="modal-input"
                placeholder={isRTL ? 'اسم المنتج' : 'Nom du produit'}
                value={newName}
                onChange={e => setNewName(e.target.value)}
                required
              />
              <input
                type="number"
                min="0"
                className="modal-input"
                placeholder={isRTL ? 'الكمية' : 'Quantité (pcs)'}
                value={newQty}
                onChange={e => setNewQty(e.target.value)}
                required
              />
              <input
                type="number"
                min="0"
                step="0.01"
                className="modal-input"
                placeholder={isRTL ? 'الثمن (DH)' : 'Prix (DH)'}
                value={newPrice}
                onChange={e => setNewPrice(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {isRTL ? 'حفظ' : 'Enregistrer'}
                </button>
                <button type="button" className="btn-outline" onClick={() => setShowModal(false)}>
                  {isRTL ? 'إغلاق' : 'Fermer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
