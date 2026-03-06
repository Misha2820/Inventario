import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Badge from '../components/Badge';
import '../styles/SupplierOrdersPage.css';

const SupplierOrdersPage = () => {
  const { products, orders, addOrder, processOrder, deleteOrder } = useInventory();
  const navigate = useNavigate();
  const [newOrder, setNewOrder] = useState({
    fecha: new Date().toISOString().split('T')[0],
    proveedor: '',
    producto: '',
    cantidad: 0
  });

  const enabledProducts = products.filter(p => p.estado === 'habilitado');

  // Lógica para recuperar la unidad de medida automáticamente
  const selectedProductData = products.find(p => p.nombre === newOrder.producto);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica
    if (newOrder.cantidad <= 0 || !newOrder.proveedor || !newOrder.producto) {
        return alert("Por favor complete todos los campos con valores válidos.");
    }

    // Buscamos el producto para enviar también su ID
    const selectedProd = products.find(p => p.nombre === newOrder.producto);

    addOrder({ 
      ...newOrder, 
      productoId: selectedProd?.id, // <--- Enviamos el ID por seguridad
      cantidad: Number(newOrder.cantidad), // <--- Forzamos que sea número
      tipo: 'entrada', 
      status: 'pedido' 
    });

    // Limpiamos el formulario manteniendo la fecha actual
    setNewOrder({ 
      fecha: new Date().toISOString().split('T')[0], 
      proveedor: '', 
      producto: '', 
      cantidad: 0 
    });
  };

  return (
    <div className="orders-page">
      <div className="header-actions">
        <h1>Pedidos a Proveedores (Entradas)</h1>
        <Button onClick={() => navigate('/productos')}>+ Crear Nuevo Producto</Button>
      </div>

      <section className="order-form-container">
        <form onSubmit={handleSubmit} className="order-form">
          <div className="order-form__grid">
            <div className="form-group">
              <label>Fecha</label>
              <input type="date" value={newOrder.fecha} readOnly className="input-readonly" />
            </div>
            
            <div className="form-group">
              <label>Proveedor</label>
              <input 
                placeholder="Nombre del Proveedor" 
                value={newOrder.proveedor}
                onChange={e => setNewOrder({...newOrder, proveedor: e.target.value})}
                required 
              />
            </div>

            <div className="form-group">
              <label>Producto</label>
              <select 
                value={newOrder.producto} 
                onChange={e => setNewOrder({...newOrder, producto: e.target.value})}
                required
              >
                <option value="">Seleccionar...</option>
                {enabledProducts.map(p => (
                  <option key={p.id} value={p.nombre}>{p.nombre}</option>
                ))}
              </select>
            </div>

            {/* Unidad de Medida recuperada del catálogo */}
            <div className="form-group">
              <label>Unidad</label>
              <input 
                type="text" 
                value={selectedProductData?.unidad || ''} 
                placeholder="Unidad de creación"
                readOnly 
                className="input-readonly"
              />
            </div>

            <div className="form-group">
              <label>Cantidad</label>
              <input 
                type="number" 
                value={newOrder.cantidad} 
                onChange={e => setNewOrder({...newOrder, cantidad: parseInt(e.target.value) || 0})}
                required 
              />
            </div>
          </div>
          <Button type="submit">Generar Orden de Compra</Button>
        </form>
      </section>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Proveedor</th>
              <th>Producto</th>
              <th>Cant.</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.filter(o => o.tipo === 'entrada').map(o => (
              <tr key={o.id}>
                <td>{o.fecha}</td>
                <td className="bold-text">{o.proveedor}</td>
                <td>{o.producto}</td>
                <td className="stock-in">+{o.cantidad}</td>
                <td><Badge text={o.status} /></td>
                
                <td>
                  <div className="action-buttons">
                    {o.status === 'pedido' && (
                      <>
                        <button 
                          className="btn-action--receive" 
                          onClick={() => processOrder(o.id, 'entrada')}
                          title="Recepcionar (Suma Stock)"
                        >
                          📥 Recepcionar
                        </button>

                        {/* EL BOTÓN BORRAR SOLO APARECE SI ESTÁ EN ESTADO 'PEDIDO' */}
                        <button 
                          className="btn-action--delete" 
                          onClick={() => deleteOrder(o.id)}
                          title="Eliminar pedido pendiente"
                        >
                          🗑️ Borrar
                        </button>
                      </>
                    )}

                    {/* Si ya fue recepcionado, mostramos confirmación */}
                    {o.status === 'recepcionado' && <span>📦 Recibido</span>}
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

export default SupplierOrdersPage;