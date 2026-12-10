import React, { useState } from 'react';
import {
  BookMarked,
  Building2,
  ClipboardList,
  Crown,
  Home,
  List,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PARTNERS,
  PRODUCTS,
  ProductItem,
  VIP_TIERS,
  VipTierItem,
} from '../data/catalog';
import { AccountTab } from './AccountTab';
import { UserAccount } from './AccountView';
import { BillView, TransactionRecord } from './BillView';
import { KingleenCableArt, PartnerTileArt, VipBannerArt } from './BrandVisuals';
import { HomeTopSection } from './HomeTopSection';
import { OrderRecord, OrdersTab } from './OrdersTab';
import { ShowcaseTaskItem, TransactionTab } from './TransactionTab';

export type PortalTab = 'home' | 'vip' | 'transactions' | 'orders' | 'account';

interface PortalShellProps {
  user: UserAccount;
  onLogout: () => void;
}

export const PortalShell: React.FC<PortalShellProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<PortalTab>('home');
  const [showBillView, setShowBillView] = useState<boolean>(false);
  const [balance, setBalance] = useState<number>(172.66);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedVip, setSelectedVip] = useState<VipTierItem | null>(null);
  const [infoModal, setInfoModal] = useState<'company' | 'rules' | null>(null);
  const [walletModal, setWalletModal] = useState<'recharge' | 'withdraw' | null>(null);
  const [walletAmount, setWalletAmount] = useState<string>('500');
  const [walletError, setWalletError] = useState<string>('');

  const memberId = '1285811';
  const phoneDisplay = user.email === 'demo@cn6.space' ? '01886036259' : user.phone;

  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: 'ord-1',
      orderNumber: 'WPPSOWCDKDPH',
      productTitle: 'UV Curved Glass for Moto Edge Fusion 60',
      partner: 'PriyoShop',
      quantity: 1,
      amount: 98.12,
      commission: 17.66,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: '2026-12-10 18:06:01',
      image: './src/assets/images/product_uv_curved_glass_1796921662977.jpg',
    },
    {
      id: 'ord-2',
      orderNumber: 'UQET5FUGATQD',
      productTitle: 'I Need Coffee (Metal Sticker)',
      partner: 'Daraz',
      quantity: 1,
      amount: 72.53,
      commission: 13.05,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: '2026-12-10 18:05:23',
      image: './src/assets/images/product_coffee_metal_sticker_1796921662927.jpg',
    },
    {
      id: 'ord-3',
      orderNumber: 'ANFFWPACWAIH',
      productTitle: 'FC Barcelona (Metal Sticker)',
      partner: 'Daraz',
      quantity: 1,
      amount: 73.93,
      commission: 13.3,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: '2026-12-10 18:05:16',
      badgeType: 'fcb',
    },
    {
      id: 'ord-4',
      orderNumber: 'TLJOA7N94OJ6',
      productTitle: 'cartoon cow decor ring',
      partner: 'PriyoShop',
      quantity: 1,
      amount: 83.29,
      commission: 14.99,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: '2026-12-10 18:05:09',
      image: './src/assets/images/product_cow_ring_1796921664511.jpg',
    },
    {
      id: 'ord-5',
      orderNumber: '3FNFYUGNWT3V',
      productTitle: 'Womens Earrings',
      partner: 'PriyoShop',
      quantity: 1,
      amount: 83.29,
      commission: 13.66,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: '2026-12-10 18:05:02',
      image: './src/assets/images/product_womens_earrings_1796921419729.jpg',
    },
  ]);

  const [transactions, setTransactions] = useState<TransactionRecord[]>([
    {
      id: 'TXN-5102',
      title: 'কমিশন — UV Curved Glass for Moto Edge Fusion 60',
      amount: 17.66,
      type: 'credit',
      createdAt: '2026-12-10 18:06:01',
    },
    {
      id: 'TXN-5098',
      title: 'কমিশন — FC Barcelona (Metal Sticker)',
      amount: 13.3,
      type: 'credit',
      createdAt: '2026-12-10 18:05:16',
    },
  ]);

  const totalCommission = Number(
    orders
      .filter((o) => o.status === 'সম্পন্ন')
      .reduce((sum, item) => sum + item.commission, 0)
      .toFixed(2),
  );

  const handlePlaceDemoOrder = (product: ProductItem) => {
    const commissionEarned = Number((product.priceBdt * 0.05).toFixed(2));
    const randomCode = Math.random().toString(36).substring(2, 14).toUpperCase();
    const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: randomCode,
      productTitle: product.title,
      partner: product.partner,
      quantity: 1,
      amount: product.priceBdt,
      commission: commissionEarned,
      priceDifference: 0,
      status: 'সম্পন্ন',
      createdAt: nowStr,
      image: product.image,
      badgeType: product.variant === 'kingleen-cable' ? 'kingleen' : undefined,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setTransactions((prev) => [
      {
        id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
        title: `কমিশন — ${product.title}`,
        amount: commissionEarned,
        type: 'credit',
        createdAt: nowStr,
      },
      ...prev,
    ]);
    setBalance((prev) => Number((prev + commissionEarned).toFixed(2)));
    setSelectedProduct(null);
    setActiveTab('orders');
  };

  const handleSubmitPendingOrder = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target || target.status === 'সম্পন্ন') return;

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'সম্পন্ন' } : o)),
    );
    setBalance((prev) => Number((prev + target.commission).toFixed(2)));
  };

  const handleWalletSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWalletError('');
    const parsed = Number(walletAmount);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setWalletError('সঠিক পরিমাণ লিখুন।');
      return;
    }

    if (walletModal === 'withdraw' && parsed > balance) {
      setWalletError('অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই।');
      return;
    }

    const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');

    if (walletModal === 'recharge') {
      setBalance((prev) => Number((prev + parsed).toFixed(2)));
      setTransactions((prev) => [
        {
          id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
          title: 'অ্যাকাউন্ট রিচার্জ',
          amount: parsed,
          type: 'credit',
          category: 'recharge',
          createdAt: nowStr,
        },
        ...prev,
      ]);
    } else if (walletModal === 'withdraw') {
      setBalance((prev) => Number((prev - parsed).toFixed(2)));
      setTransactions((prev) => [
        {
          id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
          title: 'ব্যালেন্স উত্তোলন',
          amount: parsed,
          type: 'debit',
          category: 'withdraw',
          createdAt: nowStr,
        },
        ...prev,
      ]);
    }

    setWalletModal(null);
  };

  const tabs: {
    id: PortalTab;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { id: 'home', label: 'হোম', icon: Home },
    { id: 'vip', label: 'ভিআইপি', icon: Crown },
    { id: 'transactions', label: 'লেনদেন', icon: List },
    { id: 'orders', label: 'অর্ডার', icon: ClipboardList },
    { id: 'account', label: 'আমার অ্যাকাউন্ট', icon: User },
  ];

  const hasGoldenWash =
    activeTab === 'home' ||
    activeTab === 'vip' ||
    activeTab === 'transactions' ||
    activeTab === 'orders' ||
    activeTab === 'account';

  if (showBillView) {
    return (
      <BillView
        transactions={transactions}
        onBack={() => setShowBillView(false)}
      />
    );
  }

  return (
    <div className="portal-system-font min-h-screen w-full bg-[#f5f6f8] text-[#18181b] flex flex-col">
      {/* Desktop Top Navigation Bar */}
      <header className="hidden md:flex items-center justify-between gap-8 px-8 h-16 bg-white border-b border-slate-200/80 sticky top-0 z-30">
        <span className="text-lg font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0">
          EASY WAY
        </span>

        <nav className="flex items-center gap-6" aria-label="Primary navigation">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-[14px] font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#ca9a04] border-[#ecc022]'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-[13.5px] font-semibold text-slate-700 tabular-nums whitespace-nowrap">
            BDT {balance.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2 rounded-lg bg-[#111827] text-white text-[13px] font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            লগ আউট
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className={`flex-1 w-full pb-[82px] md:pb-12 ${
          hasGoldenWash
            ? 'bg-gradient-to-b from-[#f3df7c] via-[#fbf4d2] via-[210px] to-[#f5f6f8]'
            : 'bg-[#f5f6f8]'
        }`}
      >
        <div className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 pt-3 sm:pt-5">
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <div className="space-y-3.5">
              <HomeTopSection
                phoneDisplay={phoneDisplay}
                memberId={memberId}
                balance={balance}
                creditScore={100}
                onRechargeClick={() => {
                  setWalletAmount('500');
                  setWalletError('');
                  setWalletModal('recharge');
                }}
                onWithdrawClick={() => {
                  setWalletAmount('100');
                  setWalletError('');
                  setWalletModal('withdraw');
                }}
              />

              {/* Product Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {PRODUCTS.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full bg-white rounded-[14px] p-3 flex items-center gap-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] transition-shadow text-left cursor-pointer"
                  >
                    <div className="w-[96px] h-[96px] rounded-[10px] overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
                      {product.variant === 'kingleen-cable' ? (
                        <KingleenCableArt />
                      ) : product.image ? (
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ShoppingBag className="w-7 h-7 text-slate-400" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14.5px] font-medium text-[#1f2937] leading-[1.35] line-clamp-2 mb-2.5">
                        {product.title}
                      </h3>

                      <div className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[12.5px] text-slate-400">মূল্য:</span>
                          <span className="text-[15.5px] font-bold text-[#18181b] tabular-nums">
                            BDT {product.priceBdt.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[12.5px] text-slate-400">দৈনিক বিক্রয়:</span>
                          <span className="text-[13.5px] font-medium text-[#ef4444] tabular-nums">
                            {product.dailySales}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[12.5px] text-slate-400 truncate">
                            দৈনিক বিক্রয় বৃদ্ধির হার:
                          </span>
                          <span className="text-[13.5px] font-medium text-[#f59e0b] tabular-nums shrink-0">
                            {product.growthRate}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Info Cards (কোম্পানির পরিচিতি & কাজের নিয়ম) */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setInfoModal('company')}
                  className="bg-gradient-to-b from-[#fffef8] to-[#fff5c7] border border-[#f5dc6c] rounded-[14px] py-4 px-3 flex flex-col items-center justify-center gap-2 hover:brightness-[0.98] active:scale-[0.99] transition-all cursor-pointer"
                >
                  <Building2 className="w-7 h-7 text-[#ecc022]" strokeWidth={2} />
                  <span className="text-[14.5px] font-medium text-[#1f2937] text-center">
                    কোম্পানির পরিচিতি
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setInfoModal('rules')}
                  className="bg-gradient-to-b from-[#fffef8] to-[#fff5c7] border border-[#f5dc6c] rounded-[14px] py-4 px-3 flex flex-col items-center justify-center gap-2 hover:brightness-[0.98] active:scale-[0.99] transition-all cursor-pointer"
                >
                  <BookMarked className="w-7 h-7 text-[#ecc022]" strokeWidth={2} />
                  <span className="text-[14.5px] font-medium text-[#1f2937] text-center">
                    কাজের নিয়ম
                  </span>
                </button>
              </div>

              {/* Partners Section (অংশীদার) */}
              <section className="pt-2 pb-2" aria-labelledby="partners-heading">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-[4px] h-[18px] rounded-full bg-[#ecc022]" aria-hidden="true" />
                  <h2 id="partners-heading" className="text-[16px] font-semibold text-[#18181b]">
                    অংশীদার
                  </h2>
                </div>

                <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
                  {PARTNERS.map((partner) => (
                    <div
                      key={partner.id}
                      className="aspect-[16/10] rounded-[8px] overflow-hidden shadow-xs border border-black/5"
                      title={partner.name}
                    >
                      <PartnerTileArt brand={partner.brand} />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* VIP TAB */}
          {activeTab === 'vip' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pb-4 pt-1">
              {VIP_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedVip(tier)}
                  className="bg-white rounded-[14px] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_22px_rgba(0,0,0,0.08)] transition-shadow flex flex-col text-center cursor-pointer"
                >
                  <div className="w-full h-[156px] relative overflow-hidden">
                    <span className="absolute top-2.5 left-2.5 z-20 bg-[#ecc022] text-white text-[12px] font-semibold px-3 py-0.5 rounded-full shadow-xs">
                      {tier.level}
                    </span>
                    <VipBannerArt brand={tier.brand} />
                  </div>

                  <div className="w-full px-3 pt-3.5 pb-4 flex flex-col items-center">
                    <span className="text-[12px] text-slate-400">ব্যালেন্স সীমা:</span>
                    <span className="text-[16.5px] font-bold text-[#111827] tabular-nums mt-0.5 mb-2.5">
                      BDT {tier.balanceLimit}
                    </span>

                    <span className="text-[12px] text-slate-400">কমিশন হার</span>
                    <span className="mt-1.5 bg-[#ecc022] text-white text-[12px] font-semibold px-4 py-0.5 rounded-full tabular-nums">
                      {tier.commissionRate}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* TRANSACTIONS TAB */}
          {activeTab === 'transactions' && (
            <TransactionTab
              balance={balance}
              totalCommission={totalCommission}
              completedTasks={orders.filter((o) => o.status === 'সম্পন্ন').length}
              profitRatePercent={18}
              memberTier="VIP"
              onCompleteTaskOrder={(item: ShowcaseTaskItem, commissionEarned: number) => {
                const randomCode = Math.random().toString(36).substring(2, 14).toUpperCase();
                const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
                const newOrder: OrderRecord = {
                  id: `ord-${Date.now()}`,
                  orderNumber: randomCode,
                  productTitle: item.title,
                  partner: item.partner,
                  quantity: 1,
                  amount: item.priceBdt,
                  commission: commissionEarned,
                  priceDifference: 0,
                  status: 'সম্পন্ন',
                  createdAt: nowStr,
                  image: item.image,
                };
                setOrders((prev) => [newOrder, ...prev]);
                setTransactions((prev) => [
                  {
                    id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
                    title: `কমিশন — ${item.title}`,
                    amount: commissionEarned,
                    type: 'credit',
                    createdAt: nowStr,
                  },
                  ...prev,
                ]);
                setBalance((prev) => Number((prev + commissionEarned).toFixed(2)));
              }}
            />
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <OrdersTab
              orders={orders}
              totalCommission={totalCommission}
              onSubmitPendingOrder={handleSubmitPendingOrder}
            />
          )}

          {/* ACCOUNT TAB */}
          {activeTab === 'account' && (
            <AccountTab
              user={user}
              phoneDisplay={phoneDisplay}
              memberId={memberId}
              balance={balance}
              totalCommission={totalCommission}
              creditScore={100}
              onRechargeClick={() => {
                setWalletAmount('500');
                setWalletError('');
                setWalletModal('recharge');
              }}
              onWithdrawClick={() => {
                setWalletAmount('100');
                setWalletError('');
                setWalletModal('withdraw');
              }}
              onOpenFundDetails={() => setShowBillView(true)}
              onLogout={onLogout}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[64px] bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
      >
        <div className="grid grid-cols-5 h-full max-w-md mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 px-1 cursor-pointer transition-colors ${
                  isActive ? 'text-[#ecc022]' : 'text-[#6b7280] hover:text-[#111827]'
                }`}
              >
                <Icon className="w-[21px] h-[21px] shrink-0" strokeWidth={1.9} />
                <span className="text-[10.5px] font-medium leading-[1.15] text-center">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Product Action Modal (Centered) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[380px] bg-white rounded-[22px] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#ca9a04]">{selectedProduct.partner}</p>
                  <h3 className="text-[17px] font-semibold text-[#111827] mt-0.5">
                    {selectedProduct.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#f8fafc] border border-slate-100 p-3.5 space-y-2 text-[13.5px] mb-5">
                <div className="flex justify-between">
                  <span className="text-slate-500">মূল্য</span>
                  <span className="font-bold text-[#111827] tabular-nums">
                    BDT {selectedProduct.priceBdt.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">দৈনিক বিক্রয়</span>
                  <span className="font-semibold text-[#ef4444] tabular-nums">
                    {selectedProduct.dailySales}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">আনুমানিক কমিশন (৫%)</span>
                  <span className="font-semibold text-[#16a34a] tabular-nums">
                    +BDT {(selectedProduct.priceBdt * 0.05).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handlePlaceDemoOrder(selectedProduct)}
                className="w-full h-[46px] rounded-[12px] bg-[#ecc022] hover:bg-[#dfb317] text-[#111827] font-semibold text-[15px] cursor-pointer transition-colors"
              >
                অর্ডার সম্পন্ন করুন
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIP Detail Modal (Centered) */}
      <AnimatePresence>
        {selectedVip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setSelectedVip(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[380px] bg-white rounded-[22px] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="bg-[#ecc022] text-white text-[12px] font-semibold px-3 py-0.5 rounded-full">
                    {selectedVip.level}
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#111827]">
                    {selectedVip.brandTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVip(null)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#f8fafc] border border-slate-100 p-3.5 space-y-2 text-[13.5px] mb-5">
                <div className="flex justify-between">
                  <span className="text-slate-500">ন্যূনতম ব্যালেন্স সীমা</span>
                  <span className="font-bold text-[#111827] tabular-nums">
                    BDT {selectedVip.balanceLimit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">কমিশন হার</span>
                  <span className="font-semibold text-[#ca9a04] tabular-nums">
                    {selectedVip.commissionRate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">দৈনিক অর্ডার সীমা</span>
                  <span className="font-semibold text-[#111827] tabular-nums">
                    {selectedVip.dailyOrdersLimit}টি
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedVip(null);
                  setActiveTab('home');
                }}
                className="w-full h-[46px] rounded-[12px] bg-[#ecc022] hover:bg-[#dfb317] text-[#111827] font-semibold text-[15px] cursor-pointer transition-colors"
              >
                {balance >= selectedVip.balanceLimit
                  ? 'এই লেভেলটি আনলক করা আছে'
                  : `BDT ${selectedVip.balanceLimit} প্রয়োজন`}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Company Info / Rules Modal (Centered) */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setInfoModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[380px] bg-white rounded-[22px] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[17px] font-semibold text-[#111827]">
                  {infoModal === 'company' ? 'কোম্পানির পরিচিতি' : 'কাজের নিয়ম'}
                </h3>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[14px] text-slate-600 leading-relaxed mb-5">
                {infoModal === 'company'
                  ? 'EASY WAY ই-কমার্স পার্টনার প্ল্যাটফর্ম দেশীয় ও আন্তর্জাতিক শীর্ষস্থানীয় অনলাইন মার্কেটপ্লেসের সাথে যুক্ত হয়ে পণ্যের বিক্রয় বৃদ্ধি ও অর্ডার প্রসেসিং সেবা প্রদান করে।'
                  : 'প্রতিদিন আপনার ভিআইপি লেভেল অনুযায়ী নির্ধারিত অর্ডার সম্পন্ন করুন। প্রতিটি সফল অর্ডারের সাথে সাথে আপনার অ্যাকাউন্ট ব্যালেন্সে নির্ধারিত কমিশন যোগ হবে।'}
              </p>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="w-full h-[46px] rounded-[12px] bg-[#ecc022] hover:bg-[#dfb317] text-[#111827] font-semibold text-[14.5px] cursor-pointer transition-colors"
              >
                বুঝেছি
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recharge / Withdraw Modal (Centered) */}
      <AnimatePresence>
        {walletModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px] flex items-center justify-center p-4"
            onClick={() => setWalletModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[380px] bg-white rounded-[22px] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[17px] font-semibold text-[#111827]">
                  {walletModal === 'recharge' ? 'ব্যালেন্স রিচার্জ' : 'ব্যালেন্স উত্তোলন'}
                </h3>
                <button
                  type="button"
                  onClick={() => setWalletModal(null)}
                  aria-label="Close"
                  className="min-w-[34px] min-h-[34px] rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleWalletSubmit} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[12.5px] text-slate-500 mb-1.5">
                    <span>পরিমাণ (BDT)</span>
                    <span className="tabular-nums">বর্তমান: BDT {balance.toFixed(2)}</span>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    value={walletAmount}
                    onChange={(e) => {
                      setWalletAmount(e.target.value);
                      setWalletError('');
                    }}
                    className="w-full h-[48px] rounded-[12px] border border-slate-200 px-3.5 text-[16px] font-semibold text-[#111827] tabular-nums focus:outline-none focus:border-[#ecc022]"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {['350', '500', '1000', '3000'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setWalletAmount(preset);
                        setWalletError('');
                      }}
                      className={`h-9 rounded-lg text-[12.5px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                        walletAmount === preset
                          ? 'bg-[#fef9c3] border-[#ecc022] text-[#a16207]'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      ৳{preset}
                    </button>
                  ))}
                </div>

                {walletError && (
                  <p className="text-[13px] text-red-600 font-medium">{walletError}</p>
                )}

                <button
                  type="submit"
                  className="w-full h-[46px] rounded-[12px] bg-[#f4c616] hover:bg-[#e5b810] text-[#111827] font-semibold text-[15px] cursor-pointer transition-colors"
                >
                  {walletModal === 'recharge' ? 'রিচার্জ নিশ্চিত করুন' : 'উত্তোলন নিশ্চিত করুন'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
