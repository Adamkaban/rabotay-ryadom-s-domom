import { City } from '@/types';

interface StructuredDataProps {
  city: City;
  courierType: 'kurier' | 'avtokurier' | 'lavka';
  type: 'JobPosting' | 'BreadcrumbList' | 'FAQPage';
}

export default function StructuredData({ city, courierType, type }: StructuredDataProps) {
  const vacancy = city.vacancies[courierType];
  if (!vacancy) return null;

  const baseUrl = 'https://yandex-couriers.ru';
  const currentUrl = `${baseUrl}/rabota-${courierType === 'kurier' ? 'kuryerom' : courierType === 'avtokurier' ? 'avtokuryerom' : 'kuryerom-lavka'}-v-${city.slug}`;

  if (type === 'JobPosting') {
    const jobPostingData = {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: `Работа ${courierType === 'kurier' ? 'пешим курьером' : courierType === 'avtokurier' ? 'автокурьером' : 'курьером Лавка'} в ${city.name}`,
      description: `Работа курьером в Яндекс.Еда в ${city.name}. Доход до ${Math.round(vacancy.income.maxPerMonth / 1000)} рублей в месяц. Ежедневные выплаты.`,
      datePosted: new Date().toISOString().split('T')[0],
      validThrough: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      employmentType: 'CONTRACTOR',
      hiringOrganization: {
        '@type': 'Organization',
        name: 'Яндекс.Еда',
        sameAs: 'https://eda.yandex.ru'
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: city.name,
          addressRegion: city.region,
          addressCountry: 'RU'
        }
      },
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: 'RUB',
        value: {
          '@type': 'QuantitativeValue',
          minValue: vacancy.income.perMonth,
          maxValue: vacancy.income.maxPerMonth,
          unitText: 'MONTH'
        }
      },
      skills: 'Доставка, Пунктуальность, Коммуникабельность',
      url: currentUrl
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingData, null, 0)
        }}
      />
    );
  }

  if (type === 'BreadcrumbList') {
    const breadcrumbData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Главная',
          item: baseUrl
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: city.name,
          item: currentUrl
        }
      ]
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData, null, 0)
        }}
      />
    );
  }

  if (type === 'FAQPage') {
    const faqData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `Как устроиться курьером в ${city.name}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Для устройства курьером в Яндекс.Еда в ${city.name} нужно заполнить форму регистрации на нашем сайте, пройти обучение и получить доступ к системе заказов.'
          }
        },
        {
          '@type': 'Question',
          name: `Сколько можно заработать курьером в ${city.name}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `В ${city.name} курьеры зарабатывают от ${Math.round(vacancy.income.perMonth / 1000)} до ${Math.round(vacancy.income.maxPerMonth / 1000)} рублей в месяц в зависимости от количества отработанных часов и выполненных заказов.`
          }
        },
        {
          '@type': 'Question',
          name: 'Какие требования к курьерам?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Курьером в Яндекс.Еда может устроиться любой человек старше 18 лет с паспортом РФ и медицинской книжкой. Опыт работы не требуется.'
          }
        }
      ]
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqData, null, 0)
        }}
      />
    );
  }

  return null;
}