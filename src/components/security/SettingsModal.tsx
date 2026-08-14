import React, { useState } from 'react';
import { ShieldCheck, X, User, Key, Store, Eye, EyeOff, Edit2 } from 'lucide-react';
import type { Branch } from '../../types';

interface SettingsModalProps {
  branches: Branch[];
  currentMasterKey: string;
  onClose: () => void;
  onUpdate: (data: {
    newUsername?: string;
    newPassword?: string;
    newStaffUsername?: string;
    newStaffPassword?: string;
    newMasterKey?: string;
    updatedBranches?: Branch[];
    masterKeyUsed: string;
  }) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  branches,
  onClose,
  onUpdate
}) => {
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newStaffUsername, setNewStaffUsername] = useState('');
  const [newStaffPassword, setNewStaffPassword] = useState('');
  const [showStaffPassword, setShowStaffPassword] = useState(false);
  const [newMasterKey, setNewMasterKey] = useState('');
  const [masterKeyInput, setMasterKeyInput] = useState('');
  const [showMasterKey, setShowMasterKey] = useState(false);

  const [changedBranchPasses, setChangedBranchPasses] = useState<Record<string, string>>({});
  const [changedBranchNames, setChangedBranchNames] = useState<Record<string, string>>({});
  const [showBranchPass, setShowBranchPass] = useState<Record<string, boolean>>({});
  const [newBranchName, setNewBranchName] = useState('');
  const [newBranchPass, setNewBranchPass] = useState('');
  const [showNewBranchPass, setShowNewBranchPass] = useState(false);

  const handleUpdate = () => {
    let updatedBranches = branches.map(b => {
      let newPass = changedBranchPasses[b.name] || b.pass;
      let newName = changedBranchNames[b.name] || b.name;
      return { ...b, name: newName, pass: newPass };
    });

    if (newBranchName && newBranchPass) {
      updatedBranches.push({ name: newBranchName, pass: newBranchPass });
    }

    onUpdate({
      newUsername: newUsername || undefined,
      newPassword: newPassword || undefined,
      newStaffUsername: newStaffUsername || undefined,
      newStaffPassword: newStaffPassword || undefined,
      newMasterKey: newMasterKey || undefined,
      updatedBranches: (JSON.stringify(updatedBranches) !== JSON.stringify(branches)) ? updatedBranches : undefined,
      masterKeyUsed: masterKeyInput
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <ShieldCheck className="text-teal-600"/> Security Control Center
            </h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
              Authorized Personnel Only
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 p-2 hover:bg-white rounded-xl transition-all">
            <X size={24}/>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-slate-900">
              <User size={18} className="text-teal-600" />
              <h4 className="font-bold text-sm uppercase tracking-wider">Owner Portal Access</h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Username</label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm"
                  placeholder="Leave blank"
                />
              </div>
              <div className="space-y-1 relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm pr-10"
                  placeholder="Leave blank"
                />
                <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-8 text-slate-400">
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-900">
              <User size={18} className="text-teal-600" />
              <h4 className="font-bold text-sm uppercase tracking-wider">Staff Portal Login</h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Username</label>
                <input
                  type="text"
                  value={newStaffUsername}
                  onChange={(e) => setNewStaffUsername(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm"
                  placeholder="Leave blank"
                />
              </div>
              <div className="space-y-1 relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                <input
                  type={showStaffPassword ? 'text' : 'password'}
                  value={newStaffPassword}
                  onChange={(e) => setNewStaffPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm pr-10"
                  placeholder="Leave blank"
                />
                <button type="button" onClick={() => setShowStaffPassword(!showStaffPassword)} className="absolute right-3 top-8 text-slate-400">
                  {showStaffPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-slate-900">
              <Store size={18} className="text-teal-600" />
              <h4 className="font-bold text-sm uppercase tracking-wider">Manage Branches</h4>
            </div>

            <div className="grid gap-3">
              {branches.map((b) => (
                <div key={b.name} className="flex flex-col gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Edit2 size={12} className="text-teal-600" />
                    <input
                      type="text"
                      value={changedBranchNames[b.name] ?? b.name}
                      onChange={(e) => setChangedBranchNames(prev => ({ ...prev, [b.name]: e.target.value }))}
                      className="bg-transparent font-black text-slate-700 outline-none text-xs w-full"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type={showBranchPass[b.name] ? 'text' : 'password'}
                      value={changedBranchPasses[b.name] ?? b.pass}
                      onChange={(e) => setChangedBranchPasses(prev => ({ ...prev, [b.name]: e.target.value }))}
                      className="bg-white p-2 rounded-lg border border-slate-200 text-sm font-bold text-teal-700 outline-none w-full pr-8"
                      placeholder="Branch Password"
                    />
                    <button type="button" onClick={() => setShowBranchPass(prev => ({...prev, [b.name]: !prev[b.name]}))} className="absolute right-3 top-2.5 text-slate-400">
                      {showBranchPass[b.name] ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
              ))}

              <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100">
                <span className="text-[10px] font-black text-teal-600 uppercase mb-2 block">+ Add New Branch</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newBranchName}
                    onChange={(e) => setNewBranchName(e.target.value)}
                    className="bg-white p-2 rounded-lg border border-teal-100 text-sm font-bold text-slate-700 outline-none flex-1"
                    placeholder="Branch Name"
                  />
                  <input
                    type="text"
                    value={newBranchPass}
                    onChange={(e) => setNewBranchPass(e.target.value)}
                    className="bg-white p-2 rounded-lg border border-teal-100 text-sm font-bold text-teal-700 outline-none flex-1"
                    placeholder="Password"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-slate-900">
              <Key size={18} className="text-teal-600" />
              <h4 className="font-bold text-sm uppercase tracking-wider">Master Security Key</h4>
            </div>
            <div className="space-y-1 relative">
              <input
                type={showMasterKey ? 'text' : 'password'}
                value={newMasterKey}
                onChange={(e) => setNewMasterKey(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-teal-500 text-sm font-mono pr-10"
                placeholder="Set new Master Key"
              />
              <button type="button" onClick={() => setShowMasterKey(!showMasterKey)} className="absolute right-3 top-3.5 text-slate-400">
                {showMasterKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </section>
        </div>

        <div className="p-8 bg-slate-900 text-white space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Confirm with Master Key</label>
            <div className="flex gap-2">
              <input
                type="password"
                value={masterKeyInput}
                onChange={(e) => setMasterKeyInput(e.target.value)}
                className="flex-1 bg-white/10 border border-white/20 p-4 rounded-2xl outline-none focus:border-teal-500 font-mono text-white"
                placeholder="Enter Current Key"
              />
              <button
                onClick={handleUpdate}
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
