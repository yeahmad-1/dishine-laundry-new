// src/components/owner/OwnerSummary.tsx
import React from 'react';
import { IndianRupee, RefreshCw, MessageSquare } from 'lucide-react';
import type { Order } from '../../types';

interface OwnerSummaryProps {
  orders: Order[];
  lastReset: number;
  onReset: (total: number) => void;
  selectedBranch: string;
}

const OwnerSummary: React.FC<OwnerSummaryProps> = ({ orders, lastReset, onReset, selectedBranch }) => {
  const recentOrders = orders.filter(o => o.timestamp > lastReset);

  const calculateTotals = (ordersToCalc: Order[]) => {
    const advance = ordersToCalc.reduce((sum, o) => sum + (parseFloat(o.advanceAmount) || 0), 0);
    const balance = ordersToCalc
      .filter(o => o.status === 'delivered')
      .reduce((sum, o) => sum + ((parseFloat(o.amount) || 0) - (parseFloat(o.advanceAmount) || 0)), 0);
    return { advance, totalReceived: advance + balance };
  };

  const allBranches = calculateTotals(recentOrders);
  const selectedBranchOrders = selectedBranch === 'All Orders' 
    ? recentOrders 
    : recentOrders.filter(o => o.branch === selectedBranch);
  const branchStats = calculateTotals(selectedBranchOrders);

  return (
    <div className="space-y-8 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Branch Specific Card */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">
          Stats for: {selectedBranch === 'All Orders' ? 'All Branches' : selectedBranch}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-teal-50 p-4 rounded-2xl">
            <div className="text-[10px] font-black text-teal-600 uppercase mb-1">Received</div>
            <div className="text-xl font-black text-teal-900">RS {branchStats.totalReceived.toFixed(0)}</div>
          </div>
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <div className="text-[10px] font-black text-indigo-600 uppercase mb-1">Advance</div>
            <div className="text-xl font-black text-indigo-900">RS {branchStats.advance.toFixed(0)}</div>
          </div>
        </div>
      </div>

      {/* Global Totals & Reset */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-3xl shadow-lg flex items-center gap-5">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white">
            <IndianRupee size={24} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">All Branches Total</div>
            <div className="text-2xl font-black text-white">RS {allBranches.totalReceived.toFixed(0)}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex items-center gap-5">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
            <RefreshCw size={24} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Adv. Received</div>
            <div className="text-2xl font-black text-slate-900">RS {allBranches.advance.toFixed(0)}</div>
          </div>
        </div>

        <div className="bg-teal-600 p-6 rounded-3xl shadow-lg shadow-teal-600/20 flex flex-col justify-center">
          <button 
            onClick={() => onReset(allBranches.totalReceived)}
            className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 transition-colors py-3 rounded-2xl text-white font-black text-xs uppercase tracking-widest"
          >
            <MessageSquare size={16} />
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
};

export default OwnerSummary;
