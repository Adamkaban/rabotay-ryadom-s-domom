// Типы данных для платформы курьеров Яндекс.Еда/Яндекс.Лавка

export interface IncomeData {
  perHour: number;
  perDay: number;
  perMonth: number;
  maxPerMonth: number;
}

export interface Requirements {
  age: string;
  documents: string[];
  phone: string;
  transport?: string;
  experience: string;
}

export interface VacancyType {
  active: boolean;
  referralLink: string;
  income: IncomeData;
  type: string;
  requirements?: Requirements;
}

export interface CityVacancies {
  kurier?: VacancyType;
  avtokurier?: VacancyType;
  lavka?: VacancyType;
}

export interface City {
  id: number;
  name: string;
  slug: string;
  region: string;
  population: number;
  hasLavka: boolean;
  vacancies: CityVacancies;
  nearestCities: string[];
  similarIncomeCities: string[];
}

export interface CitiesData {
  meta: {
    version: string;
    lastUpdated: string;
    currency: string;
    referralProgram: {
      reward: string;
      conditions: string;
      baseReferralLink: string;
      linkAttributes: string;
    };
  };
  cities: City[];
}

// Типы для форм
export interface RegistrationForm {
  name: string;
  phone: string;
  city: string;
  courierType: 'kurier' | 'avtokurier' | 'lavka';
  promoCode?: string;
}

// Типы для калькулятора дохода
export interface CalculatorData {
  city: string;
  courierType: 'kurier' | 'avtokurier' | 'lavka';
  hoursPerDay: number;
  income: {
    perDay: number;
    perWeek: number;
    perMonth: number;
  };
}

// Типы для SEO
export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  openGraph?: {
    title: string;
    description: string;
    type: string;
    locale: string;
  };
}

// Типы для компонентов
export interface TopCity {
  name: string;
  slug: string;
  maxIncome: number;
  courierType: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon?: string;
}

// Константы
export const COURIER_TYPES = {
  KURIER: 'kurier',
  AVTOKURIER: 'avtokurier',
  LAVKA: 'lavka'
} as const;

export const COURIER_TYPE_LABELS = {
  [COURIER_TYPES.KURIER]: 'Пеший/велокурьер',
  [COURIER_TYPES.AVTOKURIER]: 'Автокурьер',
  [COURIER_TYPES.LAVKA]: 'Курьер Лавка'
} as const;

export type CourierType = typeof COURIER_TYPES[keyof typeof COURIER_TYPES];