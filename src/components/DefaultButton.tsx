import React from 'react';

export const DefaultButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => {
  return (
    <button
      {...props}
      className="btn-primary" // Classe opcional para facilitar o hover via CSS puro
      style={{
        width: '100%',
        height: '3rem',
        backgroundColor: 'var(--primary-color)',
        color: '#fff',
        border: 'none',
        borderRadius: '0.5rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s ease'
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'var(--secondary-color)')}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'var(--primary-color)')}
    >
      {children}
    </button>
  );
};