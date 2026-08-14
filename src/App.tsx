// src/App.tsx
import React, { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { WashingMachine } from 'lucide-react';

// Types & Utils
import type { Order, OrderStatus, Branch, Auth } from './types';
import { 
  getStorageAuth, saveStorageAuth,
  getStorageStaffAuth, saveStorageStaffAuth,
  getStorageBranches, saveStorageBranches,
  getStorageOrders,
  getStorageMasterKey, saveStorageMasterKey,
  getStorageLastReset, saveStorageLastReset
} from './utils/storage';
import { backendActor } from './utils/backend';

// Components
import Header from './components/layout/Header';
import LoginPortal from './components/security/LoginPortal';
import SettingsModal from './components/security/SettingsModal';
import BranchAccessGate from './components/security/BranchAccessGate';
import OrderTable from './components/orders/OrderTable';
import OrderForm from './components/orders/OrderForm';
import ServiceSelector from './components/inventory/ServiceSelector';
import OwnerSummary from './components/owner/OwnerSummary';

const App: React.FC = () => {
  // --- Global State ---
  const [isLoggedIn, setIsLoggedIn] = useState(sessionStorage.getItem('isLoggedIn') === 'true');
  const [userRole, setUserRole] = useState<'owner' | 'staff' | null>(sessionStorage.getItem('userRole') as any);
  const [staffBranch, setStaffBranch] = useState(sessionStorage.getItem('staffBranch') || '');
  const [auth, setAuth] = useState<Auth>(getStorageAuth());
  const [staffAuth, setStaffAuth] = useState<Auth>(getStorageStaffAuth());
  const [masterKey, setMasterKey] = useState(getStorageMasterKey());
  const [branches, setBranches] = useState<Branch[]>(getStorageBranches());
  const [orders, setOrders] = useState<Order[]>(getStorageOrders());
  const [lastReset, setLastReset] = useState(getStorageLastReset());
  
  // --- UI State ---
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [branchFilter, setBranchFilter] = useState<string>('All Orders');
  const [unlockedBranches, setUnlockedBranches] = useState<Record<string, boolean>>({ 'All Orders': true, '': true });
  const [searchTerm, setSearchTerm] = useState('');

  // --- Effects ---
  React.useEffect(() => {
    if (userRole === 'staff') {
      setBranchFilter('');
    } else {
      setBranchFilter('All Orders');
    }
  }, [userRole]);
  
  // --- Form State ---
  const [serviceCounts, setServiceCounts] = useState<Record<string, number>>({});
  const [serviceOptions, setServiceOptions] = useState([
    'Mix Cloth', 'Jacket', 'Down jacket', 'Coat', 'Coat Pant', 
    'shoe', 'saree', 'Mat', 'Blanket', 'Fiber Blanket', 
    'Ironing Only', 'Others'
  ]);

// --- Auth Handlers ---
const handleLogin = (user: string, pass: string, role: 'owner' | 'staff') => {
  if (role === 'owner' && user === auth.user && pass === auth.pass) {
      setIsLoggedIn(true);
      setUserRole('owner');
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userRole', 'owner');
      toast.success("Welcome back, Owner!");
  } else if (role === 'staff' && user === staffAuth.user && pass === staffAuth.pass) {
      setIsLoggedIn(true);
      setUserRole('staff');
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userRole', 'staff');
      toast.success("Welcome to the Staff Portal!");
  } else {
      toast.error("Invalid credentials");
  }
};

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setStaffBranch('');
    sessionStorage.clear();
    setUnlockedBranches({});
    toast.info("Logged out successfully");
  };

  // --- Security Handlers ---
  const handleVerifyBranchAccess = (pass: string) => {
    // Owner doesn't need to enter passwords for branch filters
    if (userRole === 'owner') {
      setUnlockedBranches(prev => ({ ...prev, [branchFilter]: true }));
      toast.success("Access Granted");
      return;
    }

    if (branchFilter === 'All Orders') {
      if (pass === 'Mohammad1') {
        setUnlockedBranches(prev => ({ ...prev, [branchFilter]: true }));
        toast.success("Access Granted");
      } else {
        toast.error("Invalid Password");
      }
      return;
    }

    const activeBranch = branches.find(b => b.name === branchFilter);
    if (activeBranch && pass === activeBranch.pass) {
      setUnlockedBranches(prev => ({ ...prev, [branchFilter]: true }));
      toast.success("Access Granted");
    } else {
      toast.error("Invalid Password");
    }
  };

  const handleUpdateSecurity = (data: {
    newUsername?: string;
    newPassword?: string;
    newStaffUsername?: string;
    newStaffPassword?: string;
    newMasterKey?: string;
    updatedBranches?: Branch[];
    masterKeyUsed: string;
  }) => {
    if (data.masterKeyUsed !== masterKey) {
      return toast.error("Invalid Master Access Key");
    }

    let changed = false;

    // Update Owner
    if (data.newUsername && data.newPassword) {
      const newAuth = { user: data.newUsername, pass: data.newPassword };
      setAuth(newAuth);
      saveStorageAuth(newAuth);
      changed = true;
    }

    // Update Staff Portal Login
    if (data.newStaffUsername && data.newStaffPassword) {
      const newAuth = { user: data.newStaffUsername, pass: data.newStaffPassword };
      setStaffAuth(newAuth);
      saveStorageStaffAuth(newAuth);
      changed = true;
    }

    // Update Branches
    if (data.updatedBranches) {
      setBranches(data.updatedBranches);
      saveStorageBranches(data.updatedBranches);
      changed = true;
    }

    // Update Master Key
    if (data.newMasterKey) {
      setMasterKey(data.newMasterKey);
      saveStorageMasterKey(data.newMasterKey);
      changed = true;
    }

    if (changed) {
      setShowSettings(false);
      toast.success("Security settings updated successfully!");
    } else {
      toast.info("No changes were made.");
    }
  };

  // --- Order Handlers ---
  const handleAddService = (name: string) => {
    if (userRole !== 'owner') return toast.error("Unauthorized: Owner only");
    if (serviceOptions.includes(name)) return toast.error("Service already exists");
    setServiceOptions(prev => [...prev, name]);
    toast.success(`Service "${name}" added!`);
  };

  const updateCount = (service: string, delta: number) => {
    setServiceCounts(prev => ({
      ...prev,
      [service]: Math.max(0, (prev[service] || 0) + delta)
    }));
  };

  const handleStatusUpdate = async (id: string, status: OrderStatus) => {
    const updated = await backendActor.updateOrderStatus(id, status);
    if (updated) {
      setOrders(getStorageOrders());
      const msg = `*DISHINE LAUNDRY - STATUS UPDATE*%0A%0AOrder *${updated.id}* is now *${status.toUpperCase()}*.%0A%0A*Order Date:* ${new Date(updated.timestamp).toLocaleDateString('en-GB')}%0A*Branch:* ${updated.branch}%0A%0AThank you for choosing Dishine Laundry!`;
      window.open(`https://wa.me/${updated.phone.replace(/\D/g, '')}?text=${msg}`, '_blank');
    }
  };

  const handleSaveEdit = async (id: string, breakdown: any) => {
    await backendActor.updateOrderItems(id, breakdown);
    setOrders(getStorageOrders());
    toast.success("Items updated!");
  };

  const handleResetSummary = (total: number) => {
    const now = Date.now();
    const msg = `*DISHINE LAUNDRY - SUMMARY REPORT*%0A%0A*Total amount received this month till today:* RS ${total.toFixed(0)}%0A*Reset Date:* ${new Date(now).toLocaleDateString('en-GB')}%0A%0AThe summary counters have been reset to zero.`;
    
    // Open WhatsApp
    window.open(`https://wa.me/9705299786?text=${msg}`, '_blank');
    
    // Reset state and storage
    setLastReset(now);
    saveStorageLastReset(now);
    toast.success("Summary reset and message sent!");
  };

  const handleSubmitOrder = async (data: any): Promise<void> => {
    const breakdown = Object.entries(serviceCounts)
      .filter(([, count]) => count > 0)
      .map(([name, count]) => ({ name, count }));
    
    if (breakdown.length === 0) {
      toast.error("Please add items");
      return;
    }
    
    setIsLoading(true);
    // For staff, use the selected branch filter as the branch for the order
    const branchToUse = userRole === 'staff' ? branchFilter : 'Main Center';
    try {
      const newOrder = await backendActor.createOrder(
        data.name, data.phone, breakdown, data.address, 
        data.weight, data.amount, data.advanceAmount, branchToUse
      );
      
      const balance = (parseFloat(data.amount) || 0) - (parseFloat(data.advanceAmount) || 0);
      const msg = `*DISHINE LAUNDRY - ORDER CONFIRMED*%0A%0A*Order ID:* ${newOrder.id}%0A*Order Date:* ${new Date(newOrder.timestamp).toLocaleDateString('en-GB')}%0A*Branch:* ${branchToUse}%0A*Customer:* ${data.name}%0A*Items:* ${newOrder.serviceType}%0A*Weight:* ${data.weight} KG%0A%0A*Total:* RS ${data.amount}%0A*Advance:* RS ${data.advanceAmount}%0A*Balance:* RS ${balance.toFixed(0)}%0A%0A*Status:* PENDING%0A%0AYour order will be ready soon. Thank you!`;
      
      window.open(`https://wa.me/${data.phone.replace(/\D/g, '')}?text=${msg}`, '_blank');
      setServiceCounts({});
      setOrders(getStorageOrders());
      toast.success("Order booked!");
    } catch { 
      toast.error("Error creating order"); 
    } finally { 
      setIsLoading(false); 
    }
  };

  // --- Render ---
  if (!isLoggedIn) {
    return <LoginPortal onLogin={handleLogin} />;
  }

  const isBranchLocked = (userRole !== 'owner' && branchFilter !== 'All Orders' && (branchFilter === '' || !unlockedBranches[branchFilter]));

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-body antialiased">
      <Toaster position="top-right" richColors />
      
      {showSettings && (
        <SettingsModal 
          branches={branches}
          currentMasterKey={masterKey}
          onClose={() => setShowSettings(false)}
          onUpdate={handleUpdateSecurity}
        />
      )}

      <Header 
        onShowSettings={userRole === 'owner' ? () => setShowSettings(true) : undefined}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto py-12 px-6">
        {userRole === 'staff' && (
          <div className="mb-12 flex justify-center">
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex items-center gap-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Branch:</span>
              <select 
                value={branchFilter} 
                onChange={(e) => {
                  const val = e.target.value;
                  setBranchFilter(val);
                  setUnlockedBranches(prev => ({ ...prev, [val]: false }));
                }} 
                className="bg-teal-50 border-none px-4 py-2 rounded-xl text-xs font-bold text-teal-600 outline-none cursor-pointer uppercase tracking-widest"
              >
                <option value="">SELECT YOUR BRANCH</option>
                {branches.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
              </select>
            </div>
          </div>
        )}

        {isBranchLocked ? (
          <div className="mt-24">
            {branchFilter === '' ? (
              <div className="text-center space-y-4 py-20">
                <div className="inline-flex p-6 bg-white rounded-full shadow-sm text-slate-300">
                  <WashingMachine size={48} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Welcome to Staff Portal</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">Please select your assigned branch from the dropdown above to start your session.</p>
              </div>
            ) : (
              <BranchAccessGate 
                branchName={branchFilter}
                onVerify={handleVerifyBranchAccess}
              />
            )}
          </div>
        ) : (
          <>
            {userRole === 'staff' && (
              <section className="grid lg:grid-cols-2 gap-12 items-start mb-24 animate-in fade-in slide-in-from-top-4 duration-500">
                <ServiceSelector 
                  serviceOptions={serviceOptions}
                  onAddService={undefined}
                  serviceCounts={serviceCounts}
                  onUpdateCount={updateCount}
                  setServiceCounts={setServiceCounts}
                />
                
                <OrderForm 
                  onSubmit={handleSubmitOrder}
                  isLoading={isLoading}
                />
              </section>
            )}

            {userRole === 'owner' && (
              <OwnerSummary 
                orders={orders}
                lastReset={lastReset}
                onReset={handleResetSummary}
                selectedBranch={branchFilter}
              />
            )}

            <OrderTable 
              orders={orders}
              branches={branches}
              branchFilter={branchFilter}
              setBranchFilter={(val) => {
                setBranchFilter(val);
                if (userRole !== 'owner') {
                  setUnlockedBranches(prev => ({ ...prev, [val]: false }));
                }
              }}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onStatusUpdate={handleStatusUpdate}
              onSaveEdit={handleSaveEdit}
              serviceOptions={serviceOptions}
              userRole={userRole}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
