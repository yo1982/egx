
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Stock, SortConfig, SortKey } from '../types';
import { startMockDataStream } from '../services/stockService';
import StockRow from './StockRow';
import { SunIcon, MoonIcon, SortAscIcon, SortDescIcon, SearchIcon, LogoutIcon } from './Icons';

interface DashboardScreenProps {
  onLogout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onLogout, theme, toggleTheme }) => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'name', direction: 'ascending' });

  useEffect(() => {
    const stopStream = startMockDataStream(setStocks);
    return () => stopStream();
  }, []);

  const requestSort = useCallback((key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  }, [sortConfig]);

  const sortedAndFilteredStocks = useMemo(() => {
    let filteredStocks = stocks.filter(stock =>
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      filteredStocks.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredStocks;
  }, [stocks, searchTerm, sortConfig]);

  const renderSortIcon = (key: SortKey) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'ascending' ? 
      <SortAscIcon className="w-4 h-4 ml-2" /> : 
      <SortDescIcon className="w-4 h-4 ml-2" />;
  };

  const tableHeaders: { key: SortKey; label: string; className: string }[] = [
      { key: 'symbol', label: 'Symbol', className: 'py-3 px-4 text-left' },
      { key: 'name', label: 'Name', className: 'py-3 px-4 text-left' },
      { key: 'price', label: 'Price', className: 'py-3 px-4 text-right' },
      { key: 'change', label: 'Change', className: 'py-3 px-4 text-right' },
      { key: 'changePercent', label: '% Change', className: 'py-3 px-4 text-right' },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center">
            <img src="https://picsum.photos/seed/egypt/40/40" alt="logo" className="w-10 h-10 rounded-full mr-3"/>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">EGX Real-Time Tracker</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={toggleTheme} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
            {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
          </button>
          <button onClick={onLogout} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
            <LogoutIcon className="w-6 h-6"/>
          </button>
        </div>
      </header>

      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search by name or symbol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 pl-10 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                {tableHeaders.map(({ key, label, className }) => (
                  <th key={key} scope="col" className={className}>
                    <button onClick={() => requestSort(key)} className="flex items-center font-medium text-xs text-gray-500 dark:text-gray-300 uppercase tracking-wider hover:text-gray-700 dark:hover:text-white">
                      {label}
                      {renderSortIcon(key)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {sortedAndFilteredStocks.map(stock => (
                <StockRow key={stock.symbol} stock={stock} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
