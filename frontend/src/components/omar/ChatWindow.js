import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Omar.css';

const QUICK_PROMPTS = [
  'Chhal rbaht lyoum?',
  'Chkon li kayssalni?',
  'Ach khassni nchri?',
];

const getOmarReply = (text) => {
  const lower = text.toLowerCase();
  if (lower.includes('rbaht') || lower.includes('vente') || lower.includes('ربحت')) {
    return 'Lyoum rbahti 4 250 DH (+12% par rapport à hier). Total des ventes : 12 800 DH ! 📈';
  }
  if (lower.includes('kayssalni') || lower.includes('crédit') || lower.includes('salaf') || lower.includes('سلف')) {
    return 'Ahmed kayssalek 850 DH (depuis 7 jours). Bghiti nsift lih rappel WhatsApp ? 💬';
  }
  if (lower.includes('stock') || lower.includes('nchri') || lower.includes('سطوك')) {
    return '3 produits en rupture de stock w 2 produits expirent dans moins de 5 jours. Khassk t-réapprovisionner ! ⚠️';
  }
  return 'Mezyan! Nqder n3awnek f: les ventes, le stock, ola les crédits (Salaf). Swlni li bghiti 😊';
};

export default function ChatWindow() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [messages, setMessages] = useState([
    { id: 1, sender: 'omar', text: t('omar.welcome') },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (textToSend) => {
    const clean = textToSend.trim();
    if (!clean) return;

    const userMsg = { id: Date.now(), sender: 'user', text: clean };
    const botMsg = {
      id: Date.now() + 1,
      sender: 'omar',
      text: getOmarReply(clean),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="omar-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="omar-header">
        <div className="omar-avatar">🤖</div>
        <div>
          <h3>{t('omar.title')}</h3>
          <p>{t('omar.subtitle')}</p>
        </div>
      </div>

      <div className="quick-prompts">
        {QUICK_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            className="quick-chip"
            onClick={() => sendMessage(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${msg.sender === 'user' ? 'user' : 'omar'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form className="chat-input-bar" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('omar.placeholder')}
        />
        <button type="submit">{t('omar.send')}</button>
      </form>
    </div>
  );
}