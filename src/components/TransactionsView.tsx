import React from 'react';
import { 
  CreditCard, 
  Calendar, 
  ArrowDownRight, 
  Download, 
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Transaction } from '../types';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: 'Oct 24, 2023', vendor: 'Apple Store - MacBook Pro', description: 'Installment 2/6', category: 'Hardware', provider: 'Grab PayLater', amount: -450.00, status: 'Pending' },
  { id: '2', date: 'Oct 22, 2023', vendor: 'Amazon Web Services', description: 'Monthly Cloud Hosting', category: 'Software', provider: null, amount: -1240.50, status: 'Completed' },
  { id: '3', date: 'Oct 18, 2023', vendor: 'WeWork', description: 'Office Lease - Nov', category: 'Real Estate', provider: null, amount: -3500.00, status: 'Completed' },
  { id: '4', date: 'Oct 15, 2023', vendor: 'IKEA - Office Furniture', description: 'Installment 1/3', category: 'Equipment', provider: 'Atome', amount: -850.00, status: 'Completed' },
  { id: '5', date: 'Oct 12, 2023', vendor: 'Client Payment - Vertex Inc', description: 'Invoice #INV-2023-089', category: 'Revenue', provider: null, amount: 8400.00, status: 'Completed' },
];

export const TransactionsView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 Courier tracking-tight">Transactions</h2>
          <p className="text-slate-500 mt-1">Manage and track your operational expenses and BNPL schedules.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
            <Plus className="w-4 h-4" />
            New Entry
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02]">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-slate-500">Total Spend (MTD)</p>
            <div className="p-2 bg-slate-50 rounded-lg">
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-900">$24,592.00</h3>
            <div className="flex items-center gap-1 mt-1 text-emerald-500">
              <ArrowDownRight className="w-4 h-4" />
              <span className="text-xs font-bold">12% vs last month</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02]">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-slate-500">Upcoming BNPL Repayments</p>
            <div className="p-2 bg-slate-50 rounded-lg">
              <Calendar className="w-4 h-4 text-slate-400" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-900">$3,150.50</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Across 4 active schedules</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02]">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-slate-500">Available Credit Line</p>
            <div className="p-2 bg-slate-50 rounded-lg">
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-900">$45,000.00</h3>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden">
              <div className="w-[65%] h-full bg-black rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50">
            <span className="text-slate-400">Filter By:</span>
            <button className="flex items-center gap-2 font-semibold text-slate-700">
              All Transactions
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="h-6 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            {['Atome', 'Grab PayLater', 'Pace'].map((tag) => (
              <button 
                key={tag} 
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-2",
                  tag === 'Grab PayLater' 
                    ? "bg-indigo-50 border-indigo-200 text-indigo-600 ring-4 ring-indigo-50/50" 
                    : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                )}
              >
                {tag}
                {tag === 'Grab PayLater' && <X className="w-3 h-3" />}
              </button>
            ))}
          </div>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 bg-slate-50">
          Last 30 Days
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Vendor / Description</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Provider</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_TRANSACTIONS.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-600">{tx.date}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-900">{tx.vendor}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">{tx.description}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-slate-500">{tx.category}</span>
                </td>
                <td className="px-6 py-4">
                  {tx.provider ? (
                    <span className="inline-flex items-center px-2 py-1 bg-slate-100 border border-slate-200 rounded-md text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                      {tx.provider}
                    </span>
                  ) : (
                    <span className="text-slate-300 font-bold">—</span>
                  )}
                </td>
                <td className={cn(
                  "px-6 py-4 text-sm font-bold text-right",
                  tx.amount > 0 ? "text-emerald-500" : "text-slate-900"
                )}>
                  {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    tx.status === 'Completed' ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"
                  )}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-500">Showing 1 to 5 of 42 entries</p>
          <div className="flex items-center gap-1">
            <button className="p-1 border border-slate-200 rounded hover:bg-white text-slate-400"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-1 border border-slate-200 rounded hover:bg-white text-slate-400"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};
