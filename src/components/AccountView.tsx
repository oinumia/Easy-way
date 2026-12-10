import React, { useState } from 'react';
import { Check, Copy, LogOut, ShieldCheck } from 'lucide-react';

export interface UserAccount {
  fullName: string;
  email: string;
  phone: string;
  invitationCode: string;
  createdAt: string;
}

interface AccountViewProps {
  user: UserAccount;
  onLogout: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({ user, onLogout }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(user.invitationCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="cn6-glass-card rounded-[24px] px-6 py-8 sm:px-7">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#1cc71c]/15 border border-[#22c55e]/35 flex items-center justify-center mb-4">
          <ShieldCheck className="w-6 h-6 text-[#22c55e]" strokeWidth={1.9} />
        </div>
        <h1 className="text-[26px] font-semibold tracking-[-0.015em] text-white leading-tight">
          {user.fullName}
        </h1>
        <p className="text-[14px] text-slate-300/65 mt-1.5">{user.email}</p>
      </div>

      <div className="mt-7 divide-y divide-white/10 border-y border-white/10 text-[14px]">
        <div className="py-3.5 flex items-center justify-between gap-4">
          <span className="text-slate-300/60">Phone</span>
          <span className="text-slate-100 font-medium tabular-nums">{user.phone || 'Not provided'}</span>
        </div>

        <div className="py-3.5 flex items-center justify-between gap-4">
          <span className="text-slate-300/60">Invitation Code</span>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 text-slate-100 font-medium tabular-nums hover:text-[#4ade80] transition-colors cursor-pointer"
          >
            <span>{user.invitationCode}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#22c55e]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        </div>

        <div className="py-3.5 flex items-center justify-between gap-4">
          <span className="text-slate-300/60">Member Since</span>
          <span className="text-slate-100 font-medium tabular-nums">
            {new Date(user.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="mt-7 w-full h-[52px] rounded-[14px] border border-white/25 bg-white/[0.06] hover:bg-white/[0.11] text-[15px] font-medium text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <LogOut className="w-[17px] h-[17px]" strokeWidth={1.9} />
        <span>Log out</span>
      </button>
    </div>
  );
};
