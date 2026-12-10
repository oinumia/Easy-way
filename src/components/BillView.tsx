import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

export interface TransactionRecord {
  id: string;
  title: string;
  amount: number;
  type: 'credit' | 'debit';
  category?: 'recharge' | 'withdraw' | 'commission';
  createdAt: string;
}

interface BillViewProps {
  transactions: TransactionRecord[];
  onBack: () => void;
}

export const BillView: React.FC<BillViewProps> = ({ transactions, onBack }) => {
  const [activeSubTab, setActiveSubTab] = useState<'recharge' | 'withdraw'>('recharge');

  const filteredRecords = transactions.filter((item) => {
    if (activeSubTab === 'recharge') {
      return item.category === 'recharge' || item.title === 'অ্যাকাউন্ট রিচার্জ';
    }
    return item.category === 'withdraw' || item.title === 'ব্যালেন্স উত্তোলন';
  });

  return (
    <div className="portal-system-font min-h-screen w-full bg-[#f8f9fa] text-[#111827] flex flex-col">
      {/* Top Bar */}
      <header className="w-full bg-white h-[52px] px-3 flex items-center justify-between sticky top-0 z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to account"
          className="w-10 h-10 -ml-1 flex items-center justify-center text-[#111827] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={1.85} />
        </button>

        <h1 className="text-[17.5px] font-medium text-[#111827] tracking-[-0.01em]">
          বিল
        </h1>

        <div className="w-10" aria-hidden="true" />
      </header>

      {/* Main Content */}
      <div className="w-full max-w-2xl mx-auto px-3.5 pt-3 pb-10 flex-1">
        {/* 2-Tab Segmented Switcher */}
        <div className="bg-white rounded-[9px] grid grid-cols-2 overflow-hidden shadow-[0_1px_6px_rgba(0,0,0,0.04)] border border-slate-100/90">
          <button
            type="button"
            onClick={() => setActiveSubTab('recharge')}
            className={`h-[42px] rounded-[8px] text-[15px] font-medium transition-colors cursor-pointer ${
              activeSubTab === 'recharge'
                ? 'bg-[#f4c616] text-white'
                : 'bg-transparent text-[#111827] hover:bg-slate-50'
            }`}
          >
            রিচার্জ
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('withdraw')}
            className={`h-[42px] rounded-[8px] text-[15px] font-medium transition-colors cursor-pointer ${
              activeSubTab === 'withdraw'
                ? 'bg-[#f4c616] text-white'
                : 'bg-transparent text-[#111827] hover:bg-slate-50'
            }`}
          >
            উত্তোলন
          </button>
        </div>

        {/* Records List */}
        {filteredRecords.length > 0 && (
          <div className="mt-3 space-y-2.5">
            {filteredRecords.map((record) => (
              <div
                key={record.id}
                className="bg-white rounded-[12px] px-4 py-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[14.5px] font-medium text-[#111827] truncate">
                    {record.title}
                  </p>
                  <p className="text-[12px] text-[#6b7280] tabular-nums mt-1">
                    {record.createdAt} • {record.id}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`text-[15px] font-semibold tabular-nums ${
                      activeSubTab === 'recharge' ? 'text-[#16a34a]' : 'text-[#ef4444]'
                    }`}
                  >
                    {activeSubTab === 'recharge' ? '+' : '-'}BDT {record.amount.toFixed(2)}
                  </p>
                  <p className="text-[11.5px] text-[#6b7280] mt-0.5">সম্পন্ন</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty / End-of-List Indicator */}
        <p className="text-center text-[14px] text-[#6b7280] mt-6 select-none">
          No more
        </p>
      </div>
    </div>
  );
};
