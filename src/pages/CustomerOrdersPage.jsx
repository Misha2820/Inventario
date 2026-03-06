import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Badge from '../components/Badge';
import '../styles/CustomerOrdersPage.css';


const CustomerOrdersPage = () => {
  const { products, orders, addOrder, processOrder, deleteOrder } = useInventory();
  const navigate = useNavigate();
  
  // 1. Estado unificado: Usaremos 'newOrder' en todo el archivo
  const [newOrder, setNewOrder] = useState({
    fecha: new Date().toISOString().split('T')[0],
    cliente: '',
    producto: '',
    cantidad: 0
  });

  // FILTRO: Solo productos habilitados y con stock
  const activeProducts = products.filter(p => 
    p.estado === 'habilitado' && p.stock > 0
  );

  // Lógica para recuperar la unidad automáticamente
  const selectedProductData = activeProducts.find(p => p.nombre === newOrder.producto);
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Seleccionamos producto habilitado y con stock
    const selectedProduct = products.find(p => p.nombre === newOrder.producto);

    if (!selectedProduct) return alert("Seleccione un producto válido");
    
    // Validación de stock crítica
    if (Number(newOrder.cantidad) > Number(selectedProduct.stock)) {
      return alert(`No hay suficiente stock. Disponible: ${selectedProduct.stock}`);
    }

    if (Number(newOrder.cantidad) <= 0) {
      return alert("La cantidad debe ser mayor a 0");
    }

    // Agregamos la orden enviando el ID para asegurar el cálculo
    addOrder({
      ...newOrder,
      productoId: selectedProduct.id, 
      tipo: 'salida',
      status: 'pedido' // Estado inicial
    });
    
    // Limpiamos el formulario correctamente
    setNewOrder({ 
      fecha: new Date().toISOString().split('T')[0], 
      producto: '', 
      cantidad: 0, 
      cliente: '' 
    });
  };

  return (
    <div className="orders-page">
      <div className="header-actions">
        <h1>Gestión de Envíos a Clientes</h1>
      </div>

      <section className="order-form-container">
        <form onSubmit={handleSubmit} className="order-form">
          <div className="order-form__grid">
            <div className="form-group">
              <label>Fecha</label>
              <input type="date" value={newOrder.fecha} readOnly />
            </div>
            
            <div className="form-group">
              <label>Cliente</label>
              <input 
                placeholder="Nombre del Cliente" 
                value={newOrder.cliente}
                onChange={e => setNewOrder({...newOrder, cliente: e.target.value})}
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
                <option value="">Seleccione...</option>
                {activeProducts.map(p => (
                  <option key={p.id} value={p.nombre}>
                    {p.nombre} (Stock: {p.stock})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Unidad</label>
              <input 
                type="text" 
                value={selectedProductData?.unidad || ''} 
                placeholder="Autocompletado..."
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
          <Button type="submit">Registrar Pedido Pendiente</Button>
        </form>
      </section>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Producto</th>
              <th>Cant.</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.filter(o => o.tipo === 'salida').map(order => (
              <tr key={order.id}>
                <td>{order.fecha}</td>
                <td>{order.cliente}</td>
                <td>{order.producto}</td>
                <td>{order.cantidad}</td>
                <td><Badge text={order.status} /></td>
                                
                <td>
                  <div className="action-buttons">
                    {order.status === 'pedido' && (
                      <>
                        <button 
                          className="btn-action--send" 
                          onClick={() => processOrder(order.id, 'salida')}
                          title="Enviar Pedido (Resta Stock)"
                        >
                          🚀 Enviar
                        </button>

                        {/* EL BOTÓN BORRAR SOLO APARECE SI ESTÁ EN ESTADO 'PEDIDO' */}
                        <button 
                          className="btn-action--delete" 
                          onClick={() => deleteOrder(order.id)}
                          title="Eliminar pedido pendiente"
                        >
                          🗑️ Borrar
                        </button>
                      </>
                    )}
                    
                    
                    {order.status === 'enviado' && <span>✅ Procesado</span>}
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

export default CustomerOrdersPage;