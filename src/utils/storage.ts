// src/utils/storage.ts
import type { Auth, Branch, Order } from '../types';

const KEYS = {
  AUTH: 'dishine_auth',
  STAFF_AUTH: 'dishine_staff_auth',
  BRANCHES: 'dishine_branches',
  ORDERS: 'dishine_orders',
  MASTER_KEY: 'dishine_master_key',
  LAST_RESET: 'dishine_last_reset'
};

const DEFAULT_MASTER_KEY = "9765199104";

export const getStorageLastReset = (): number => {
  const saved = localStorage.getItem(KEYS.LAST_RESET);
  return saved ? parseInt(saved) : 0;
};

export const saveStorageLastReset = (timestamp: number) => {
  localStorage.setItem(KEYS.LAST_RESET, timestamp.toString());
};

export const getStorageMasterKey = (): string => {
  return localStorage.getItem(KEYS.MASTER_KEY) || DEFAULT_MASTER_KEY;
};

export const saveStorageMasterKey = (key: string) => {
  localStorage.setItem(KEYS.MASTER_KEY, key);
};

export const getStorageAuth = (): Auth => {
  const saved = localStorage.getItem(KEYS.AUTH);
  return saved ? JSON.parse(saved) : { user: "owner", pass: "owner123" };
};

export const saveStorageAuth = (auth: Auth) => {
  localStorage.setItem(KEYS.AUTH, JSON.stringify(auth));
};

export const getStorageStaffAuth = (): Auth => {
  const saved = localStorage.getItem(KEYS.STAFF_AUTH);
  return saved ? JSON.parse(saved) : { user: "staff", pass: "stafflogin" };
};

export const saveStorageStaffAuth = (auth: Auth) => {
  localStorage.setItem(KEYS.STAFF_AUTH, JSON.stringify(auth));
};

export const getStorageBranches = (): Branch[] => {
  const saved = localStorage.getItem(KEYS.BRANCHES);
  return saved ? JSON.parse(saved) : [{ name: 'Main Center', pass: 'staff123' }];
};

export const saveStorageBranches = (branches: Branch[]) => {
  localStorage.setItem(KEYS.BRANCHES, JSON.stringify(branches));
};

export const getStorageOrders = (): Order[] => {
  const saved = localStorage.getItem(KEYS.ORDERS);
  return saved ? JSON.parse(saved) : [];
};

export const saveStorageOrders = (orders: Order[]) => {
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
};
