import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  Download, 
  Save, 
  TrendingUp, 
  Zap, 
  TriangleAlert, 
  BrainCircuit,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';

const CHART_DATA = [
  { name: 'M1', revenue: 125000, expenses: 82500, debt: 4500 },
  { name: 'M2', revenue: 128000, expenses: 83000, debt: 4500 },
  { name: 'M3', revenue: 132000, expenses: 84000, debt: 4500 },
  { name: 'M4', revenue: 138000, expenses: 85500, debt: 4500 },
  { name: 'M5', revenue: 145000, expenses: 87000, debt: 4500 },
  { name: 'M6', revenue: 152000, expenses: 89000, debt: 4500 },
];

export const ForecastView: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [term, setTerm] = useState('12 Months');

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 h-full overflow-y-auto">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 Courier tracking-tight uppercase tracking-tighter">BNPL Forecast Scenarios</h2>
          <p className="text-slate-400 mt-1 font-medium tracking-tight">Model repayment impacts on projected SME cash flows.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-md text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors uppercase tracking-wider">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md text-xs font-bold hover:bg-slate-800 transition-colors shadow-lg uppercase tracking-wider">
            <Save className="w-4 h-4" />
            Save Scenario
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Sidebar - Inputs */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Business Inputs</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Monthly Revenue</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input type="text" value="125,000" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 pl-8 pr-4 text-sm font-bold text-slate-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Fixed Expenses</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input type="text" value="82,500" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 pl-8 pr-4 text-sm font-bold text-slate-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Expected Growth Rate</label>
                  <div className="relative">
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">%</span>
                    <input type="text" value="4.5" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 pl-4 pr-10 text-sm font-bold text-slate-900 text-right" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">BNPL Terms</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Loan Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400 text-sm">$</span>
                    <input 
                      type="text" 
                      value={loanAmount.toLocaleString()} 
                      onChange={(e) => setLoanAmount(Number(e.target.value.replace(/,/g, '')) || 0)}
                      className="w-full bg-indigo-50 border border-indigo-200 rounded-md py-2 pl-8 pr-4 text-sm font-bold text-indigo-900 focus:ring-1 focus:ring-indigo-500 outline-none" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Repayment Term</label>
                  <div className="relative">
                    <select 
                      value={term} 
                      onChange={(e) => setTerm(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 px-4 text-sm font-bold text-slate-900 appearance-none outline-none"
                    >
                      <option>6 Months</option>
                      <option>12 Months</option>
                      <option>24 Months</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-wider">Interest / Fee</label>
                  <div className="relative">
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">%</span>
                    <input type="text" value="8.0" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-md py-2 pl-4 pr-10 text-sm font-bold text-slate-900 text-right" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center - Stats & Chart */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Projected Net Income (M12)</p>
              <div className="flex items-center gap-3">
                <h4 className="text-2xl font-bold text-slate-900">$54,200</h4>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold">+12%</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Payment Burden</p>
              <h4 className="text-2xl font-bold text-slate-900">$4,500 <span className="text-sm font-medium text-slate-400">/mo</span></h4>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm h-[420px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Projected Profit & Loss (Term Duration)</h3>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-slate-800 rounded-sm" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-slate-400 rounded-sm" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Expenses + Debt</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CHART_DATA} barGap={0} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="revenue" fill="#1e293b" radius={[2, 2, 0, 0]} barSize={40} />
                  <Bar dataKey="expenses" stackId="a" fill="#334155" radius={[0, 0, 0, 0]} barSize={40} />
                  <Bar dataKey="debt" stackId="a" fill="#94a3b8" radius={[2, 2, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Insights */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <h3 className="text-[13px] font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Advisor Insights
          </h3>

          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-5">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-indigo-500" />
              Health Summary
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle2 className="w-4 h-4 text-slate-900 mt-0.5 shrink-0" />
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                  Operating margins remain stable at <span className="font-bold text-slate-900">34% pre-loan</span>.
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-4 h-4 text-slate-900 mt-0.5 shrink-0" />
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                   Debt Service Coverage Ratio (DSCR) projects at <span className="font-bold text-slate-900">1.45x</span>.
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-4 h-4 text-slate-900 mt-0.5 shrink-0" />
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                  Revenue growth trend outpaces fixed expense inflation.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 p-6 rounded-xl border border-rose-100 shadow-sm space-y-3">
            <h4 className="text-[10px] font-bold text-rose-600 uppercase tracking-widest flex items-center gap-2">
              <TriangleAlert className="w-3 h-3" />
              Cash Flow Risks
            </h4>
            <p className="text-xs font-semibold text-rose-800 leading-relaxed">
              Months 3 and 4 show tightening liquidity. If the projected 4.5% growth rate falls below 2.0%, the DSCR drops below institutional minimums (1.15x), increasing default probability.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl shadow-lg space-y-4">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <BrainCircuit className="w-3 h-3 text-indigo-400" />
              Strategic Advice
            </h4>
            <p className="text-xs font-semibold text-slate-200 leading-relaxed">
              The $50,000 BNPL facility is generally safe under current projections. However, extending the term to <span className="text-indigo-300">24 months</span> would alleviate M3-M4 liquidity pressure despite higher total interest.
            </p>
            <button className="w-full py-2 bg-white text-black text-[10px] font-bold uppercase rounded tracking-widest hover:bg-slate-100 transition-colors">
              Model 24M Term
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
