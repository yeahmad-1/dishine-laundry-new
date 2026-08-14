// src/types/index.ts

export type OrderStatus = 'pending' | 'collected' | 'washing' | 'ready' | 'delivered';

export interface ServiceCount {
  name: string;
  count: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  serviceBreakdown: ServiceCount[];
  serviceType: string; 
  status: OrderStatus;
  address?: string;
  weight: string;
  amount: string;
  advanceAmount: string;
  branch: string;
  timestamp: number;
  completedTimestamp?: number;
  deliveredTimestamp?: number;
}

export interface Branch {
  name: string;
  pass: string;
}

export interface Auth {
  user: string;
  pass: string;
}
