// src/components/inventory/ServiceSelector.tsx
import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';

interface ServiceSelectorProps {
  serviceOptions: string[];
  onAddService: (name: string) => void;
  serviceCounts: Record<string, number>;
  onUpdateCount: (service: string, delta: number) => void;
  setServiceCounts: React.Dispatch<React.SetStateAction<Record<string, number>>>;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({ 
  serviceOptions, 
  onAddService, 
  serviceCounts, 
  onUpdateCount,
  setServiceCounts
}) => {
  const [newServiceName, setNewServiceName] = useState('');

  const handleAdd = () => {
    const name = newServiceName.trim();
    if (!name) return;
    onAddService(name);
    setNewServiceName('');
  };

  return (
    <div>
      <SectionHeader title="Select Items" subtitle="Inventory" />
      <div className="mb-4 flex gap-2">
        <input 
          type="text" 
          value={newServiceName} 
          onChange={(e) => setNewServiceName(e.target.value)} 
          className="flex-1 bg-white border border-slate-200 p-3 rounded-xl text-sm outline-none" 
          placeholder="New Service Name..." 
        />
        <button 
          onClick={handleAdd} 
          className="bg-teal-600 text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-teal-700 transition-colors"
        >
          Add Service
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {serviceOptions.map(service => (
          <div key={service} className="bg-white border border-slate-200 p-4 rounded-xl flex justify-between items-center shadow-sm hover:border-teal-500/50 transition-colors">
            <span className="font-bold text-[10px] uppercase text-slate-500">{service}</span>
            <div className="flex items-center gap-3">
              <button 
                type="button" 
                onClick={() => onUpdateCount(service, -1)} 
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-400 transition-colors"
              >
                -
              </button>
              <input 
                type="number" 
                value={serviceCounts[service] || 0} 
                onChange={(e) => setServiceCounts(prev => ({...prev, [service]: Math.max(0, parseInt(e.target.value) || 0)}))} 
                className="w-8 text-center font-mono font-bold text-teal-600 bg-transparent text-sm outline-none" 
              />
              <button 
                type="button" 
                onClick={() => onUpdateCount(service, 1)} 
                className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSelector;
