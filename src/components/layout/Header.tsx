// src/components/layout/Header.tsx
import React from 'react';
import { WashingMachine, Settings, LogOut } from 'lucide-react';

interface HeaderProps {
  onShowSettings?: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowSettings, onLogout }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 py-4 px-6 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-2">
        <WashingMachine className="text-teal-600" size={28} />
        <h1 className="text-xl font-display font-bold uppercase tracking-tight">
          Dishine <span className="text-teal-600">Laundry</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        {onShowSettings && (
          <button 
            onClick={onShowSettings} 
            className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all"
          >
            <Settings size={20}/>
          </button>
        )}
        <button 
          onClick={onLogout} 
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <LogOut size={20}/>
        </button>
      </div>
    </header>
  );
};

export default Header;
