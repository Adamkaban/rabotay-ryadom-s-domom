import { CitiesData, City, TopCity, CalculatorData, CourierType, COURIER_TYPES } from '@/types';
import citiesData from '@/data/cities-millionniki.json';

/**
 * Получить все города с активными вакансиями
 */
export function getAllCities(): City[] {
  return citiesData.cities.filter(city =>
    Object.values(city.vacancies).some(vacancy => vacancy?.active)
  );
}

/**
 * Получить город по slug
 */
export function getCityBySlug(slug: string): City | undefined {
  return citiesData.cities.find(city => city.slug === slug);
}

/**
 * Получить топ-10 городов по максимальному доходу
 */
export function getTopCitiesByIncome(limit: number = 10): TopCity[] {
  const citiesWithMaxIncome = citiesData.cities
    .filter(city => city.vacancies.avtokurier?.active)
    .map(city => ({
      name: city.name,
      slug: city.slug,
      maxIncome: city.vacancies.avtokurier!.income.maxPerMonth,
      courierType: 'avtokurier'
    }))
    .sort((a, b) => b.maxIncome - a.maxIncome)
    .slice(0, limit);

  return citiesWithMaxIncome;
}

/**
 * Получить города с поддержкой Лавки
 */
export function getLavkaCities(): City[] {
  return citiesData.cities.filter(city => city.hasLavka);
}

/**
 * Получить доступные типы курьеров для города
 */
export function getAvailableCourierTypes(city: City): CourierType[] {
  const types: CourierType[] = [];

  if (city.vacancies.kurier?.active) {
    types.push(COURIER_TYPES.KURIER);
  }
  if (city.vacancies.avtokurier?.active) {
    types.push(COURIER_TYPES.AVTOKURIER);
  }
  if (city.vacancies.lavka?.active) {
    types.push(COURIER_TYPES.LAVKA);
  }

  return types;
}

/**
 * Рассчитать доход для калькулятора
 */
export function calculateIncome(data: CalculatorData): CalculatorData['income'] {
  const city = getCityBySlug(data.city);
  if (!city) {
    return { perDay: 0, perWeek: 0, perMonth: 0 };
  }

  const vacancy = city.vacancies[data.courierType];
  if (!vacancy) {
    return { perDay: 0, perWeek: 0, perMonth: 0 };
  }

  const perDay = vacancy.income.perHour * data.hoursPerDay;
  const perWeek = perDay * 7;
  const perMonth = perDay * 30;

  return {
    perDay: Math.round(perDay),
    perWeek: Math.round(perWeek),
    perMonth: Math.round(perMonth)
  };
}

/**
 * Получить реферальную ссылку для города и типа курьера
 */
export function getReferralLink(citySlug: string, courierType: CourierType): string {
  const city = getCityBySlug(citySlug);
  if (!city) return citiesData.meta.referralProgram.baseReferralLink;

  const vacancy = city.vacancies[courierType];
  return vacancy?.referralLink || citiesData.meta.referralProgram.baseReferralLink;
}

/**
 * Получить требования для типа курьера в городе
 */
export function getRequirements(citySlug: string, courierType: CourierType) {
  const city = getCityBySlug(citySlug);
  if (!city) return null;

  return city.vacancies[courierType]?.requirements || null;
}

/**
 * Получить ближайшие города для перелинковки
 */
export function getNearestCities(citySlug: string): string[] {
  const city = getCityBySlug(citySlug);
  return city?.nearestCities || [];
}

/**
 * Получить города с похожим доходом для перелинковки
 */
export function getSimilarIncomeCities(citySlug: string): string[] {
  const city = getCityBySlug(citySlug);
  return city?.similarIncomeCities || [];
}

/**
 * Сгенерировать URL для посадочной страницы
 */
export function generateVacancyUrl(citySlug: string, courierType: CourierType): string {
  const typeUrls = {
    [COURIER_TYPES.KURIER]: 'rabota-kuryerom',
    [COURIER_TYPES.AVTOKURIER]: 'rabota-avtokuryerom',
    [COURIER_TYPES.LAVKA]: 'rabota-kuryerom-lavka'
  };

  return `/${typeUrls[courierType]}-v-${citySlug}`;
}

/**
 * Получить все уникальные регионы
 */
export function getAllRegions(): string[] {
  const regions = new Set(citiesData.cities.map(city => city.region));
  return Array.from(regions).sort();
}

/**
 * Получить города по региону
 */
export function getCitiesByRegion(region: string): City[] {
  return citiesData.cities.filter(city => city.region === region);
}

/**
 * Поиск городов по названию
 */
export function searchCities(query: string): City[] {
  const lowercaseQuery = query.toLowerCase();
  return citiesData.cities.filter(city =>
    city.name.toLowerCase().includes(lowercaseQuery) ||
    city.region.toLowerCase().includes(lowercaseQuery)
  );
}

/**
 * Получить статистику по всем городам
 */
export function getCitiesStats() {
  const cities = getAllCities();
  const totalCities = cities.length;
  const lavkaCities = cities.filter(city => city.hasLavka).length;
  const avgPopulation = Math.round(
    cities.reduce((sum, city) => sum + city.population, 0) / totalCities
  );

  return {
    totalCities,
    lavkaCities,
    avgPopulation,
    coverage: Math.round((totalCities / 150) * 100) // Предполагаемая цель 150 городов
  };
}