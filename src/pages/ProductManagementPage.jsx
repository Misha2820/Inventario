import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import Button from '../components/Button';
import '../styles/ProductManagementPage.css'; 

const ProductManagementPage = () => {
  const { products, addProduct, updateProduct, toggleProductStatus } = useInventory();
  
  const [form, setForm] = useState({ id: null, nombre: '', stock: 0, categoria: '', stockMinimo: 0, unidad: '' });
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updateProduct(form);
      setIsEditing(false);
      alert("✅ Producto actualizado");
    } else {
      addProduct({ ...form, estado: 'habilitado' }); // Producto nuevo inicia habilitado
      alert("🚀 Producto creado con éxito");
    }
    setForm({ id: null, nombre: '', stock: 0, categoria: '', stockMinimo: 0, unidad: '' });
  };

  const handleEdit = (p) => {
    setForm(p);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Sube al formulario para editar
  };

  return (
    <div className="orders-page">
      <div className="header-actions">
        <h1>📑 Catálogo de Productos </h1>
      </div>

      
      <section className="order-form-container">
        <form onSubmit={handleSubmit} className="order-form">
          <h3 style={{ marginBottom: '15px' }}>
            {isEditing ? '✏️ Editando Producto' : '➕ Registrar Nuevo Producto'}
          </h3>
          
          <div className="order-form__grid">
            <div className="form-group">
              <label>Nombre del Producto</label>
              <input 
                placeholder="Ej: Sensor Industrial" 
                value={form.nombre} 
                onChange={e => setForm({...form, nombre: e.target.value})} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Categoría</label>
              <input 
                placeholder="Ej: Electrónica" 
                value={form.categoria} 
                onChange={e => setForm({...form, categoria: e.target.value})} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Unidad de Medida</label>
              <input 
                placeholder="Ej: Unidades, Metros, Kg" 
                value={form.unidad} 
                onChange={e => setForm({...form, unidad: e.target.value})} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Stock Inicial</label>
              <input 
                type="number" 
                value={form.stock} 
                onChange={e => setForm({...form, stock: Number(e.target.value)})} 
                disabled={isEditing} // El stock solo se crea, luego se mueve por órdenes
                required 
              />
            </div>

            <div className="form-group">
              <label>Stock Mínimo (Alerta)</label>
              <input 
                type="number" 
                value={form.stockMinimo} 
                onChange={e => setForm({...form, stockMinimo: Number(e.target.value)})} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <Button type="submit">
              {isEditing ? 'Actualizar Cambios' : 'Guardar en Catálogo'}
            </Button>
            {isEditing && (
              <button 
                type="button" 
                className="btn-action--delete" 
                onClick={() => {setIsEditing(false); setForm({id:null, nombre:'', stock:0, categoria:'', stockMinimo:0, unidad:''})}}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Unidad</th>
              <th>Stock Actual</th>
              <th>Mín.</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{ opacity: p.estado === 'deshabilitado' ? 0.6 : 1 }}>
                <td className="bold-text">{p.nombre}</td>
                <td>{p.categoria}</td>
                <td>{p.unidad}</td>
                <td style={{ color: p.stock <= p.stockMinimo ? 'red' : 'inherit', fontWeight: 'bold' }}>
                  {p.stock}
                </td>
                <td>{p.stockMinimo}</td>
                <td>
                   <span className={`badge ${p.estado === 'habilitado' ? 'status--received' : 'status--pending'}`}>
                    {p.estado === 'habilitado' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-action--send" onClick={() => handleEdit(p)} title="Editar">✏️</button>
                    <button 
                      className={p.estado === 'habilitado' ? "btn-action--delete" : "btn-action--receive"}
                      onClick={() => toggleProductStatus(p.id)}
                      title={p.estado === 'habilitado' ? "Deshabilitar" : "Habilitar"}
                    >
                      {p.estado === 'habilitado' ? '🚫' : '✅'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManagementPage;