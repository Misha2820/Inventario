import React from 'react';
import '../styles/SearchInput.css';

const SearchInput = ({ value, onChange, placeholder = "Buscar..." }) => {
  return (
    <div className="search-group">
      <span className="search-group__icon">🔍</span>
      <input
        type="text"
        className="search-group__input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button 
          className="search-group__clear" 
          onClick={() => onChange("")}
          title="Limpiar búsqueda"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchInput;