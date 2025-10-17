import { Step } from '@/types';

interface HowItWorksProps {
  className?: string;
}

export default function HowItWorks({ className = '' }: HowItWorksProps) {
  const steps: Step[] = [
    {
      id: 1,
      title: 'Регистрация',
      description: 'Заполните простую форму с вашими данными - это займет меньше минуты',
      icon: '📝'
    },
    {
      id: 2,
      title: 'Подтверждение',
      description: 'Получите подтверждение и инструкции по электронной почте или в мессенджере',
      icon: '✅'
    },
    {
      id: 3,
      title: 'Обучение',
      description: 'Пройдите краткое обучение и получите доступ к системе заказов',
      icon: '🎓'
    },
    {
      id: 4,
      title: 'Начните зарабатывать',
      description: 'Выходите на линию и выполняйте заказы в удобное для вас время',
      icon: '💰'
    }
  ];

  return (
    <div className={`bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 ${className}`}>
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Как начать работать
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div key={step.id} className="relative">
            {/* Стрелка между шагами (кроме последнего) */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 -right-3 w-6 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 z-10">
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-yellow-400 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
              </div>
            )}

            <div className="text-center group">
              {/* Номер шага */}
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-bold transition-all group-hover:scale-110 ${
                index === 0
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                  : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-600 group-hover:from-yellow-100 group-hover:to-orange-100'
              }`}>
                {step.icon}
              </div>

              {/* Заголовок */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>

              {/* Описание */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA блок внизу */}
      <div className="mt-10 text-center">
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Готовы начать?
          </h3>
          <p className="text-gray-700 mb-4">
            Присоединяйтесь к тысячам исполнителей, которые уже зарабатывают с Яндекс.Еда
          </p>
          <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg">
            Регистрация за 1 минуту
          </button>
        </div>
      </div>
    </div>
  );
}