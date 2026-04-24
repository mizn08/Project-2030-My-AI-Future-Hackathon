import React from 'react';
import { 
  LayoutDashboard, 
  ReceiptText, 
  MessageSquareMore, 
  BarChart3, 
  LifeBuoy, 
  UserCircle,
  TrendingUp,
  Store
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'transactions', label: 'TRANSACTIONS', icon: ReceiptText },
    { id: 'advisory', label: 'ADVISORY', icon: MessageSquareMore },
    { id: 'benchmarks', label: 'BNPL BENCHMARKS', icon: BarChart3 },
    { id: 'forecast', label: 'BNPL FORECAST', icon: TrendingUp },
  ];

  const bottomItems = [
    { id: 'support', label: 'SUPPORT', icon: LifeBuoy },
    { id: 'account', label: 'ACCOUNT', icon: UserCircle },
  ];

  return (
    <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
          <Store className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 leading-tight">SME ADVISOR</h1>
          <p className="text-[10px] text-slate-500 font-medium tracking-wider">ENTERPRISE HUB</p>
        </div>
      </div>

      <nav className="flex-1 mt-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id as ViewType)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-md text-xs font-semibold tracking-wide transition-all",
                  currentView === item.id 
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                    : "text-slate-500 hover:bg-slate-100"
                )}
              >
                <item.icon className={cn("w-4 h-4", currentView === item.id ? "text-indigo-600" : "text-slate-400")} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3 border-t border-slate-100">
        <ul className="space-y-1">
          {bottomItems.map((item) => (
            <li key={item.id}>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-xs font-semibold text-slate-500 hover:bg-slate-100 transition-all uppercase tracking-wide">
                <item.icon className="w-4 h-4 text-slate-400" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
