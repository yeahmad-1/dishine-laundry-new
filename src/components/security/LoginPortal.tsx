// src/components/security/LoginPortal.tsx
import React, { useState } from 'react';
import { WashingMachine, User, Lock, Shield, UserCog, Eye, EyeOff } from 'lucide-react';

interface LoginPortalProps {
  onLogin: (user: string, pass: string, role: 'owner' | 'staff') => void;
}

const LoginPortal: React.FC<LoginPortalProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<'staff' | 'owner'>('staff');
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(loginUser, loginPass, activeTab);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-teal-50 rounded-2xl text-teal-600 mb-2">
            <WashingMachine size={40} />
          </div>
          <h1 className="text-3xl font-display font-black text-slate-900">
            DISHINE <span className="text-teal-600">LAUNDRY</span>
          </h1>
          <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">
            {activeTab === 'owner' ? 'Owner Access' : 'Staff Portal'}
          </p>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => { setActiveTab('staff'); setLoginUser(''); setLoginPass(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-2xl transition-all ${activeTab === 'staff' ? 'bg-teal-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
          >
            <User size={16} /> Staff
          </button>
          <button 
            onClick={() => { setActiveTab('owner'); setLoginUser(''); setLoginPass(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-2xl transition-all ${activeTab === 'owner' ? 'bg-teal-800 text-white shadow-lg' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
          >
            <UserCog size={16} /> Owner
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Username" 
              value={loginUser} 
              onChange={(e) => setLoginUser(e.target.value)} 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 font-medium text-slate-700" 
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type={showPassword ? 'text' : 'password'} 
              placeholder="Password"
              value={loginPass} 
              onChange={(e) => setLoginPass(e.target.value)} 
              className="w-full pl-12 pr-12 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 font-medium text-slate-700" 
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
            type="submit" 
            className={`w-full py-4 text-white font-black rounded-2xl shadow-lg transition-all active:scale-[0.98] uppercase tracking-widest ${activeTab === 'owner' ? 'bg-teal-800 shadow-teal-800/30 hover:bg-teal-900' : 'bg-teal-600 shadow-teal-600/30 hover:bg-teal-700'}`}
          >
            {activeTab === 'owner' ? 'Enter Owner Hub' : 'Enter Staff Portal'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPortal;
