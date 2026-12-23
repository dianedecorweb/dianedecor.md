import { siteConfig } from '@/lib/site-config'

import ruClient from './ru.client'

/**
 * Русские тексты сайта: интерактивные компоненты из ru.client.js плюс то, что
 * рендерится только на сервере. Та же форма, что у ro.js.
 */
const ru = {
  ...ruClient,

  meta: {
    title: `${siteConfig.name} — декор мероприятий в Кишинёве`,
    description: 'Декор свадеб, крестин и мероприятий в Кишинёве и по всей Молдове.',
    locale: 'ru_MD',
    country: 'Республика Молдова',
  },

  footer: {
    navigation: 'Навигация',
    contact: 'Контакты',
    address: 'шос. Мунчешть 137, 4 этаж, Кишинёв',
    workingHours: 'Пн – Пт, 09:00 – 18:00',
    rights: 'Все права защищены.',
  },

  home: {
    heroEyebrow: 'Декор мероприятий · Кишинёв',
    heroTitle: 'Создаём декор, который превращает мгновения в воспоминания.',
    heroText: 'Флористика и декор для свадеб, крестин и особых событий.',
    heroPortfolio: 'Смотреть портфолио',
    heroContact: 'Контакты',
    seeAll: 'Смотреть все',
    contactTitle: 'Напишите нам',
  },

  portfolio: {
    metaTitle: 'Портфолио',
    metaDescription: 'Свадьбы, крестины и мероприятия, оформленные DianeDecor.',
    title: 'Портфолио',
    filterAria: 'Выберите категорию',
    categoryMetaTitle: (name) => `Портфолио: ${name}`,
    // Doar pentru Google; pe pagină nu apare nicio descriere.
    categoryMetaDescription: (name) => `${name}: декор от DianeDecor в Кишинёве и по всей Молдове. Фотографии из портфолио.`,
    projectMetaDescription: (title, category) => `${title}, ${category.toLowerCase()}: фотографии декора от DianeDecor, Кишинёв.`,
    categoryUnavailable: 'Категория недоступна',
    emptyTitle: 'В этой категории пока нет проектов.',
    emptyAction: 'Смотреть всё портфолио',
    emptyAll: 'Работы скоро появятся здесь.',
  },

  project: {
    unavailable: 'Проект недоступен',
    beforeAfter: 'До и после',
    gallery: 'Фотогалерея',
    neighbours: 'Другие проекты той же категории',
    previous: 'Предыдущий',
    next: 'Следующий',
  },

  info: {
    metaTitle: 'Отзывы',
    metaDescription: 'Отзывы клиентов DianeDecor о декоре их свадеб, крестин и мероприятий.',
    title: 'Отзывы',
    empty: 'Первые отзывы скоро появятся здесь.',
  },

  contact: {
    metaTitle: 'Контакты',
    metaDescription: 'Адрес: шос. Мунчешть 137, 4 этаж, Кишинёв. Пн – Пт, 09:00 – 18:00.',
    title: 'Контакты',
    address: 'Адрес офиса',
    hours: 'Часы работы',
    phone: 'Телефон',
    map: 'Открыть на карте',
    formTitle: 'Или оставьте сообщение',
    call: 'Позвонить',
    whatsapp: 'WhatsApp',
  },
}

export default ru
