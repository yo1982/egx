
import { Stock } from '../types';

const initialStocks: Stock[] = [
  { symbol: 'CIB', name: 'Commercial International Bank', price: 92.50, change: 0, changePercent: 0, open: 92.50 },
  { symbol: 'EGTS', name: 'Egyptian Telecom', price: 41.15, change: 0, changePercent: 0, open: 41.15 },
  { symbol: 'HRHO', name: 'El-Ezz Aldekhela Steel', price: 110.20, change: 0, changePercent: 0, open: 110.20 },
  { symbol: 'TMGH', name: 'Talaat Moustafa Group', price: 65.80, change: 0, changePercent: 0, open: 65.80 },
  { symbol: 'EAST', name: 'Eastern Company', price: 2.85, change: 0, changePercent: 0, open: 2.85 },
  { symbol: 'EFG', name: 'EFG Holding', price: 18.75, change: 0, changePercent: 0, open: 18.75 },
  { symbol: 'ESRS', name: 'Ezz Steel', price: 85.00, change: 0, changePercent: 0, open: 85.00 },
  { symbol: 'FWRY', name: 'Fawry', price: 5.50, change: 0, changePercent: 0, open: 5.50 },
  { symbol: 'COMI', name: 'ElSewedy Electric', price: 52.30, change: 0, changePercent: 0, open: 52.30 },
  { symbol: 'EKHOA', name: 'Abu Qir Fertilizers', price: 58.90, change: 0, changePercent: 0, open: 58.90 },
  { symbol: 'HELI', name: 'Heliopolis Housing', price: 1.25, change: 0, changePercent: 0, open: 1.25 },
  { symbol: 'ORAS', name: 'Orascom Construction', price: 290.00, change: 0, changePercent: 0, open: 290.00 },
  { symbol: 'BTFH', name: 'Beltone Financial Holding', price: 2.80, change: 0, changePercent: 0, open: 2.80 },
  { symbol: 'JUFO', name: 'Juhayna Food Industries', price: 19.50, change: 0, changePercent: 0, open: 19.50 },
  { symbol: 'MPRC', name: 'Misr Fertilizers Production', price: 45.00, change: 0, changePercent: 0, open: 45.00 },
];

let intervalId: number | undefined;

export const startMockDataStream = (callback: (stocks: Stock[]) => void): (() => void) => {
  let stocks = [...initialStocks];

  intervalId = window.setInterval(() => {
    stocks = stocks.map(stock => {
      if (Math.random() > 0.7) { // 30% chance to update a stock
        const changeFactor = (Math.random() - 0.5) * 0.05; // -2.5% to +2.5% change
        const newPrice = Math.max(0.1, stock.price * (1 + changeFactor));
        const change = newPrice - stock.open;
        const changePercent = (change / stock.open) * 100;

        return {
          ...stock,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat(change.toFixed(2)),
          changePercent: parseFloat(changePercent.toFixed(2)),
        };
      }
      return stock;
    });
    callback(stocks);
  }, 1500); // Update every 1.5 seconds

  // Return a cleanup function
  return () => {
    if (intervalId) {
      clearInterval(intervalId);
    }
  };
};
