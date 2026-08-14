// src/components/security/BranchAccessGate.tsx
import React, { useState } from 'react';
import { Lock, Store, ShieldAlert, Eye, EyeOff } from 'lucide-react';

interface BranchAccessGateProps {
  branchName: string;
  onVerify: (password: string) => void;
}

const BranchAccessGate: React.FC<BranchAccessGateProps> = ({ branchName, onVerify }) => {
  const [pass, setPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[200] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center animate-in zoom-in duration-300">
        <div className="p-4 bg-teal-50 text-teal-600 rounded-full mb-6">
          <Lock size={32} />
        </div>
        
        <h2 className="text-xl font-black text-slate-900 mb-2">
          {branchName === 'All Orders' ? 'Authentication Required' : 'Restricted Access'}
        </h2>
        <div className="flex items-center gap-2 justify-center mb-6 text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
          <Store size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">{branchName}</span>
        </div>

        <p className="text-xs text-slate-500 mb-6 font-medium">
          {branchName === 'All Orders' 
            ? 'Please enter the access code to view all branch orders.' 
            : 'You are attempting to access data for this branch. Please enter the unique security key to proceed.'}
        </p>

        <div className="w-full relative mb-4">
          <input 
            type={showPassword ? 'text' : 'password'}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onVerify(pass)}
            className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-center font-mono outline-none focus:border-teal-500 pr-12"
            placeholder="••••••••"
            autoFocus
          />
          <button 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-600"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button 
          onClick={() => onVerify(pass)}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-black py-4 rounded-xl uppercase tracking-widest text-xs transition-all active:scale-95"
        >
          Authenticate Access
        </button>
        
        <div className="mt-6 flex items-center gap-2 text-slate-300">
          <ShieldAlert size={12} />
          <span className="text-[9px] uppercase tracking-widest">Secure Entry Protocol</span>
        </div>
      </div>
    </div>
  );
};

export default BranchAccessGate;
