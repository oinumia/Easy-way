import React, { useState } from 'react';
import {
  Bell,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Globe,
  Headphones,
  Lock,
  MapPin,
  UserCog,
  Wallet,
  WalletCards,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UserAccount } from './AccountView';

interface AccountTabProps {
  user: UserAccount;
  phoneDisplay: string;
  memberId: string;
  balance: number;
  totalCommission: number;
  creditScore: number;
  onRechargeClick: () => void;
  onWithdrawClick: () => void;
  onOpenFundDetails: () => void;
  onLogout: () => void;
}

type AccountMenuKey =
  | 'personal'
  | 'wallet'
  | 'funds'
  | 'password'
  | 'address'
  | 'support';

export const AccountTab: React.FC<AccountTabProps> = ({
  user,
  phoneDisplay,
  memberId,
  balance,
  totalCommission,
  creditScore,
  onRechargeClick,
  onWithdrawClick,
  onOpenFundDetails,
  onLogout,
}) => {
  const [copiedId, setCopiedId] = useState(false);
  const [activeMenu, setActiveMenu] = useState<AccountMenuKey | null>(null);
  const [lotteryOpen, setLotteryOpen] = useState(false);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [lotteryResult, setLotteryResult] = useState<string | null>(null);
  const [noticeToast, setNoticeToast] = useState<string | null>(null);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(memberId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  const handleSpinWheel = () => {
    const prizes = ['$50 বোনাস', 'iPhone 17 ড্র টিকিট', '$200 ক্যাশব্যাক', 'Macbook গিফট কার্ড', 'BDT 50 রিওয়ার্ড'];
    const extraSpin = 1080 + Math.floor(Math.random() * 360);
    setWheelAngle((prev) => prev + extraSpin);
    setLotteryResult(null);
    window.setTimeout(() => {
      const picked = prizes[Math.floor(Math.random() * prizes.length)];
      setLotteryResult(picked);
    }, 900);
  };

  const menuItems: {
    key: AccountMenuKey;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { key: 'personal', label: 'ব্যক্তিগত তথ্য', icon: UserCog },
    { key: 'wallet', label: 'ব্যক্তিগত কার্ড ব্যাগ', icon: WalletCards },
    { key: 'funds', label: 'তহবিলের বিবরণ', icon: FileText },
    { key: 'password', label: 'পাসওয়ার্ড পরিবর্তন', icon: Lock },
    { key: 'address', label: 'শিপিং ঠিকানা', icon: MapPin },
    { key: 'support', label: 'কাস্টমার সার্ভিস', icon: Headphones },
  ];

  return (
    <div className="space-y-3.5 pb-4 max-w-2xl mx-auto">
      {/* Top-right Globe & Notification Icons */}
      <div className="flex items-center justify-end gap-3.5 pt-0.5 pb-0.5">
        <button
          type="button"
          onClick={() => {
            setNoticeToast('ভাষা: বাংলা (সক্রিয়)');
            window.setTimeout(() => setNoticeToast(null), 2200);
          }}
          aria-label="Language settings"
          className="p-1 text-white/95 hover:text-white transition-colors cursor-pointer"
        >
          <Globe className="w-[22px] h-[22px]" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={() => {
            setNoticeToast('কোনো নতুন নোটিফিকেশন নেই');
            window.setTimeout(() => setNoticeToast(null), 2200);
          }}
          aria-label="Notifications"
          className="p-1 text-white/95 hover:text-white transition-colors cursor-pointer"
        >
          <Bell className="w-[22px] h-[22px]" strokeWidth={1.75} />
        </button>
      </div>

      {noticeToast && (
        <div className="rounded-xl bg-white/95 border border-[#f5dc6c] px-3.5 py-2 text-[13px] text-[#1f2937] text-center shadow-sm">
          {noticeToast}
        </div>
      )}

      {/* Card 1: Profile & Credit Score Card */}
      <div className="rounded-[14px] bg-gradient-to-r from-[#fffef6] via-[#fff8da] to-[#fff1b8] px-4 py-3.5 shadow-[0_4px_14px_rgba(236,192,34,0.14)] border border-[#f8e69a]/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* 3D Stylized Avatar */}
          <div className="w-[66px] h-[66px] rounded-full bg-gradient-to-b from-[#d8e8f8] to-[#b5d4f1] border-2 border-white shadow-xs overflow-hidden shrink-0 flex items-end justify-center">
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <defs>
                <linearGradient id="acctShirtGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <linearGradient id="acctSkinGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fde0c6" />
                  <stop offset="100%" stopColor="#f3b892" />
                </linearGradient>
              </defs>
              <path d="M12 64C12 50 20 44 32 44C44 44 52 50 52 64H12Z" fill="url(#acctShirtGrad)" />
              <circle cx="32" cy="27" r="13.5" fill="url(#acctSkinGrad)" />
              <path
                d="M18.5 26C18.5 16.8 24.5 12 32.5 12C40.5 12 45.5 17 45.5 25C43 21.5 39 20 34.5 20C29.5 20 26 23 21.5 24.5C19.8 25 19 25.5 18.5 26Z"
                fill="#242c44"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <p className="text-[15.5px] font-normal text-[#2d333b] tabular-nums truncate">
              {phoneDisplay}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center justify-center px-1 py-[1px] text-[9.5px] font-bold text-[#6b7280] border border-[#9ca3af]/80 rounded-[3px] leading-none">
                ID
              </span>
              <span className="text-[13.5px] text-[#7c8490] tabular-nums">{memberId}</span>
              <button
                type="button"
                onClick={handleCopyId}
                aria-label="Copy member ID"
                className="p-1 -m-1 text-[#eab308] hover:text-[#ca8a04] transition-colors cursor-pointer"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Credit Score Gauge */}
        <div className="flex flex-col items-center shrink-0">
          <div className="relative w-[64px] h-[48px] flex items-center justify-center">
            <svg viewBox="0 0 64 52" className="w-full h-full" aria-hidden="true">
              <path
                d="M11 42 A 23 23 0 1 1 53 42"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path d="M26 42L24 49L28 46.5L30 49.5L31 42Z" fill="#fcd34d" />
              <path d="M38 42L40 49L36 46.5L34 49.5L33 42Z" fill="#fcd34d" />
            </svg>
            <span className="absolute top-[15px] text-[16px] font-bold text-[#e09316] tabular-nums">
              {creditScore}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#d97706] -mt-0.5 whitespace-nowrap">
            ক্রেডিট স্কোর
          </span>
        </div>
      </div>

      {/* Card 2: Account Balance & VIP Card */}
      <div className="rounded-[14px] bg-gradient-to-r from-[#fffef6] via-[#fff8da] to-[#fff1b8] px-4 py-4 shadow-[0_4px_14px_rgba(236,192,34,0.12)] border border-[#f8e69a]/70 relative overflow-hidden">
        {/* Subtle pale-gold wallet watermark on right */}
        <svg
          viewBox="0 0 120 100"
          className="w-[104px] h-[88px] absolute right-4 bottom-2 text-[#e6c34e]/25 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          aria-hidden="true"
        >
          <path d="M20 28L82 14V28" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="16" y="28" width="84" height="58" rx="10" />
          <circle cx="32" cy="57" r="4" fill="currentColor" stroke="none" />
        </svg>

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] text-[#7c7c75]">অ্যাকাউন্ট ব্যালেন্স</span>
            <span className="bg-[#f4c616] text-[#18181b] text-[12px] font-medium px-3.5 py-0.5 rounded-full">
              VIP
            </span>
          </div>

          <div className="flex items-center gap-2 mt-1.5">
            <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
              <ellipse cx="10" cy="14.5" rx="7" ry="2.6" fill="#d99b08" />
              <ellipse cx="10" cy="13.5" rx="7" ry="2.5" fill="#facc15" />
              <ellipse cx="10" cy="10.5" rx="7" ry="2.5" fill="#d99b08" />
              <ellipse cx="10" cy="9.5" rx="7" ry="2.5" fill="#fde047" />
            </svg>
            <span className="text-[22px] font-bold text-[#e6b31e] tabular-nums leading-none">
              BDT {balance.toFixed(2)}
            </span>
          </div>

          <p className="text-[12.5px] text-[#7c7c75] mt-3.5">মোট কমিশন আয়</p>
          <p className="text-[16px] font-semibold text-[#e6b31e] tabular-nums mt-0.5">
            BDT {totalCommission.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Recharge & Withdraw Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onRechargeClick}
          className="h-[46px] rounded-[10px] bg-[#f4c616] hover:bg-[#e8ba10] active:scale-[0.99] text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
        >
          <Wallet className="w-[18px] h-[18px] text-[#713f12]" strokeWidth={1.8} />
          <span>রিচার্জ</span>
        </button>

        <button
          type="button"
          onClick={onWithdrawClick}
          className="h-[46px] rounded-[10px] bg-[#fdfbf5] hover:bg-white border border-[#f5e7b8] active:scale-[0.99] text-[#eab308] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[19px] h-[19px] text-[#eab308]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="5" rx="1.5" />
            <path d="M7 9v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9" />
            <path d="M12 12v5m-2-2 2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>উত্তোলন</span>
        </button>
      </div>

      {/* Promotional Lucky Wheel Banner */}
      <button
        type="button"
        onClick={() => {
          setLotteryResult(null);
          setLotteryOpen(true);
        }}
        className="w-full h-[118px] sm:h-[136px] rounded-[14px] overflow-hidden relative shadow-sm cursor-pointer text-left group"
      >
        <img
          src="./src/assets/images/lottery_promo_banner_1796921419602.jpg"
          alt="Lucky Prize Wheel Promotion"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />

        {/* Right Prize Wheel Overlay */}
        <svg
          viewBox="0 0 120 120"
          className="w-[106px] h-[106px] sm:w-[122px] sm:h-[122px] absolute right-2.5 top-1/2 -translate-y-1/2 drop-shadow-md transition-transform group-hover:scale-105"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="56" fill="#ff5722" stroke="#ffe082" strokeWidth="4" />
          <circle cx="60" cy="60" r="49" fill="#ffffff" />
          <path d="M60 60 L60 11 A49 49 0 0 1 106 43 Z" fill="#fff8e1" />
          <path d="M60 60 L106 43 A49 49 0 0 1 89 100 Z" fill="#ffe0b2" />
          <path d="M60 60 L89 100 A49 49 0 0 1 31 100 Z" fill="#fff8e1" />
          <path d="M60 60 L31 100 A49 49 0 0 1 14 43 Z" fill="#ffe0b2" />
          <path d="M60 60 L14 43 A49 49 0 0 1 60 11 Z" fill="#fff8e1" />
          <circle cx="60" cy="60" r="11" fill="#ef4444" stroke="#facc15" strokeWidth="2.5" />
          <text x="60" y="25" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#c2410c">$50</text>
          <text x="90" y="55" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#c2410c">iPhone 17</text>
          <text x="60" y="96" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#c2410c">Macbook</text>
          <text x="29" y="55" textAnchor="middle" fontSize="6" fontWeight="700" fill="#c2410c">$200</text>
        </svg>

        {/* Bottom-left Golden Pill CTA */}
        <span className="absolute left-4 bottom-3 bg-gradient-to-r from-[#facc15] to-[#eab308] text-white text-[13px] font-semibold px-4 py-1.5 rounded-full shadow-md">
          Empieza la loteria
        </span>
      </button>

      {/* 6-Item White Menu List */}
      <div className="bg-white rounded-[14px] divide-y divide-slate-100 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                if (item.key === 'funds') {
                  onOpenFundDetails();
                } else {
                  setActiveMenu(item.key);
                }
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer first:rounded-t-[14px] last:rounded-b-[14px]"
            >
              <span className="flex items-center gap-3.5 text-[#1f2937]">
                <Icon className="w-[19px] h-[19px] text-[#1f2937]" strokeWidth={1.7} />
                <span className="text-[14.5px] font-normal">{item.label}</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" strokeWidth={1.9} />
            </button>
          );
        })}
      </div>

      {/* Bottom Solid Gold Logout Button */}
      <button
        type="button"
        onClick={onLogout}
        className="w-full h-[48px] rounded-[10px] bg-[#f4c616] hover:bg-[#e8ba10] active:scale-[0.99] text-white font-semibold text-[15.5px] flex items-center justify-center shadow-xs transition-all cursor-pointer"
      >
        লগ আউট
      </button>

      {/* Menu Sub-Modal (Centered) */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setActiveMenu(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[380px] bg-white rounded-[22px] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-[17px] font-semibold text-[#111827]">
                  {menuItems.find((m) => m.key === activeMenu)?.label}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveMenu(null)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeMenu === 'personal' && (
                <div className="rounded-xl bg-[#f8fafc] border border-slate-100 p-3.5 space-y-2 text-[13.5px] mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500">নাম</span>
                    <span className="font-medium text-[#111827]">{user.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ফোন</span>
                    <span className="font-medium text-[#111827] tabular-nums">{phoneDisplay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ইমেইল</span>
                    <span className="font-medium text-[#111827]">{user.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ইউজার আইডি</span>
                    <span className="font-medium text-[#111827] tabular-nums">{memberId}</span>
                  </div>
                </div>
              )}

              {activeMenu === 'wallet' && (
                <p className="text-[14px] text-slate-600 mb-4">
                  আপনার মোবাইল ব্যাংকিং / কার্ড অ্যাকাউন্ট ({phoneDisplay}) উত্তোলনের জন্য সংযুক্ত রয়েছে।
                </p>
              )}

              {activeMenu === 'password' && (
                <p className="text-[14px] text-slate-600 mb-4">
                  নিরাপত্তার জন্য পাসওয়ার্ড পরিবর্তন করতে লগইন পেজের &ldquo;Forgot password&rdquo; ব্যবহার করুন অথবা কাস্টমার সার্ভিসে যোগাযোগ করুন।
                </p>
              )}

              {activeMenu === 'address' && (
                <p className="text-[14px] text-slate-600 mb-4">
                  ডিফল্ট ডেলিভারি অঞ্চল: ঢাকা, বাংলাদেশ।
                </p>
              )}

              {activeMenu === 'support' && (
                <p className="text-[14px] text-slate-600 mb-4">
                  যেকোনো সহায়তার জন্য প্রতিদিন সকাল ৯টা থেকে রাত ১০টা পর্যন্ত আমাদের সাপোর্ট টিম সক্রিয় থাকে।
                </p>
              )}

              <button
                type="button"
                onClick={() => setActiveMenu(null)}
                className="w-full h-[46px] rounded-[12px] bg-[#f4c616] hover:bg-[#e5b810] text-white font-semibold text-[14.5px] cursor-pointer transition-colors"
              >
                বন্ধ করুন
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Lucky Wheel Modal (Centered) */}
      <AnimatePresence>
        {lotteryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setLotteryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[360px] bg-white rounded-[22px] p-5 shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[17px] font-semibold text-[#111827]">লাকি লটারি স্পিন</h3>
                <button
                  type="button"
                  onClick={() => setLotteryOpen(false)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-4 flex flex-col items-center">
                <div
                  className="w-40 h-40 rounded-full border-4 border-[#f4c616] shadow-md flex items-center justify-center bg-gradient-to-tr from-amber-100 via-white to-orange-100 transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${wheelAngle}deg)` }}
                >
                  <span className="text-[15px] font-bold text-[#ea580c]">VIP স্পিন</span>
                </div>

                {lotteryResult && (
                  <p className="mt-4 text-[15px] font-semibold text-[#16a34a]">
                    অভিনন্দন! আপনি পেয়েছেন: {lotteryResult}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSpinWheel}
                className="w-full h-[46px] rounded-[12px] bg-[#f4c616] hover:bg-[#e5b810] text-white font-semibold text-[15px] cursor-pointer transition-colors"
              >
                স্পিন করুন
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
