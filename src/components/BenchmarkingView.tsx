import React from 'react';
import { 
  CheckCircle2, 
  Zap, 
  TriangleAlert,
  ChevronRight,
  TrendingUp,
  LayoutGrid
} from 'lucide-react';
import { cn } from '../lib/utils';
import { BenchmarkProvider } from '../types';

const PROVIDERS: BenchmarkProvider[] = [
  { name: 'Atome', processingFee: '1.50%', lateFee: 'RM 30.00', typicalLimit: 'Up to RM 5,000', strategicFit: 'PURE RETAIL', highlightColor: 'indigo', logoColor: 'blue' },
  { name: 'SPayLater', processingFee: '1.50%', lateFee: 'RM 10.00', typicalLimit: 'Up to RM 10,000', strategicFit: 'SHOPEE ECOSYSTEM', highlightColor: 'orange', logoColor: 'orange' },
  { name: 'TikTok Shop', processingFee: '1.50% (Est)', lateFee: 'RM 15.00', typicalLimit: 'Variable', strategicFit: 'SOCIAL COMMERCE', highlightColor: 'slate', logoColor: 'black' },
  { name: 'Grab PayLater', processingFee: '0.00% (Upfront)', lateFee: 'RM 10.00', typicalLimit: 'Up to RM 4,000', strategicFit: 'O2O CONVERSION', highlightColor: 'emerald', logoColor: 'emerald' },
];

export const BenchmarkingView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
          <span className="hover:text-indigo-500 cursor-pointer transition-colors">ADVISORY DESK</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 border-b border-indigo-500 pb-1">MARKET INTELLIGENCE</span>
        </nav>
        <h2 className="text-3xl font-bold text-slate-900 Courier tracking-tight">BNPL Benchmarking: Malaysia</h2>
        <p className="text-slate-500 mt-2 max-w-3xl leading-relaxed">
          Strategic comparative analysis of major Buy Now, Pay Later (BNPL) providers in the Malaysian market. 
          Data standardized for SME merchant evaluation focusing on fee structures and cash flow implications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Short-term Cash Flow</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            For businesses requiring rapid turnaround without ecosystem dependencies, <span className="font-bold text-slate-900 underline decoration-indigo-200">Atome</span> provides the most streamlined retail-focused solution with competitive baseline terms.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-indigo-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Zap className="w-4 h-4 text-indigo-500" />
            </div>
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Ecosystem Synergy</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            Merchants already embedded in super-apps should leverage <span className="font-bold text-slate-900">Grab PayLater</span> or <span className="font-bold text-slate-900">SPayLater</span> to capture existing high-intent user bases, despite slightly higher late-fee friction.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-rose-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-50 rounded-lg">
              <TriangleAlert className="w-4 h-4 text-rose-500" />
            </div>
            <h3 className="text-xs font-bold text-rose-600 uppercase tracking-wider">Standardization Alert</h3>
          </div>
          <p className="text-sm text-slate-900 font-bold mb-1">~1.5% / month</p>
          <p className="text-xs text-slate-500 leading-relaxed font-semibold">
            Processing and interest fees are rapidly converging across providers. Differentiation now lies primarily in credit limits and penalty structures (RM10 - RM30).
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          Provider Metrics Matrix
        </h3>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Provider</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Processing / Interest (MO)</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Late Fee Structure</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Typical Limit</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Strategic Fit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PROVIDERS.map((provider) => (
                <tr key={provider.name} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-2 h-2 rounded-full", 
                        provider.name === 'SPayLater' ? "bg-orange-500" : 
                        provider.name === 'Grab PayLater' ? "bg-emerald-500" : 
                        provider.name === 'TikTok Shop' ? "bg-slate-900" : "bg-indigo-500"
                      )} />
                      <span className="text-sm font-bold text-slate-900">{provider.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-600">{provider.processingFee}</td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-600">{provider.lateFee}</td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-600">{provider.typicalLimit}</td>
                  <td className="px-8 py-6 text-right">
                    <span className={cn(
                      "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider inline-block",
                      provider.name === 'Grab PayLater' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-slate-100 text-slate-500 border border-slate-200"
                    )}>
                      {provider.strategicFit}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
