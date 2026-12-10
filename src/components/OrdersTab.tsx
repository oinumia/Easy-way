import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { KingleenCableArt } from './BrandVisuals';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  productTitle: string;
  partner: string;
  quantity: number;
  amount: number;
  commission: number;
  priceDifference: number;
  status: 'সম্পন্ন' | 'জমা বাকি';
  createdAt: string;
  image?: string;
  badgeType?: 'fcb' | 'kingleen';
}

interface OrdersTabProps {
  orders: OrderRecord[];
  totalCommission: number;
  onSubmitPendingOrder: (orderId: string) => void;
}

type OrderFilter = 'all' | 'pending' | 'completed';

const FcbCrestArt: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
    <path
      d="M8 7H32V19C32 27.5 25.5 33 20 35C14.5 33 8 27.5 8 19V7Z"
      fill="#004d98"
      stroke="#edbb00"
      strokeWidth="2.2"
    />
    <path d="M9 8H20V18H9V8Z" fill="#ffffff" />
    <path d="M14.5 8V18M9 13H20" stroke="#db0030" strokeWidth="2.4" />
    <path d="M20 8H31V18H20V8Z" fill="#edbb00" />
    <path d="M22.5 8V18M25.5 8V18M28.5 8V18" stroke="#db0030" strokeWidth="1.8" />
    <rect x="9" y="17.5" width="22" height="3.2" fill="#edbb00" />
    <path d="M12 21V31M16 21V33M20 21V34M24 21V33M28 21V31" stroke="#a50044" strokeWidth="2.6" />
    <circle cx="20" cy="27" r="3" fill="#edbb00" />
  </svg>
);

export const OrdersTab: React.FC<OrdersTabProps> = ({
  orders,
  totalCommission,
  onSubmitPendingOrder,
}) => {
  const [filter, setFilter] = useState<OrderFilter>('all');

  const filteredOrders = orders.filter((ord) => {
    if (filter === 'pending') return ord.status === 'জমা বাকি';
    if (filter === 'completed') return ord.status === 'সম্পন্ন';
    return true;
  });

  return (
    <div className="space-y-3.5 pb-4">
      {/* Top Total Commission Card */}
      <div className="rounded-[14px] bg-gradient-to-r from-[#fffef6] via-[#fff8da] to-[#fff1b8] px-4 py-3.5 shadow-[0_3px_12px_rgba(236,192,34,0.12)] border border-[#f8e69a]/60">
        <p className="text-[13px] text-[#7c7c75]">মোট কমিশন আয়</p>
        <p className="text-[20px] font-medium text-[#e6b31e] tabular-nums mt-0.5">
          BDT {totalCommission.toFixed(2)}
        </p>
      </div>

      {/* 3-Tab Filter Segmented Control */}
      <div className="bg-white rounded-[12px] p-1 grid grid-cols-3 gap-1 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`min-h-[42px] px-2 py-1.5 rounded-[9px] text-[13.5px] leading-[1.2] transition-colors cursor-pointer ${
            filter === 'all'
              ? 'bg-[#f4c616] text-white font-semibold'
              : 'text-[#374151] hover:bg-slate-50 font-normal'
          }`}
        >
          সব
        </button>

        <button
          type="button"
          onClick={() => setFilter('pending')}
          className={`min-h-[42px] px-2 py-1.5 rounded-[9px] text-[13px] leading-[1.2] text-center transition-colors cursor-pointer ${
            filter === 'pending'
              ? 'bg-[#f4c616] text-white font-semibold'
              : 'text-[#374151] hover:bg-slate-50 font-normal'
          }`}
        >
          জমা দেওয়া বাকি
        </button>

        <button
          type="button"
          onClick={() => setFilter('completed')}
          className={`min-h-[42px] px-2 py-1.5 rounded-[9px] text-[13.5px] leading-[1.2] transition-colors cursor-pointer ${
            filter === 'completed'
              ? 'bg-[#f4c616] text-white font-semibold'
              : 'text-[#374151] hover:bg-slate-50 font-normal'
          }`}
        >
          সম্পন্ন
        </button>
      </div>

      {/* Order Cards */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-[14px] p-8 text-center shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
          <p className="text-[14px] text-slate-500">এই বিভাগে কোনো অর্ডার নেই।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredOrders.map((ord) => (
            <article
              key={ord.id}
              className="bg-white rounded-[14px] p-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col"
            >
              {/* Timestamp + Status Pill */}
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="text-[13.5px] text-[#6b7280] tabular-nums">
                  {ord.createdAt}
                </span>
                <span
                  className={`text-[12px] font-medium px-3 py-0.5 rounded-full ${
                    ord.status === 'সম্পন্ন'
                      ? 'bg-[#f4c616] text-white'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {ord.status}
                </span>
              </div>

              {/* Thumbnail + Product Title */}
              <div className="flex items-center gap-3 pb-3">
                <div className="w-[46px] h-[46px] rounded-[8px] bg-[#f3f4f6] overflow-hidden shrink-0 flex items-center justify-center">
                  {ord.badgeType === 'fcb' ? (
                    <FcbCrestArt />
                  ) : ord.badgeType === 'kingleen' ? (
                    <KingleenCableArt />
                  ) : ord.image ? (
                    <img
                      src={ord.image}
                      alt={ord.productTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-slate-400" strokeWidth={1.7} />
                  )}
                </div>

                <h3 className="text-[14.5px] font-normal text-[#1f2937] leading-[1.35]">
                  {ord.productTitle}
                </h3>
              </div>

              {/* Inset Key-Value Detail Box */}
              <div className="bg-[#f8f9fb] rounded-[10px] px-3.5 py-2.5 space-y-2 text-[13.5px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7c8490]">অর্ডার নম্বর</span>
                  <span className="text-[#1f2937] font-normal tabular-nums tracking-tight">
                    {ord.orderNumber}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7c8490]">অর্ডারের সংখ্যা</span>
                  <span className="text-[#1f2937] font-normal tabular-nums">
                    {ord.quantity}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7c8490]">অর্ডারের মূল্য</span>
                  <span className="text-[#1f2937] font-normal tabular-nums">
                    BDT {ord.amount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7c8490]">কমিশন</span>
                  <span className="text-[#e6b31e] font-medium tabular-nums">
                    BDT {ord.commission}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7c8490]">মূল্যের পার্থক্য</span>
                  <span className="text-[#1f2937] font-normal tabular-nums">
                    BDT {ord.priceDifference}
                  </span>
                </div>
              </div>

              {ord.status === 'জমা বাকি' && (
                <button
                  type="button"
                  onClick={() => onSubmitPendingOrder(ord.id)}
                  className="mt-3 w-full h-10 rounded-[10px] bg-[#f4c616] hover:bg-[#e5b810] text-white text-[13.5px] font-semibold cursor-pointer transition-colors"
                >
                  অর্ডার জমা দিন
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
