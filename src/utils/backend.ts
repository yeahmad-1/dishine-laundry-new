// src/utils/backend.ts
import type { Order, OrderStatus, ServiceCount } from '../types';
import { getStorageOrders, saveStorageOrders } from './storage';

export const backendActor = {
  createOrder: async (name: string, phone: string, breakdown: ServiceCount[], address: string, weight: string, amount: string, advanceAmount: string, branch: string) => {
    const orders = getStorageOrders();
    const lastOrder = orders[0]; 
    let nextNum = 1;
    if (lastOrder && lastOrder.id.startsWith('DL-')) {
      const parts = lastOrder.id.split('-');
      nextNum = parseInt(parts[1]) + 1;
    }
    const serialId = `DL-${nextNum.toString().padStart(3, '0')}`;
    const serviceDisplay = breakdown.map(s => `${s.name} (${s.count})`).join(', ');

    const newOrder: Order = {
      id: serialId,
      customerName: name,
      phone: phone,
      serviceBreakdown: breakdown,
      serviceType: serviceDisplay,
      status: 'pending',
      address: address || "N/A",
      weight: weight,
      amount: amount,
      advanceAmount: advanceAmount,
      branch: branch,
      timestamp: Date.now()
    };
    saveStorageOrders([newOrder, ...orders]);
    return newOrder;
  },
  
  updateOrderStatus: async (id: string, newStatus: OrderStatus) => {
    const orders = getStorageOrders();
    const updated = orders.map(o => {
      if (o.id === id) {
        const update: Partial<Order> = { status: newStatus };
        if (newStatus === 'ready') update.completedTimestamp = Date.now();
        if (newStatus === 'delivered') update.deliveredTimestamp = Date.now();
        return { ...o, ...update };
      }
      return o;
    });
    saveStorageOrders(updated);
    return updated.find(o => o.id === id);
  },
  
  updateOrderItems: async (id: string, newBreakdown: ServiceCount[]) => {
    const orders = getStorageOrders();
    const serviceDisplay = newBreakdown.map(s => `${s.name} (${s.count})`).join(', ');
    const updated = orders.map(o => o.id === id ? { 
      ...o, 
      serviceBreakdown: newBreakdown, 
      serviceType: serviceDisplay 
    } : o);
    saveStorageOrders(updated);
    return true;
  }
};
