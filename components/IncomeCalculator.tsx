'use client';

import { useState, useEffect } from 'react';
import { CalculatorData, COURIER_TYPE_LABELS, COURIER_TYPES } from '@/types';
import { getAllCities, calculateIncome } from '@/lib/cities';

interface IncomeCalculatorProps {
  initialCity?: string;
  initialCourierType?: 'kurier' | 'avtokurier' | 'lavka';
  className?: string;
}

export default function IncomeCalculator({
  initialCity = '',
  initialCourierType = 'kurier',
  className = ''
}: IncomeCalculatorProps) {
  const [cities] = useState(() => getAllCities());
  const [calculatorData, setCalculatorData] = useState<CalculatorData>({
    city: initialCity,
    courierType: initialCourierType,
    hoursPerDay: 8,
    income: { perDay: 0, perWeek: 0, perMonth: 0 }
  });

  // Обновляем расчет дохода при изменении параметров
  useEffect(() => {
    if (calculatorData.city && calculatorData.courierType) {
      const newIncome = calculateIncome(calculatorData);
      setCalculatorData(prev => ({ ...prev, income: newIncome }));
    }
  }, [calculatorData.city, calculatorData.courierType, calculatorData.hoursPerDay]);

  const handleCityChange = (citySlug: string) => {
    setCalculatorData(prev => ({ ...prev, city: citySlug }));
  };

  const handleCourierTypeChange = (courierType: 'kurier' | 'avtokurier' | 'lavka') => {
    setCalculatorData(prev => ({ ...prev, courierType }));
  };

  const handleHoursChange = (hours: number) => {
    setCalculatorData(prev => ({ ...prev, hoursPerDay: hours }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Рассчитайте свой доход
      </h3>

      <div className="space-y-6">
        {/* Выбор города */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Выберите город
          </label>
          <select
            value={calculatorData.city}
            onChange={(e) => handleCityChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
          >
            <option value="">Выберите город</option>
            {cities.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.name} ({city.region})
              </option>
            ))}
          </select>
        </div>

        {/* Выбор типа курьера */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Тип курьера
          </label>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(COURIER_TYPE_LABELS).map(([type, label]) => (
              <label key={type} className="flex items-center">
                <input
                  type="radio"
                  name="courierType"
                  value={type}
                  checked={calculatorData.courierType === type}
                  onChange={(e) => handleCourierTypeChange(e.target.value as any)}
                  className="w-4 h-4 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="ml-3 text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Ползунок часов в день */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Часов в день: <span className="font-bold text-yellow-600">{calculatorData.hoursPerDay}</span>
          </label>
          <input
            type="range"
            min="1"
            max="12"
            value={calculatorData.hoursPerDay}
            onChange={(e) => handleHoursChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1 час</span>
            <span>12 часов</span>
          </div>
        </div>

        {/* Результаты расчета */}
        {calculatorData.city && calculatorData.income.perDay > 0 && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border-2 border-yellow-200">
            <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Ваш потенциальный доход
            </h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {formatCurrency(calculatorData.income.perDay)}
                </div>
                <div className="text-sm text-gray-600">в день</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {formatCurrency(calculatorData.income.perWeek)}
                </div>
                <div className="text-sm text-gray-600">в неделю</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {formatCurrency(calculatorData.income.perMonth)}
                </div>
                <div className="text-sm text-gray-600">в месяц</div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <div className="text-sm text-gray-600">
                При работе {calculatorData.hoursPerDay} часов в день
              </div>
            </div>
          </div>
        )}

        {/* CTA кнопка */}
        {calculatorData.city && calculatorData.income.perDay > 0 && (
          <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg">
            Начать зарабатывать в {cities.find(c => c.slug === calculatorData.city)?.name}
          </button>
        )}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #fbbf24, #f97316);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #fbbf24, #f97316);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}