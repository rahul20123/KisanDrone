
import React from 'react';
import { useApp } from '../../context/AppContext';
import { Wallet as WalletIcon, TrendingUp, ArrowDownLeft, ArrowUpRight, IndianRupee } from 'lucide-react';

const OperatorWallet: React.FC = () => {
  const { walletBalance } = useApp();

  const transactions = [
    { id: '1', type: 'CREDIT', amount: 400, desc: 'Spraying Job - BK-928', date: 'Today' },
    { id: '2', type: 'DEBIT', amount: 1500, desc: 'Withdraw to Bank', date: 'Yesterday' },
    { id: '3', type: 'CREDIT', amount: 400, desc: 'Spraying Job - BK-912', date: '3 days ago' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Available Balance</p>
          <h2 className="text-5xl font-black mb-8 flex items-baseline">
            <span className="text-2xl mr-1">₹</span>{walletBalance}
          </h2>
          <div className="flex gap-4">
            <button className="flex-1 bg-white text-emerald-900 py-3 rounded-2xl font-black text-sm shadow-lg active:scale-95 transition">Withdraw</button>
            <button className="flex-1 bg-white/20 backdrop-blur-md py-3 rounded-2xl font-black text-sm border border-white/20 active:scale-95 transition">Details</button>
          </div>
        </div>
        <WalletIcon size={120} className="absolute -right-4 -bottom-4 text-white/10 rotate-12" />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black text-gray-900 px-2 flex items-center gap-2">
          <TrendingUp size={20} className="text-kisan-green" /> Recent Transactions
        </h3>
        
        <div className="space-y-3">
          {transactions.map(tx => (
            <div key={tx.id} className="bg-white border-2 border-gray-50 p-4 rounded-3xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${tx.type === 'CREDIT' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                  {tx.type === 'CREDIT' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                  <p className="font-black text-gray-800 text-sm">{tx.desc}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{tx.date}</p>
                </div>
              </div>
              <p className={`font-black ${tx.type === 'CREDIT' ? 'text-emerald-600' : 'text-red-500'}`}>
                {tx.type === 'CREDIT' ? '+' : '-'}₹{tx.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OperatorWallet;
