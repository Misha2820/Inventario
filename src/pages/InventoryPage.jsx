import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import InventoryTable from '../components/InventoryTable';
import SearchInput from '../components/SearchInput';
import '../styles/InventoryPage.css';

const InventoryPage = () => {
  const { products } = useInventory();
  const [searchTerm, setSearchTerm] = useState("");

  // Filtramos productos para la búsqueda
  const filteredProducts = products ? products.filter(product =>
    product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="inventory-page">
      <header className="inventory-page__header">
        <h1>Control de Stock e Inventario</h1>
        <SearchInput 
          value={searchTerm}        
          onChange={setSearchTerm}  
        />
      </header>

      <section className="inventory-page__content">
        <InventoryTable data={filteredProducts} />
      </section>

      <footer className="inventory-page__summary">
        <p>Mostrando {filteredProducts.length} productos en total</p>
      </footer>
    </div>
  );
};


export default InventoryPage;