'use client';

import { TopCity } from '@/types';
import { getTopCitiesByIncome } from '@/lib/cities';

interface TopCitiesProps {
  limit?: number;
  showIncome?: boolean;
  className?: string;
}

export default function TopCities({
  limit = 10,
  showIncome = true,
  className = ''
}: TopCitiesProps) {
  const topCities = getTopCitiesByIncome(limit);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (topCities.length === 0) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <p className="text-gray-500">Города не найдены</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Топ-{limit} городов по доходам автокурьеров
      </h3>

      <div className="space-y-4">
        {topCities.map((city, index) => (
          <div
            key={city.slug}
            className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all hover:shadow-md ${
              index < 3
                ? 'border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                index === 0
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                  : index === 1
                  ? 'bg-gradient-to-r from-gray-400 to-gray-600'
                  : index === 2
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600'
                  : 'bg-gray-400'
              }`}>
                {index + 1}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{city.name}</h4>
                <p className="text-sm text-gray-600">Автокурьер</p>
              </div>
            </div>

            {showIncome && (
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">
                  до {formatCurrency(city.maxIncome)}
                </div>
                <div className="text-sm text-gray-500">в месяц</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 mb-4">
          * Доходы рассчитаны при полной загрузке и соблюдении всех условий
        </p>
        <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg">
          Посмотреть все города
        </button>
      </div>
    </div>
  );
}