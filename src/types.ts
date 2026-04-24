export type ViewType = 'dashboard' | 'transactions' | 'advisory' | 'benchmarks' | 'forecast';

export interface Transaction {
  id: string;
  date: string;
  vendor: string;
  description: string;
  category: string;
  provider: string | null;
  amount: number;
  status: 'Pending' | 'Completed' | 'Failed';
}

export interface BenchmarkProvider {
  name: string;
  processingFee: string;
  lateFee: string;
  typicalLimit: string;
  strategicFit: string;
  highlightColor: string;
  logoColor?: string;
}
