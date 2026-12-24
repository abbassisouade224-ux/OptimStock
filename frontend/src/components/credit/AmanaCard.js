import React from 'react';
import './Credit.css';

export default function AmanaCard({ nom, detail, date }) {
  return (
    <div className="card">
      <div className="client-header">
        <div className="avatar-circle">{nom.charAt(0)}</div>
        <div>
          <strong>{nom}</strong>
          <p className="text-muted">Amana : {detail} ({date})</p>
        </div>
      </div>
      <button className="btn-outline full-w">Générer Reçu QR</button>
    </div>
  );
}