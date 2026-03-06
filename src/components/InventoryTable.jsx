import React from 'react';
import Badge from './Badge';
import '../styles/InventoryTable.css';

const InventoryTable = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="empty-msg">No hay productos para mostrar.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>Unidad</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className={item.stock <= item.stockMinimo ? 'low-stock' : ''}>
              <td>#{item.id}</td>
              <td className="bold">{item.nombre}</td>
              <td><Badge text={item.categoria} /></td>
              <td className="stock-val">{item.stock}</td>
              <td>{item.unidad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;