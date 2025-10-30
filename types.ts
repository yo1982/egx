
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
}

export type SortKey = keyof Stock;

export interface SortConfig {
  key: SortKey;
  direction: 'ascending' | 'descending';
}
