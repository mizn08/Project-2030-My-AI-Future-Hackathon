import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TransactionsView } from './components/TransactionsView';
import { BenchmarkingView } from './components/BenchmarkingView';
import { ForecastView } from './components/ForecastView';
import { ViewType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('transactions');

  const renderView = () => {
    switch (currentView) {
      case 'transactions':
        return <TransactionsView />;
      case 'benchmarks':
        return <BenchmarkingView />;
      case 'forecast':
        return <ForecastView />;
      case 'dashboard':
        return (
          <div className="p-8 h-full flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="text-xl font-bold">Dashboard Coming Soon</h2>
            <p className="text-slate-500 max-w-sm">We're building a comprehensive overview of your SME performance. Check the Transactions or Benchmarks for now!</p>
          </div>
        );
      case 'advisory':
        return (
          <div className="p-8 h-full flex flex-col items-center justify-center text-center space-y-4">
             <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center">
              <span className="text-2xl">💡</span>
            </div>
            <h2 className="text-xl font-bold">Advisory Desk</h2>
            <p className="text-slate-500 max-w-sm">Your AI-powered advisory desk is calculating your next strategic moves. Stay tuned!</p>
          </div>
        );
      default:
        return <TransactionsView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <Header />
        
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
