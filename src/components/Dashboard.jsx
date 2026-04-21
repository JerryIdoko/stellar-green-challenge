import React, { useState } from 'react';
import { ShieldCheck, Gift, ArrowUpRight, TrendingUp } from 'lucide-react';

const Dashboard = ({ onStake, onUnstake }) => {
  const [amount, setAmount] = useState('');

  return (
    <div className="pt-32 px-4 sm:px-6 max-w-7xl mx-auto pb-20">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-5xl font-bold mb-2">Staking Dashboard</h1>
        <p className="text-white/60">Secure the network and earn rewards in STR tokens.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stake Assets Card */}
        <div className="glass-card p-6 sm:p-8 flex flex-col justify-between group hover:border-brand-primary/30 transition-all duration-300">
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-brand-primary/10 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-brand-primary" />
              </div>
              <div className="text-right">
                <span className="text-xs text-white/40 uppercase tracking-widest">Protocol APY</span>
                <p className="text-2xl font-bold text-brand-primary">12.5%</p>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Stake Assets</h2>
            <p className="text-white/60 mb-6">Deposit XLM or USDC to begin earning your pro-rata share of block rewards.</p>
            
            <div className="relative mb-8">
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-primary transition-colors text-xl font-medium"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                <span className="text-white/40 font-bold uppercase text-sm">XLM</span>
                <button className="text-xs bg-white/10 px-2 py-1 rounded hover:bg-white/20">MAX</button>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onStake(amount)}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Stake Now</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Your Rewards Card */}
        <div className="glass-card p-6 sm:p-8 flex flex-col justify-between group hover:border-brand-secondary/30 transition-all duration-300">
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-brand-secondary/10 rounded-xl">
                <Gift className="w-8 h-8 text-brand-secondary" />
              </div>
              <div className="text-right">
                <span className="text-xs text-white/40 uppercase tracking-widest">Total Staked</span>
                <p className="text-2xl font-bold">5,240.00 XLM</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Your Rewards</h2>
            <p className="text-white/60 mb-6">Collect your earned STR tokens and withdraw your original collateral anytime.</p>
            
            <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/40 text-sm mb-1">STR Earned</p>
                  <p className="text-4xl font-bold tracking-tight">124.85</p>
                </div>
                <TrendingUp className="w-12 h-12 text-brand-secondary/20" />
              </div>
            </div>
          </div>

          <button 
            onClick={onUnstake}
            className="btn-secondary w-full"
          >
            Unstake & Claim
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
