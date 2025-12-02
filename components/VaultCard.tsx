import React from 'react';
import { VaultInfo } from '../types';
import { ArrowUpRight, ShieldCheck, TrendingUp } from 'lucide-react';

const VaultCard: React.FC<VaultInfo> = ({ name, description, apy, tvl, icon }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl hover:bg-concrete-800/80 transition-all duration-300 group border border-concrete-700 hover:border-accent-500/50">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl bg-concrete-800 flex items-center justify-center text-2xl border border-concrete-700 group-hover:border-accent-500/30 transition-colors">
          {icon}
        </div>
        {(apy || tvl) && (
          <div className="flex flex-col items-end">
            {apy && (
               <div className="flex items-center gap-1 text-accent-400 font-bold text-sm bg-accent-500/10 px-2 py-1 rounded-lg">
                <TrendingUp size={14} />
                <span>{apy} APY</span>
              </div>
            )}
             {tvl && (
              <span className="text-xs text-concrete-400 mt-1">{tvl} TVL</span>
            )}
          </div>
        )}
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">{name}</h3>
      <p className="text-concrete-400 text-sm leading-relaxed mb-6">
        {description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-concrete-800">
        <div className="flex items-center gap-2 text-xs text-concrete-500">
          <ShieldCheck size={14} />
          <span>Audited</span>
        </div>
        <button className="text-sm text-white font-medium flex items-center gap-1 hover:gap-2 transition-all">
          Details <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default VaultCard;
