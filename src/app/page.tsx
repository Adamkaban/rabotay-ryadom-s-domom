import { Metadata } from 'next';
import IncomeCalculator from '@/components/IncomeCalculator';
import TopCities from '@/components/TopCities';
import HowItWorks from '@/components/HowItWorks';

export const metadata: Metadata = {
  title: 'Работа курьером в вашем городе — до 160 000₽/мес | Яндекс.Еда 2025',
  description: 'Работа курьером в Яндекс.Еда и Яндекс.Лавка. Доход до 160 000 рублей в месяц. Ежедневные выплаты. Гибкий график. Регистрация за 1 минуту.',
  keywords: 'работа курьером, Яндекс Еда, доставка еды, заработок курьером, вакансии курьер',
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero секция */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Работа курьером без опыта
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Станьте исполнителем в Яндекс.Еда или Яндекс.Лавка. Гибкий график,
              ежедневные выплаты и доход до 160 000 рублей в месяц в вашем городе.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg">
                Начать зарабатывать
              </button>
              <button className="border-2 border-gray-300 hover:border-yellow-400 text-gray-700 hover:text-yellow-600 font-bold py-4 px-8 rounded-lg text-lg transition-all">
                Узнать больше
              </button>
            </div>
          </div>

          {/* Калькулятор дохода */}
          <div className="mb-16">
            <IncomeCalculator className="max-w-4xl mx-auto" />
          </div>
        </div>
      </section>

      {/* Топ городов */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <TopCities limit={10} className="max-w-6xl mx-auto" />
        </div>
      </section>

      {/* Как это работает */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <HowItWorks className="max-w-6xl mx-auto" />
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Почему выбирают нас
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Тысячи исполнителей уже зарабатывают с нами. Присоединяйтесь!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Ежедневные выплаты
              </h3>
              <p className="text-gray-600">
                Получайте деньги каждый день без задержек и комиссий
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Гибкий график
              </h3>
              <p className="text-gray-600">
                Работайте когда удобно - утром, днем, вечером или ночью
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Быстрый старт
              </h3>
              <p className="text-gray-600">
                Начните работать уже через 24 часа после регистрации
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Финальный CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-400 to-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Готовы начать зарабатывать?
          </h2>
          <p className="text-xl text-yellow-100 mb-8">
            Присоединяйтесь к команде исполнителей Яндекс.Еда прямо сейчас
          </p>
          <button className="bg-white text-orange-600 font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
            Регистрация за 1 минуту
          </button>
        </div>
      </section>
    </div>
  );
}
