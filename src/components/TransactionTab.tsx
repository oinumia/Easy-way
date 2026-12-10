import React, { useEffect, useState } from 'react';
import { CheckCircle2, Sparkles, Volume2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface ShowcaseTaskItem {
  id: string;
  title: string;
  priceBdt: number;
  image: string;
  partner: string;
}

const SHOWCASE_ITEMS: ShowcaseTaskItem[] = [
  {
    id: 'task-earrings',
    title: 'Womens Earrings',
    priceBdt: 51.55,
    image: './src/assets/images/product_womens_earrings_1796921419729.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'task-snitch',
    title: 'Necklace charm - snitch',
    priceBdt: 54.23,
    image: './src/assets/images/product_snitch_jewelry_1796921097429.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'task-blossom',
    title: 'blossom tree - braclet',
    priceBdt: 57.12,
    image: './src/assets/images/product_blossom_bracelet_1796921816341.jpg',
    partner: 'PriyoShop',
  },
  {
    id: 'task-wooden',
    title: 'Wooden necklace - su...',
    priceBdt: 59.58,
    image: './src/assets/images/product_wooden_necklace_1796921818100.jpg',
    partner: 'Daraz',
  },
  {
    id: 'task-folding',
    title: 'Foldable Holder',
    priceBdt: 55.66,
    image: './src/assets/images/product_folding_stand_1796921816882.jpg',
    partner: 'Pickaboo',
  },
  {
    id: 'task-cat-ring',
    title: 'Cat Decor Ring',
    priceBdt: 56.89,
    image: './src/assets/images/product_cat_ring_1796920724063.jpg',
    partner: 'Daraz',
  },
  {
    id: 'task-phone-stand',
    title: 'Adjustable Stand',
    priceBdt: 62.4,
    image: './src/assets/images/product_phone_holder_1796920723570.jpg',
    partner: 'Pickaboo',
  },
];

const ANNOUNCEMENTS = [
  '013263***** উত্তোলন: 94158 BDT 🧧 সময়: 10-07',
  '016246***** উত্তোলন: 27730 BDT 🧧 সময়: 05-29',
  '017756***** উত্তোলন: 27259 BDT 🧧 সময়: 08-12',
  '016063***** উত্তোলন: 50483 BDT 🧧 সময়: 09-27',
];

interface TransactionTabProps {
  balance: number;
  totalCommission: number;
  completedTasks: number;
  profitRatePercent: number;
  memberTier: string;
  onCompleteTaskOrder: (item: ShowcaseTaskItem, commissionEarned: number) => void;
}

export const TransactionTab: React.FC<TransactionTabProps> = ({
  balance,
  totalCommission,
  completedTasks,
  profitRatePercent,
  memberTier,
  onCompleteTaskOrder,
}) => {
  const [noticeIdx, setNoticeIdx] = useState(0);
  const [matching, setMatching] = useState(false);
  const [matchingStage, setMatchingStage] = useState(0);
  const [previewIdx, setPreviewIdx] = useState(1);
  const [matchedItem, setMatchedItem] = useState<ShowcaseTaskItem | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNoticeIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!matching) return;

    const previewTimer = window.setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 240);

    const stageTimer = window.setTimeout(() => {
      setMatchingStage(1);
    }, 780);

    const finishTimer = window.setTimeout(() => {
      const candidates = SHOWCASE_ITEMS.slice(1);
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      setMatching(false);
      setMatchingStage(0);
      setMatchedItem(picked);
    }, 1650);

    return () => {
      window.clearInterval(previewTimer);
      window.clearTimeout(stageTimer);
      window.clearTimeout(finishTimer);
    };
  }, [matching]);

  const handleStartConfiguration = () => {
    setMatchedItem(null);
    setMatchingStage(0);
    setMatching(true);
  };

  const matchedCommission = matchedItem
    ? Number(((matchedItem.priceBdt * profitRatePercent) / 100).toFixed(2))
    : 0;

  const isPopupOpen = matching || matchedItem !== null;

  return (
    <div className="space-y-3.5 pb-4 max-w-2xl mx-auto">
      {/* Order Completed Toast Banner */}
      <AnimatePresence>
        {successNotice && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="rounded-[12px] bg-[#ecfdf5] border border-[#86efac] px-3.5 py-2.5 flex items-center gap-2 text-[13.5px] font-medium text-[#15803d] shadow-xs"
          >
            <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
            <span>{successNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Payout Announcement Bar */}
      <div className="rounded-[10px] bg-gradient-to-r from-[#fffef6]/90 to-[#fff6ce]/90 border border-[#f8e69a]/75 px-3.5 py-2 flex items-center gap-2.5 shadow-xs overflow-hidden">
        <Volume2 className="w-[17px] h-[17px] text-[#eab308]/85 shrink-0" strokeWidth={1.9} />
        <div className="relative h-[20px] flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={noticeIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] text-[#ca8a04] tabular-nums truncate leading-[20px]"
            >
              {ANNOUNCEMENTS[noticeIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Account Balance Card */}
      <div className="rounded-[14px] bg-gradient-to-r from-[#fffef6] via-[#fff8da] to-[#fff1b8] px-4 py-4 shadow-[0_4px_14px_rgba(236,192,34,0.12)] border border-[#f8e69a]/70 relative overflow-hidden">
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
          <p className="text-[13px] text-[#7c7c75]">অ্যাকাউন্ট ব্যালেন্স</p>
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

      {/* Product Showcase Strip + Primary CTA Card */}
      <div className="bg-white rounded-[16px] px-3 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="relative w-full overflow-hidden -mx-1 px-1">
          <div className="portal-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="flex items-start gap-3 pr-3">
                {SHOWCASE_ITEMS.map((item) => (
                  <button
                    key={`${dupIndex}-${item.id}`}
                    type="button"
                    onClick={() => setMatchedItem(item)}
                    className="w-[112px] sm:w-[132px] shrink-0 text-center group cursor-pointer"
                  >
                    <div className="w-full aspect-square rounded-[10px] overflow-hidden bg-slate-100 mb-2 border border-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <p className="text-[12px] text-[#374151] truncate px-1">{item.title}</p>
                    <p className="text-[15px] font-bold text-[#111827] tabular-nums mt-0.5">
                      BDT {item.priceBdt.toFixed(2)}
                    </p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleStartConfiguration}
          disabled={matching}
          className="mt-4 w-full h-[50px] rounded-full bg-[#f4c616] hover:bg-[#e5b810] active:scale-[0.99] text-white font-semibold text-[16.5px] shadow-[0_6px_16px_rgba(244,198,22,0.32)] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-80"
        >
          <span>একক স্টার্ট কনফিগারেশন</span>
        </button>
      </div>

      {/* Task Statistics Card */}
      <div className="rounded-[14px] bg-gradient-to-br from-[#fffef6] via-[#fff8da] to-[#fff0b3] px-4 py-4 shadow-[0_4px_14px_rgba(236,192,34,0.12)] border border-[#f8e69a]/70">
        <div className="grid grid-cols-2 gap-4 pb-3.5 border-b border-[#e6b31e]/20 text-center">
          <div>
            <p className="text-[22px] font-bold text-[#e6b31e] tabular-nums leading-tight">
              {completedTasks}
            </p>
            <p className="text-[13px] text-[#c59a27] mt-1">মোট টাস্ক সংখ্যা</p>
          </div>
          <div>
            <p className="text-[22px] font-bold text-[#e6b31e] tabular-nums leading-tight">
              {completedTasks}
            </p>
            <p className="text-[13px] text-[#c59a27] mt-1">সম্পন্ন টাস্ক সংখ্যা</p>
          </div>
        </div>

        <div className="pt-3.5 space-y-2.5 text-[14px]">
          <div className="flex items-center justify-between">
            <span className="text-[#c59a27]">লাভের হার</span>
            <span className="text-[#e6b31e] font-medium tabular-nums">
              {profitRatePercent}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#c59a27]">সদস্য স্তর</span>
            <span className="text-[#e6b31e] font-medium">{memberTier}</span>
          </div>
        </div>
      </div>

      {/* Centered Animated Matching & Confirmation Popup */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            key="matching-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => {
              if (!matching) setMatchedItem(null);
            }}
          >
            <motion.div
              key={matching ? 'matching-state' : 'matched-state'}
              initial={{ opacity: 0, scale: 0.93, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[360px] bg-white rounded-[22px] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
              onClick={(e) => e.stopPropagation()}
            >
              {matching ? (
                <div className="py-4 flex flex-col items-center text-center">
                  {/* Animated Radar Ring + Cycling Product Thumbnail */}
                  <div className="relative w-[108px] h-[108px] flex items-center justify-center mb-5">
                    <motion.div
                      animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0.1, 0.55] }}
                      transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border-2 border-[#f4c616]"
                    />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-1.5 rounded-full border-[3px] border-transparent border-t-[#f4c616] border-r-[#fde047]"
                    />
                    <div className="w-[76px] h-[76px] rounded-full overflow-hidden border-2 border-white shadow-md bg-slate-100">
                      <img
                        src={SHOWCASE_ITEMS[previewIdx].image}
                        alt="Matching product"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ca8a04] mb-1">
                    <Sparkles className="w-4 h-4 text-[#eab308]" />
                    <span>{matchingStage === 0 ? 'ম্যাচিং হচ্ছে...' : 'অর্ডার প্রস্তুত হচ্ছে...'}</span>
                  </div>

                  <p className="text-[13px] text-slate-500">
                    {matchingStage === 0
                      ? 'সিস্টেম আপনার অ্যাকাউন্টের জন্য সেরা অর্ডার খুঁজছে'
                      : 'কমিশন ও পণ্যের তথ্য যাচাই করা হচ্ছে'}
                  </p>

                  {/* Smooth animated progress bar */}
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-4">
                    <motion.div
                      initial={{ width: '12%' }}
                      animate={{ width: '96%' }}
                      transition={{ duration: 1.55, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#facc15] to-[#eab308]"
                    />
                  </div>
                </div>
              ) : (
                matchedItem && (
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#16a34a]" />
                        <h3 className="text-[16.5px] font-semibold text-[#111827]">
                          অর্ডার ম্যাচ সম্পন্ন
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMatchedItem(null)}
                        aria-label="Close"
                        className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3.5 mb-4">
                      <img
                        src={matchedItem.image}
                        alt={matchedItem.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
                      />
                      <div className="min-w-0">
                        <p className="text-[12px] font-medium text-[#ca9a04]">
                          {matchedItem.partner}
                        </p>
                        <p className="text-[15px] font-semibold text-[#111827] truncate">
                          {matchedItem.title}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#f8fafc] border border-slate-100 p-3.5 space-y-2 text-[13.5px] mb-5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">অর্ডারের মূল্য</span>
                        <span className="font-bold text-[#111827] tabular-nums">
                          BDT {matchedItem.priceBdt.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">লাভের হার</span>
                        <span className="font-semibold text-[#ca9a04] tabular-nums">
                          {profitRatePercent}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">প্রাপ্ত কমিশন</span>
                        <span className="font-semibold text-[#16a34a] tabular-nums">
                          +BDT {matchedCommission.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const earned = matchedCommission;
                        onCompleteTaskOrder(matchedItem, earned);
                        setMatchedItem(null);
                        setSuccessNotice(
                          `অর্ডার জমা সফল! +BDT ${earned.toFixed(2)} কমিশন যোগ হয়েছে।`,
                        );
                        window.setTimeout(() => setSuccessNotice(null), 2800);
                      }}
                      className="w-full h-[46px] rounded-[12px] bg-[#f4c616] hover:bg-[#e5b810] text-white font-semibold text-[15px] cursor-pointer transition-colors"
                    >
                      অর্ডার জমা দিন
                    </button>
                  </div>
                )
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
