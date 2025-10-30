
import React, { useState, useEffect, useRef, memo } from 'react';
import { Stock } from '../types';

interface StockRowProps {
  stock: Stock;
}

const StockRow: React.FC<StockRowProps> = ({ stock }) => {
  const [flashClass, setFlashClass] = useState('');
  const prevPriceRef = useRef<number | undefined>();

  useEffect(() => {
    if (prevPriceRef.current !== undefined && prevPriceRef.current !== stock.price) {
      if (stock.price > prevPriceRef.current) {
        setFlashClass('animate-flashGreen');
      } else if (stock.price < prevPriceRef.current) {
        setFlashClass('animate-flashRed');
      }

      const timer = setTimeout(() => {
        setFlashClass('');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [stock.price]);

  useEffect(() => {
    prevPriceRef.current = stock.price;
  }, [stock.price]);

  const changeColor = stock.change > 0 ? 'text-green-500' : stock.change < 0 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400';

  return (
    <tr className={`transition-colors duration-300 ${flashClass}`}>
      <td className="py-4 px-4 whitespace-nowrap">
        <div className="text-sm font-medium text-gray-900 dark:text-white">{stock.symbol}</div>
      </td>
      <td className="py-4 px-4 whitespace-nowrap">
        <div className="text-sm text-gray-600 dark:text-gray-300">{stock.name}</div>
      </td>
      <td className="py-4 px-4 whitespace-nowrap text-right">
        <div className="text-sm font-semibold text-gray-900 dark:text-white">{stock.price.toFixed(2)}</div>
      </td>
      <td className={`py-4 px-4 whitespace-nowrap text-right font-medium text-sm ${changeColor}`}>
        {stock.change.toFixed(2)}
      </td>
      <td className={`py-4 px-4 whitespace-nowrap text-right font-medium text-sm ${changeColor}`}>
        {stock.change > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
      </td>
    </tr>
  );
};

export default memo(StockRow);
