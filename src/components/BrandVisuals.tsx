import React from 'react';
import { PartnerItem, VipTierItem } from '../data/catalog';

export const KingleenCableArt: React.FC = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full bg-white" aria-hidden="true">
    <rect width="120" height="120" fill="#ffffff" />
    {/* Left USB-A connector */}
    <rect x="29" y="24" width="20" height="16" rx="1.5" fill="#d1d5db" stroke="#6b7280" strokeWidth="1" />
    <rect x="33" y="28" width="4" height="4" fill="#6b7280" />
    <rect x="41" y="28" width="4" height="4" fill="#6b7280" />
    <rect x="26" y="40" width="26" height="4" rx="1" fill="#b45309" />
    <rect x="27" y="44" width="24" height="22" rx="3" fill="#27272a" />
    <rect x="34" y="66" width="10" height="42" rx="2" fill="#18181b" />
    {/* Right USB-C connector */}
    <rect x="74" y="28" width="12" height="12" rx="2" fill="#d1d5db" stroke="#6b7280" strokeWidth="1" />
    <rect x="70" y="40" width="20" height="4" rx="1" fill="#b45309" />
    <rect x="71" y="44" width="18" height="20" rx="3" fill="#27272a" />
    <rect x="76" y="64" width="8" height="44" rx="2" fill="#18181b" />
  </svg>
);

export const PartnerTileArt: React.FC<{ brand: PartnerItem['brand'] }> = ({ brand }) => {
  switch (brand) {
    case 'daraz':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#ff7a00] to-[#f25200] flex flex-col items-center justify-center p-2 relative overflow-hidden">
          <div className="absolute -right-3 -top-3 w-12 h-12 rounded-full bg-white/15" />
          <span className="text-white font-bold text-[17px] tracking-tight leading-none">daraz</span>
          <span className="text-[7px] text-white/85 mt-1 tracking-wide">South Asia&apos;s Marketplace</span>
        </div>
      );
    case 'ebay':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#1f2937] via-[#1e3a2f] to-[#0f172a] flex items-center justify-center p-2 relative overflow-hidden">
          <div className="flex items-baseline font-extrabold text-[20px] tracking-tighter -rotate-6 select-none">
            <span className="text-[#ef4444]">e</span>
            <span className="text-[#3b82f6]">b</span>
            <span className="text-[#facc15]">a</span>
            <span className="text-[#22c55e]">y</span>
          </div>
        </div>
      );
    case 'tiktok':
      return (
        <div className="w-full h-full bg-[#18181b] flex items-center justify-between px-2.5 py-2 relative overflow-hidden">
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-[11px]">TikTok</span>
            <span className="text-white/90 font-semibold text-[10px] tracking-wider">SHOP</span>
          </div>
          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shrink-0">
            <span className="text-[#111827] font-black text-[13px]">♪</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#25f4ee] via-white to-[#fe2c55]" />
        </div>
      );
    case 'aliexpress':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#ea580c] flex items-center justify-center p-2 relative overflow-hidden">
          <div className="absolute -left-2 -bottom-2 w-10 h-10 rounded-full bg-amber-400/20" />
          <span className="text-white font-bold text-[14px] tracking-tight drop-shadow-sm">
            AliExpress
          </span>
        </div>
      );
    case 'noon':
      return (
        <div className="w-full h-full bg-[#fef014] flex items-center justify-center gap-1.5 p-2 relative overflow-hidden">
          <div className="w-6 h-7 rounded bg-[#ef4444] flex items-center justify-center text-[9px] font-bold text-white shadow-sm">
            noon
          </div>
          <div className="w-6 h-7 rounded bg-[#18181b] flex items-center justify-center text-[7px] font-bold text-white shadow-sm">
            NAMSHI
          </div>
        </div>
      );
    case 'shein':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#e5e7eb] to-[#cbd5e1] flex items-center justify-center p-2">
          <span className="text-[#111827] font-bold text-[18px] tracking-[0.22em]">SHEIN</span>
        </div>
      );
  }
};

export const VipBannerArt: React.FC<{ brand: VipTierItem['brand'] }> = ({ brand }) => {
  switch (brand) {
    case 'priyoshop':
      return (
        <div className="w-full h-full flex flex-col">
          <div className="flex-1 bg-[#f0142f] flex flex-col items-center justify-center pt-3 pb-2">
            <svg viewBox="0 0 48 48" className="w-10 h-10 mb-1" aria-hidden="true">
              <path
                d="M16 15V12C16 7.6 19.6 4 24 4C28.4 4 32 7.6 32 12V15"
                stroke="#ffffff"
                strokeWidth="3.2"
                fill="none"
                strokeLinecap="round"
              />
              <rect x="9" y="14" width="30" height="27" rx="4" fill="#ffffff" />
              <path
                d="M24 33C24 33 17 28.4 17 23.8C17 21.6 18.8 20 20.8 20C22.2 20 23.3 20.8 24 21.8C24.7 20.8 25.8 20 27.2 20C29.2 20 31 21.6 31 23.8C31 28.4 24 33 24 33Z"
                fill="#f0142f"
              />
            </svg>
            <span className="text-white font-bold text-[13px] tracking-tight">PriyoShop</span>
          </div>
          <div className="h-[44px] bg-white flex items-center justify-center border-b border-slate-100">
            <span className="text-[#111827] font-extrabold text-[17px] tracking-tight">Retail</span>
          </div>
        </div>
      );
    case 'daraz':
      return (
        <div className="w-full h-full bg-[#f85606] flex flex-col items-center justify-between px-2.5 pt-4 pb-2.5 text-center text-white">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 40 40" className="w-9 h-9 mb-1" aria-hidden="true">
              <path
                d="M8 10L20 4L32 10V26L20 34L8 26V10Z"
                fill="#ffffff"
              />
              <path d="M16 13L26 19L16 25V13Z" fill="#f85606" />
            </svg>
            <span className="font-extrabold text-[22px] leading-none tracking-tight">Daraz</span>
          </div>
          <div className="leading-tight">
            <p className="text-[9.5px] font-bold tracking-wide">NO. 1 ONLINE</p>
            <p className="text-[9.5px] font-bold tracking-wide">SHOPPING PLATFORM</p>
          </div>
          <p className="text-[7px] font-semibold tracking-wider opacity-90">
            ANYTHING. ANYTIME. <span className="bg-white text-[#f85606] px-1 rounded-sm">SHOP</span> DARAZ
          </p>
        </div>
      );
    case 'ajkerdeal':
      return (
        <div className="w-full h-full bg-[#ee5822] flex items-center justify-center px-2">
          <div className="flex items-center gap-1">
            <span className="text-white text-[18px] font-medium tracking-tight">ajker</span>
            <div className="w-[62px] h-[62px] rounded-full bg-white flex flex-col items-center justify-center leading-none shadow-sm">
              <span className="text-[#ee5822] font-bold text-[19px] tracking-tight">deal</span>
              <span className="text-[#ee5822] font-semibold text-[9px] self-end mr-2">.com</span>
            </div>
          </div>
        </div>
      );
    case 'rokomari':
      return (
        <div className="w-full h-full bg-[#f4f4f5] flex flex-col items-center justify-center px-2.5 text-center">
          <div className="text-[20px] font-extrabold tracking-tight leading-none">
            <span className="text-[#dc2626]">র</span>
            <span className="text-[#f59e0b]">ক</span>
            <span className="text-[#16a34a]">মা</span>
            <span className="text-[#2563eb]">রি</span>
            <span className="text-[10px] text-slate-600 font-semibold ml-0.5">.com</span>
          </div>
          <p className="text-[10px] text-slate-700 font-medium mt-1.5">www.rokomari.com</p>
          <div className="w-20 h-[2px] mt-3 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500" />
        </div>
      );
    case 'chaldal':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#6b7280] via-[#525b66] to-[#3f4752] flex flex-col items-center justify-center px-2 relative overflow-hidden">
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-35 pointer-events-none">
            <div className="w-7 h-9 rounded-full bg-[#e5d5c5]" />
            <div className="w-8 h-10 rounded-full bg-[#d6b38d] -mt-1" />
            <div className="w-9 h-10 rounded-full bg-[#9a5f37] -mt-1" />
          </div>
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="w-3.5 h-4.5 rounded-full bg-white inline-block" />
            <span className="text-white font-bold text-[20px] tracking-tight drop-shadow">Chaldal</span>
          </div>
        </div>
      );
    case 'pickaboo':
      return (
        <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
          <div className="w-[104px] h-[104px] rounded-full bg-[#1d346b] flex items-center justify-center relative z-10 shadow-sm">
            <span className="text-white font-semibold text-[15px] tracking-tight">Pickabôô</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#ef4444] absolute bottom-3 left-5 opacity-90" />
          <div className="w-9 h-9 rounded-full bg-[#38bdf8] absolute top-6 right-5 opacity-90" />
        </div>
      );
  }
};
