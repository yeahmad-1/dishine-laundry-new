// src/components/orders/OrderTable.tsx
import React, { useState } from 'react';
import { Search, Edit2 } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import type { Order, OrderStatus, Branch } from '../../types';

interface OrderTableProps {
  orders: Order[];
  branches: Branch[];
  branchFilter: string;
  setBranchFilter: (val: string) => void;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  onStatusUpdate: (id: string, status: OrderStatus) => void;
  onSaveEdit: (id: string, breakdown: any) => void;
  serviceOptions: string[];
  userRole: 'owner' | 'staff' | null;
}

const OrderTable: React.FC<OrderTableProps> = ({
  orders,
  branches,
  branchFilter,
  setBranchFilter,
  searchTerm,
  setSearchTerm,
  onStatusUpdate,
  onSaveEdit,
  serviceOptions,
  userRole
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCounts, setEditCounts] = useState<Record<string, number>>({});

  const startEditing = (order: Order) => {
    setEditingId(order.id);
    const counts: Record<string, number> = {};
    order.serviceBreakdown.forEach(s => {
      counts[s.name] = s.count;
    });
    setEditCounts(counts);
  };

  const updateEditCount = (service: string, delta: number) => {
    setEditCounts(prev => ({
      ...prev,
      [service]: Math.max(0, (prev[service] || 0) + delta)
    }));
  };

  const handleSave = (id: string) => {
    const breakdown = Object.entries(editCounts)
      .filter(([, count]) => count > 0)
      .map(([name, count]) => ({ name, count }));
    onSaveEdit(id, breakdown);
    setEditingId(null);
  };

  const filteredOrders = orders.filter(order => {
    if (branchFilter === '' && userRole === 'staff') return false;
    const matchesSearch = 
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.phone.includes(searchTerm);
    const matchesBranch = branchFilter === 'All Orders' || order.branch === branchFilter;
    return matchesSearch && matchesBranch;
  });

  return (
    <section id="admin">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <SectionHeader title="Active Orders" subtitle="Operations" />
        <div className="flex flex-col sm:flex-row gap-3">
          <select 
            value={branchFilter} 
            onChange={(e) => setBranchFilter(e.target.value)} 
            className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-[10px] font-bold text-teal-600 outline-none shadow-sm cursor-pointer uppercase tracking-widest"
          >
            {userRole === 'owner' ? (
              <>
                <option value="All Orders">ALL ORDERS</option>
                {branches.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
              </>
            ) : (
              <>
                <option value="">SELECT YOUR BRANCH</option>
                {branches.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
              </>
            )}
          </select>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search orders..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="bg-white border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs font-medium outline-none focus:border-teal-500 shadow-sm w-full sm:w-64" 
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          {branchFilter === '' && userRole === 'staff' ? (
            <div className="p-20 text-center space-y-4">
              <div className="inline-flex p-4 bg-slate-50 rounded-full text-slate-300">
                <Search size={32} />
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Please select a branch from the dropdown to view active orders</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order Info</th>
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Customer</th>
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Items</th>
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Payments</th>
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => {
                  const balance = (parseFloat(order.amount) || 0) - (parseFloat(order.advanceAmount) || 0);
                  const isEditing = editingId === order.id;
                  return (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-4">
                        <div className="font-mono text-[10px] font-bold text-teal-600">{order.id}</div>
                        <div className="text-[10px] font-black text-slate-900 mt-0.5">{order.branch}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{new Date(order.timestamp).toLocaleDateString('en-GB')}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-sm text-slate-800">{order.customerName}</div>
                        <div className="text-[10px] text-teal-600 font-medium">{order.phone}</div>
                      </td>
                      <td className="p-4">
                        {isEditing ? (
                          <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-teal-500/20">
                            {serviceOptions.map(s => (
                              <div key={s} className="flex justify-between items-center text-[10px]">
                                <span>{s}</span>
                                <div className="flex items-center gap-2">
                                  <button onClick={() => updateEditCount(s, -1)} className="w-4 h-4 border rounded-full">-</button>
                                  <span className="font-bold">{editCounts[s] || 0}</span>
                                  <button onClick={() => updateEditCount(s, 1)} className="w-4 h-4 bg-teal-600 text-white rounded-full">+</button>
                                </div>
                              </div>
                            ))}
                            <button onClick={() => handleSave(order.id)} className="w-full bg-teal-600 text-white py-1 rounded text-[9px] font-black mt-2">SAVE</button>
                          </div>
                        ) : (
                          <div className="flex items-start gap-2 relative">
                            <span className="text-[10px] leading-relaxed text-slate-600">{order.serviceType}</span>
                            <button onClick={() => startEditing(order)} className="opacity-0 group-hover:opacity-100 p-1 text-teal-600"><Edit2 size={12} /></button>
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="text-[10px] font-bold text-teal-600">TOTAL: RS {order.amount}</div>
                        <div className="text-[10px] font-bold text-slate-400">PAID: RS {order.advanceAmount}</div>
                        <div className="text-sm font-black text-slate-900">BAL: RS {balance.toFixed(0)}</div>
                      </td>
                      <td className="p-4 text-center">
                        <select 
                          value={order.status} 
                          onChange={(e) => onStatusUpdate(order.id, e.target.value as OrderStatus)} 
                          className="bg-teal-50 text-[9px] font-black text-teal-700 border-none py-1.5 px-3 rounded-lg cursor-pointer w-full uppercase"
                        >
                          <option value="pending">PENDING</option>
                          <option value="collected">COLLECTED</option>
                          <option value="washing">WASHING</option>
                          <option value="ready">READY</option>
                          <option value="delivered">DELIVERED</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-slate-400 text-sm font-medium">
                      No orders found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
};

export default OrderTable;
