import React from 'react';
import { useInventory } from '../hooks/useInventory';
import StatCard from '../components/StatCard';
import '../styles/DashboardPage.css';

const DashboardPage = () => {
  const { products, orders } = useInventory();

  // Indicadores principales
  const totalActivos = products.filter(p => p.estado === 'habilitado').length;
  const stockBajo = products.filter(p => p.estado === 'habilitado' && Number(p.stock) <= Number(p.stockMinimo)).length;
  const pendientes = orders.filter(o => o.status === 'pedido').length;

  // Obtener los últimos 5 movimientos (Órdenes)
  const ultimosMovimientos = [...orders].reverse().slice(0, 5);

  return (
    <div className="dashboard__grid">
      <StatCard title="Productos Activos" value={totalActivos} icon="📦" color="blue" />
      <StatCard title="Stock Crítico" value={stockBajo} icon="⚠️" color="red" />
      <StatCard title="Órdenes Pendientes" value={pendientes} icon="⏳" color="orange" />
    </div>
  );
};

export default DashboardPage;