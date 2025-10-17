import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import IncomeCalculator from '@/components/IncomeCalculator';
import RegistrationForm from '@/components/RegistrationForm';
import { getCityBySlug, getReferralLink, getRequirements, getNearestCities, getSimilarIncomeCities } from '@/lib/cities';

interface PageProps {
  params: {
    gorod: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const city = getCityBySlug(params.gorod);

  if (!city) {
    return {
      title: 'Город не найден',
    };
  }

  const maxIncome = city.vacancies.kurier?.income.maxPerMonth || 0;

  return {
    title: `Работа курьером в ${city.name} — до ${Math.round(maxIncome / 1000)}₽/мес | Яндекс.Еда 2025`,
    description: `Работа пешим курьером в ${city.name}. Доход до ${Math.round(maxIncome / 1000)} рублей в месяц. Ежедневные выплаты. Гибкий график. Регистрация за 1 минуту.`,
    keywords: `работа курьером ${city.name}, пеший курьер ${city.name}, вакансии курьер ${city.name}, Яндекс Еда ${city.name}`,
  };
}

export default function VacancyPage({ params }: PageProps) {
  const city = getCityBySlug(params.gorod);

  if (!city || !city.vacancies.kurier?.active) {
    notFound();
  }

  const vacancy = city.vacancies.kurier;
  const requirements = getRequirements(params.gorod, 'kurier');
  const nearestCities = getNearestCities(params.gorod);
  const similarCities = getSimilarIncomeCities(params.gorod);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero секция */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex mb-8" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <a href="/" className="text-gray-700 hover:text-yellow-600">
                  Главная
                </a>
              </li>
              <li>
                <div className="flex items-center">
                  <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                  </svg>
                  <span className="ml-1 text-gray-500">{city.name}</span>
                </div>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Работа курьером в {city.name}
              </h1>
              <div className="text-3xl font-bold text-green-600 mb-4">
                до {formatCurrency(vacancy.income.maxPerMonth)} в месяц
              </div>
              <p className="text-xl text-gray-600 mb-8">
                Станьте пешим курьером в Яндекс.Еда. Гибкий график работы,
                ежедневные выплаты и стабильный доход в вашем районе.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg">
                  Начать зарабатывать
                </button>
                <button className="border-2 border-gray-300 hover:border-yellow-400 text-gray-700 hover:text-yellow-600 font-bold py-4 px-8 rounded-lg text-lg transition-all">
                  Посмотреть требования
                </button>
              </div>
            </div>

            <div>
              <RegistrationForm city={city.slug} courierType="kurier" />
            </div>
          </div>
        </div>
      </section>

      {/* Сколько можно заработать */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Сколько можно заработать в {city.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatCurrency(vacancy.income.perHour)}
              </div>
              <div className="text-gray-600">в час</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatCurrency(vacancy.income.perDay)}
              </div>
              <div className="text-gray-600">в день</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {formatCurrency(vacancy.income.perMonth)}
              </div>
              <div className="text-gray-600">в месяц</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200">
              <div className="text-2xl font-bold text-orange-600 mb-2">
                {formatCurrency(vacancy.income.maxPerMonth)}
              </div>
              <div className="text-gray-600">максимум</div>
            </div>
          </div>

          <IncomeCalculator
            initialCity={city.slug}
            initialCourierType="kurier"
            className="max-w-4xl mx-auto"
          />
        </div>
      </section>

      {/* Требования */}
      {requirements && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Требования к кандидатам
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-lg">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Возраст</h3>
                  <p className="text-gray-600">{requirements.age}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-lg">📱</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Телефон</h3>
                  <p className="text-gray-600">{requirements.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 text-lg">📋</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Документы</h3>
                  <p className="text-gray-600">{requirements.documents.join(', ')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 text-lg">🚶</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Транспорт</h3>
                  <p className="text-gray-600">{requirements.transport || 'Не требуется'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 text-lg">⭐</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Опыт работы</h3>
                  <p className="text-gray-600">{requirements.experience}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Как начать работать */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Как начать работать в {city.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Регистрация', desc: 'Заполните форму выше' },
              { step: 2, title: 'Подтверждение', desc: 'Получите инструкции по email' },
              { step: 3, title: 'Обучение', desc: 'Пройдите краткое обучение' },
              { step: 4, title: 'Старт', desc: 'Начните зарабатывать' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Локальный контент */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            О работе курьером в {city.name}
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-200">
            <p className="text-lg text-gray-700 mb-4">
              {city.name} — один из самых активных городов для работы курьером в Яндекс.Еда.
              Здесь всегда много заказов и возможность заработать хорошие деньги.
            </p>
            <p className="text-lg text-gray-700">
              Тысячи жителей города ежедневно заказывают еду через наше приложение,
              поэтому работа курьером здесь всегда востребована и хорошо оплачивается.
            </p>
          </div>
        </div>
      </section>

      {/* Другие вакансии в городе */}
      {nearestCities.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Другие вакансии в {city.region}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nearestCities.slice(0, 3).map((citySlug) => {
                const nearCity = getCityBySlug(citySlug);
                if (!nearCity) return null;

                return (
                  <a
                    key={citySlug}
                    href={`/rabota-kuryerom-v-${citySlug}`}
                    className="block p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-200 hover:border-yellow-400 transition-all transform hover:scale-105"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {nearCity.name}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      до {formatCurrency(nearCity.vacancies.kurier?.income.maxPerMonth || 0)} в месяц
                    </p>
                    <span className="text-yellow-600 font-medium">Посмотреть вакансии →</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Финальный CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-400 to-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Готовы начать зарабатывать в {city.name}?
          </h2>
          <p className="text-xl text-yellow-100 mb-8">
            Заполните форму выше и начните работу уже через 24 часа
          </p>
          <button className="bg-white text-orange-600 font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
            Отправить заявку
          </button>
        </div>
      </section>
    </div>
  );
}