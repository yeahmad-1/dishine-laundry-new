// src/components/orders/OrderForm.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Plus } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

interface OrderFormProps {
  onSubmit: (data: any) => Promise<void>;
  isLoading: boolean;
}

const OrderForm: React.FC<OrderFormProps> = ({
  onSubmit,
  isLoading
}) => {
  const { register, handleSubmit, reset } = useForm();

  const internalSubmit = async (data: any) => {
    await onSubmit(data);
    reset();
  };

  return (
    <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
      <SectionHeader title="Booking Details" subtitle="Customer" />
      <form onSubmit={handleSubmit(internalSubmit)} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <input 
            {...register('name', { required: true })} 
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm" 
            placeholder="Full Name" 
          />
          <input 
            {...register('phone', { required: true })} 
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm" 
            placeholder="Phone" 
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <input 
            {...register('weight')} 
            type="number" 
            step="0.1" 
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-teal-500" 
            placeholder="0.0 KG" 
          />
          <input 
            {...register('amount')} 
            type="number" 
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-teal-500 font-bold" 
            placeholder="RS Total" 
          />
          <input 
            {...register('advanceAmount')} 
            type="number" 
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-teal-500" 
            placeholder="RS Advance" 
          />
        </div>
        <textarea 
          {...register('address')} 
          className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm h-20 resize-none" 
          placeholder="Address (Optional)" 
        />
        <button 
          type="submit" 
          disabled={isLoading} 
          className="w-full bg-teal-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-teal-700 shadow-md transition-all active:scale-[0.98]"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <Plus size={20} />} BOOK & NOTIFY
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
