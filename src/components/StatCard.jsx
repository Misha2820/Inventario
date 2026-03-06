import React from 'react';
import '../styles/StatCard.css';

const StatCard = ({ title, value, icon, color = "blue" }) => {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__content">
        <h4 className="stat-card__title">{title}</h4>
        <p className="stat-card__value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;