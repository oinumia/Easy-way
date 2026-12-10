import React, { useEffect, useState } from 'react';
import { Check, Copy, Wallet } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';

interface HomeTopSectionProps {
  phoneDisplay: string;
  memberId: string;
  balance: number;
  creditScore: number;
  onRechargeClick: () => void;
  onWithdrawClick: () => void;
}

export const HomeTopSection: React.FC<HomeTopSectionProps> = ({
  phoneDisplay,
  memberId,
  balance,
  creditScore,
  onRechargeClick,
  onWithdrawClick,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyMemberId = async () => {
    try {
      await navigator.clipboard.writeText(memberId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="space-y-3.5">
      {/* Top Centered Header */}
      <h1 className="text-[18px] font-medium text-[#1e2228] text-center pt-1 pb-0.5">
        শপিং মল
      </h1>

      {/* Hero Carousel Banner */}
      <div className="relative w-full h-[176px] sm:h-[224px] lg:h-[250px] rounded-[14px] overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.08)] bg-[#0f172a]">
        <img
          src={activeSlide.image}
          alt={activeSlide.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-opacity duration-300"
        />

        {/* Subtle architectural signage / scrim matching the eBay campus banner */}
        {activeSlide.showEbaySign && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-none select-none flex items-center gap-3 px-3 py-1 rounded-md bg-slate-950/35 backdrop-blur-[2px]">
            <span className="font-extrabold text-[22px] sm:text-[26px] tracking-tighter leading-none drop-shadow">
              <span className="text-[#ef4444]">e</span>
              <span className="text-[#3b82f6]">b</span>
              <span className="text-[#facc15]">a</span>
              <span className="text-[#22c55e]">y</span>
            </span>
            <span className="font-extrabold text-[22px] sm:text-[26px] tracking-tighter leading-none drop-shadow">
              <span className="text-[#ef4444]">e</span>
              <span className="text-[#3b82f6]">b</span>
              <span className="text-[#facc15]">a</span>
              <span className="text-[#22c55e]">y</span>
            </span>
          </div>
        )}

        {/* Carousel Indicators */}
        <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-10">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === slideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isCurrent ? 'w-4 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* User Profile & Credit Score Card */}
      <div className="rounded-[14px] bg-gradient-to-r from-[#fffef6] via-[#fff8da] to-[#fff1b8] px-4 py-3.5 shadow-[0_5px_14px_rgba(236,192,34,0.16)] border border-[#f8e69a]/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Stylized 3D Avatar */}
          <div className="w-[66px] h-[66px] rounded-full bg-gradient-to-b from-[#d8e8f8] to-[#b5d4f1] border-2 border-white shadow-xs overflow-hidden shrink-0 flex items-end justify-center">
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <defs>
                <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fde0c6" />
                  <stop offset="100%" stopColor="#f3b892" />
                </linearGradient>
              </defs>
              {/* Shoulders */}
              <path d="M12 64C12 50 20 44 32 44C44 44 52 50 52 64H12Z" fill="url(#shirtGrad)" />
              {/* Head */}
              <circle cx="32" cy="27" r="13.5" fill="url(#skinGrad)" />
              {/* Hair */}
              <path
                d="M18.5 26C18.5 16.8 24.5 12 32.5 12C40.5 12 45.5 17 45.5 25C43 21.5 39 20 34.5 20C29.5 20 26 23 21.5 24.5C19.8 25 19 25.5 18.5 26Z"
                fill="#242c44"
              />
            </svg>
          </div>

          {/* Phone, ID & Balance */}
          <div className="min-w-0">
            <p className="text-[15.5px] font-medium text-[#2d333b] tabular-nums truncate">
              {phoneDisplay}
            </p>

            <div className="flex items-center gap-1.5 mt-1">
              <span className="inline-flex items-center justify-center px-1 py-[1px] text-[9.5px] font-bold text-[#6b7280] border border-[#9ca3af]/80 rounded-[3px] leading-none">
                ID
              </span>
              <span className="text-[13.5px] text-[#7c8490] tabular-nums">{memberId}</span>
              <button
                type="button"
                onClick={handleCopyMemberId}
                aria-label="Copy member ID"
                className="p-1 -m-1 text-[#eab308] hover:text-[#ca8a04] transition-colors cursor-pointer"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center gap-1.5 mt-1.5">
              {/* Stacked Golden Coins Icon */}
              <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
                <ellipse cx="10" cy="14.5" rx="7" ry="2.6" fill="#d99b08" />
                <ellipse cx="10" cy="13.5" rx="7" ry="2.5" fill="#facc15" />
                <ellipse cx="10" cy="10.5" rx="7" ry="2.5" fill="#d99b08" />
                <ellipse cx="10" cy="9.5" rx="7" ry="2.5" fill="#fde047" />
              </svg>
              <span className="text-[17.5px] font-bold text-[#e6b31e] tabular-nums leading-none">
                BDT {balance.toFixed(2)}
              </span>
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
              {/* Subtle badge ribbons */}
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
          <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] text-[#eab308]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3" y="4" width="18" height="5" rx="1.5" />
            <path d="M7 9v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9" />
            <path d="M12 12v5m-2-2 2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>উত্তোলন</span>
        </button>
      </div>

      {/* Top-Selling Products Section Title */}
      <div className="flex items-center gap-2 pt-1.5">
        <span className="w-[4px] h-[18px] rounded-full bg-[#ecc022]" aria-hidden="true" />
        <h2 className="text-[16px] font-semibold text-[#18181b]">আজকের সর্বাধিক বিক্রিত পণ্য</h2>
      </div>
    </div>
  );
};
