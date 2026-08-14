// src/components/security/OrderLock.tsx
import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface OrderLockProps {
  branchFilter: string;
  onUnlock: (password: string) => void;
}

const OrderLock: React.FC<OrderLockProps> = ({ branchFilter, onUnlock }) => {
  const [password, setPassword] = useState('');

  const handleUnlock = () => {
    onUnlock(password);
    setPassword('');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-12 flex flex-col items-center justify-center space-y-6 shadow-sm">
      <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl">
        <Lock size={32} />
      </div>
      <div className="text-center space-y-1">
        <h3 className="text-xl font-black">All Orders Protected</h3>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
          Enter Password to view {branchFilter}
        </p>
      </div>
      <div className="flex gap-2 w-full max-w-sm">
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          className="flex-1 bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 font-mono" 
          placeholder="••••••••" 
        />
        <button 
          onClick={handleUnlock} 
          className="bg-teal-600 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-teal-700 transition-all"
        >
          Unlock
        </button>
      </div>
    </div>
  );
};

export default OrderLock;
