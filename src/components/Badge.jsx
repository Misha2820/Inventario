import React from 'react';
import '../styles/Badge.css';

const Badge = ({ text, type }) => {
  // Convertimos a minúsculas para evitar errores por tildes o mayúsculas
  const categoryClass = type ? type.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : 'default';

  return (
    <span className={`badge badge--${categoryClass}`}>
      {text}
    </span>
  );
};

export default Badge;