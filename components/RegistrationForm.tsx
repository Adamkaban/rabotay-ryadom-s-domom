'use client';

import { useState } from 'react';
import { RegistrationForm as RegistrationFormType, COURIER_TYPE_LABELS } from '@/types';
import { getAllCities } from '@/lib/cities';

interface RegistrationFormProps {
  city?: string;
  courierType?: 'kurier' | 'avtokurier' | 'lavka';
  className?: string;
}

export default function RegistrationForm({
  city = '',
  courierType = 'kurier',
  className = ''
}: RegistrationFormProps) {
  const [cities] = useState(() => getAllCities());
  const [formData, setFormData] = useState<RegistrationFormType>({
    name: '',
    phone: '',
    city: city,
    courierType: courierType,
    promoCode: ''
  });
  const [errors, setErrors] = useState<Partial<RegistrationFormType>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const formatPhone = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11 && cleaned.startsWith('7')) {
      return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7, 9)}-${cleaned.slice(9, 11)}`;
    }
    return phone;
  };

  const handleInputChange = (field: keyof RegistrationFormType, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Очищаем ошибку при изменении поля
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value);
    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<RegistrationFormType> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Введите ваше имя';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    if (!formData.city) {
      newErrors.city = 'Выберите город';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Здесь будет отправка данных на сервер
      console.log('Отправка данных:', formData);

      // Имитация отправки
      await new Promise(resolve => setTimeout(resolve, 1000));

      alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
      setFormData({
        name: '',
        phone: '',
        city: city,
        courierType: courierType,
        promoCode: ''
      });
    } catch (error) {
      alert('Произошла ошибка при отправке заявки. Попробуйте еще раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Регистрация исполнителя
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Имя */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ваше имя *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Введите ваше имя"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Телефон */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Номер телефона *
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="+7 (999) 999-99-99"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Город */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Город
          </label>
          <select
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors ${
              errors.city ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Выберите город</option>
            {cities.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.name}
              </option>
            ))}
          </select>
          {errors.city && (
            <p className="text-red-500 text-sm mt-1">{errors.city}</p>
          )}
        </div>

        {/* Тип курьера */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Тип курьера
          </label>
          <div className="space-y-2">
            {Object.entries(COURIER_TYPE_LABELS).map(([type, label]) => (
              <label key={type} className="flex items-center">
                <input
                  type="radio"
                  name="courierType"
                  value={type}
                  checked={formData.courierType === type}
                  onChange={(e) => handleInputChange('courierType', e.target.value)}
                  className="w-4 h-4 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="ml-3 text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Промокод (скрытое поле) */}
        <input
          type="hidden"
          value={formData.promoCode}
          onChange={(e) => handleInputChange('promoCode', e.target.value)}
        />

        {/* Кнопка отправки */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 disabled:transform-none disabled:hover:scale-100 shadow-lg"
        >
          {isSubmitting ? 'Отправляем...' : 'Отправить заявку'}
        </button>
      </form>

      <p className="text-xs text-gray-500 mt-4 text-center">
        * Обязательные поля. Ваши данные защищены и не передаются третьим лицам.
      </p>
    </div>
  );
}