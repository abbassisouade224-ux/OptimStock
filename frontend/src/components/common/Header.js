import React from 'react';

const Header = ({ title = "OptimStock" }) => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>{title}</h1>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#0A2540',
    color: '#ffffff',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '2px solid #FFD700',
  },
  title: {
    margin: 0,
    fontSize: '1.15rem',
    fontWeight: '600',
    letterSpacing: '0.3px',
  },
};

export default Header;