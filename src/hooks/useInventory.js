import { useState, useEffect } from 'react';
import { inventoryData, initialOrders } from '../mocks/inventoryData';

export const useInventory = () => {
  // Carga inicial
  const loadData = (key, fallback) => {
    const saved = localStorage.getItem(key);
    return (saved && JSON.parse(saved).length > 0) ? JSON.parse(saved) : fallback;
  };

  const [products, setProducts] = useState(() => loadData('products', inventoryData));
  const [orders, setOrders] = useState(() => loadData('orders', initialOrders));

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [products, orders]);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now(), stock: Number(product.stock), estado: 'habilitado' }]);
  };

  const updateProduct = (updatedProd) => {
    setProducts(prev => prev.map(p => p.id === updatedProd.id ? { ...updatedProd, stock: Number(updatedProd.stock) } : p));
  };

  const toggleProductStatus = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, estado: p.estado === 'habilitado' ? 'deshabilitado' : 'habilitado' } : p));
  };

  const addOrder = (order) => {
    setOrders([...orders, { ...order, id: Date.now(), status: 'pedido' }]);
  };

  const processOrder = (orderId, tipo) => {
    const orderToProcess = orders.find(o => o.id === orderId);
    if (!orderToProcess || orderToProcess.status !== 'pedido') return;

    const qty = Number(orderToProcess.cantidad || orderToProcess.quantity);

    setProducts(prev => prev.map(p => {
      
      if (p.nombre === orderToProcess.producto || p.nombre === orderToProcess.productName) {
        const nuevoStock = tipo === 'entrada' ? p.stock + qty : p.stock - qty;
        return { ...p, stock: nuevoStock };
      }
      return p;
    }));

    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: tipo === 'entrada' ? 'recepcionado' : 'enviado' } : o
    ));
  };

  const deleteOrder = (orderId) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  return { products, orders, addProduct, updateProduct, addOrder, processOrder, deleteOrder, toggleProductStatus };
};