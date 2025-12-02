import React from 'react';
import AIChat from './components/AIChat';
import VaultCard from './components/VaultCard';
import { VaultInfo } from './types';
import { 
  Menu, 
  ArrowRight, 
  Shield, 
  Cpu, 
  BarChart3, 
  ChevronDown, 
  CheckCircle2,
  Wallet
} from 'lucide-react';

const App: React.FC = () => {
  const vaults: VaultInfo[] = [
    {
      name: "WBTC Vault",
      description: "Earn yield on Bitcoin without the headache. This automated strategy maximizes your BTC holdings through vetted protocols.",
      icon: "₿",
      apy: "Automated",
    },
    {
      name: "sEIGEN Vault",
      description: "Restaking yield made easy. Participate in the EigenLayer ecosystem with automated risk management.",
      icon: "Ξ",
      tvl: "Growing Fast",
    },
    {
      name: "Stable Vault",
      description: "The flagship Concrete Vault with ~$825M TVL. Stability meets performance in this high-liquidity strategy.",
      icon: "$",
      tvl: "$825M",
      apy: "Risk-Adj.",
    }
  ];

  return (
    <div className="min-h-screen font-sans text-concrete-100 selection:bg-accent-500 selection:text-white pb-20">
      
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-concrete-900/80 backdrop-blur-md border-b border-concrete-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-black rotate-45"></div>
            </div>
            CONCRETE
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-concrete-400">
            <a href="#why" className="hover:text-white transition-colors">Why Vaults?</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#strategies" className="hover:text-white transition-colors">Strategies</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <a 
            href="https://app.concrete.xyz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-concrete-200 transition-colors"
          >
            Launch App
          </a>
          <button className="md:hidden text-white">
            <Menu />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-concrete-800/50 border border-concrete-700 text-xs text-accent-400 mb-6 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-accent-500"></span>
            DeFi Made Simple
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight">
            Stop Farming.<br/>
            Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-emerald-600">Earning.</span>
          </h1>
          <p className="text-xl text-concrete-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            The era of manual yield farming is over. Discover how <span className="text-white font-medium">Concrete Vaults</span> automate your strategy for risk-adjusted returns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://app.concrete.xyz"
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent-500 hover:bg-accent-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-accent-500/20 flex items-center justify-center gap-2 group"
            >
              Explore Concrete Vaults
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#definition"
              className="px-8 py-4 bg-concrete-800 hover:bg-concrete-700 text-white rounded-xl font-bold text-lg transition-all border border-concrete-700"
            >
              Learn More
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 space-y-32">
        
        {/* 1. Definition */}
        <section id="definition" className="glass-panel p-10 rounded-3xl border-l-4 border-accent-500">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
             <Cpu className="text-accent-400" />
             What is a Concrete Vault?
          </h2>
          <p className="text-xl md:text-2xl font-medium text-concrete-200 leading-relaxed">
            “A <span className="text-white underline decoration-accent-500/50 underline-offset-4">Concrete Vault</span> is an automated smart contract that allocates your crypto across strategies to earn risk-adjusted yield for you.”
          </p>
        </section>

        {/* 2. Why Vaults Exist */}
        <section id="why" className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Why do Vaults Exist?</h2>
            <div className="space-y-6 text-concrete-400 text-lg leading-relaxed">
              <p>
                Navigating the world of DeFi is often a minefield of complexity. Users frequently fall into high APY traps or spend hours on manual farming that simply isn't sustainable.
              </p>
              <p>
                Concrete was built to solve this. We provide a superior <span className="text-white font-medium">DeFi vault</span> experience that makes <span className="text-white font-medium">automated yield</span> accessible, handling the complexity so you don't have to be a DeFi expert to participate.
              </p>
            </div>
          </div>
          <div className="bg-concrete-800 rounded-2xl p-8 border border-concrete-700 relative">
             {/* Decorative graphic suggesting complexity vs simplicity */}
             <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-transparent rounded-2xl"></div>
             <div className="relative z-10 space-y-4">
               <div className="flex items-center gap-4 text-concrete-500 line-through decoration-red-500/50">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 text-xs">✕</div>
                  <span>Endless Research</span>
               </div>
               <div className="flex items-center gap-4 text-concrete-500 line-through decoration-red-500/50">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 text-xs">✕</div>
                  <span>High APY Traps</span>
               </div>
               <div className="h-px bg-concrete-700 my-4"></div>
               <div className="flex items-center gap-4 text-white font-medium">
                  <div className="w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-400">
                    <CheckCircle2 size={16} />
                  </div>
                  <span>Automated Yield</span>
               </div>
               <div className="flex items-center gap-4 text-white font-medium">
                  <div className="w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-400">
                    <CheckCircle2 size={16} />
                  </div>
                  <span>Risk-Adjusted Strategies</span>
               </div>
             </div>
          </div>
        </section>

        {/* 3. Key Features */}
        <section id="features">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for Reliability</h2>
            <p className="text-concrete-400">Key features that set <span className="text-white">Concrete Vaults</span> apart.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl bg-concrete-800/50 border border-concrete-700 hover:border-concrete-600 transition-colors">
              <BarChart3 className="text-accent-400 mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold text-white mb-3">Automated Strategies</h3>
              <p className="text-concrete-400 leading-relaxed">
                We deploy <span className="text-white">automated, risk-adjusted strategies</span>. These are driven by rigorous quantitative models designed to optimize yield while managing exposure.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-concrete-800/50 border border-concrete-700 hover:border-concrete-600 transition-colors">
              <Shield className="text-accent-400 mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold text-white mb-3">Institutional Security</h3>
              <p className="text-concrete-400 leading-relaxed">
                Safety first. We employ institutional-grade security measures and regular audits to ensure your assets are protected at all times.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-concrete-800/50 border border-concrete-700 hover:border-concrete-600 transition-colors">
              <Wallet className="text-accent-400 mb-4 h-8 w-8" />
              <h3 className="text-xl font-bold text-white mb-3">ct[Asset] Tokens</h3>
              <p className="text-concrete-400 leading-relaxed">
                Receive liquid, yield-bearing receipt tokens (like ctUSD or ctETH) representing your share of the vault.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Core Vault Examples / Strategies */}
        <section id="strategies">
          <h2 className="text-3xl font-bold text-white mb-10 border-b border-concrete-800 pb-4">
            Core <span className="text-accent-400">Vault Strategies</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {vaults.map((vault, index) => (
              <VaultCard key={index} {...vault} />
            ))}
          </div>
        </section>

        {/* 5. Micro-FAQ */}
        <section id="faq" className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="group glass-panel rounded-xl">
              <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-white hover:text-accent-400 transition-colors">
                <span>How do Concrete Vaults earn yield?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown />
                </span>
              </summary>
              <div className="group-open:animate-fadeIn px-6 pb-6 text-concrete-400">
                <p>Concrete Vaults automatically allocate deposited assets into various vetted DeFi strategies. The smart contracts constantly monitor performance to earn risk-adjusted yield for you.</p>
              </div>
            </details>

            <details className="group glass-panel rounded-xl">
              <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-white hover:text-accent-400 transition-colors">
                <span>Can I withdraw anytime?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown />
                </span>
              </summary>
              <div className="group-open:animate-fadeIn px-6 pb-6 text-concrete-400">
                <p>Yes, in most cases liquidity is readily available. You can redeem your ct[tokens] for the underlying asset through the Concrete dApp.</p>
              </div>
            </details>

            <details className="group glass-panel rounded-xl">
              <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-white hover:text-accent-400 transition-colors">
                <span>Is Concrete safe?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown />
                </span>
              </summary>
              <div className="group-open:animate-fadeIn px-6 pb-6 text-concrete-400">
                <p>Security is our top priority. Concrete utilizes institutional-grade security practices and regular audits to ensure your funds are safe.</p>
              </div>
            </details>
          </div>
        </section>

        {/* 6. CTA */}
        <section className="text-center py-20 relative">
           <div className="absolute inset-0 bg-gradient-to-t from-concrete-900 to-transparent -z-10"></div>
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
             Ready to automate your yield?
           </h2>
           <p className="text-xl text-concrete-400 mb-10">
             DeFi made simple. Join the future of automated wealth management.
           </p>
           <a 
             href="https://app.concrete.xyz" 
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-flex items-center gap-3 px-10 py-5 bg-white hover:bg-concrete-200 text-black rounded-full font-bold text-xl transition-all transform hover:scale-105 shadow-xl shadow-white/10"
           >
             Explore Concrete Vaults at app.concrete.xyz
             <ArrowRight />
           </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-concrete-800 bg-concrete-950 py-12 text-center text-concrete-500 text-sm mt-20">
        <p className="mb-4">© {new Date().getFullYear()} Concrete. All rights reserved.</p>
        <p className="max-w-md mx-auto">
          Disclaimer: This is a blog site for educational purposes. DeFi involves risk. 
          Please read documentation and understand the risks before depositing into any DeFi vault.
        </p>
      </footer>

      {/* AI Assistant */}
      <AIChat />

    </div>
  );
};

export default App;