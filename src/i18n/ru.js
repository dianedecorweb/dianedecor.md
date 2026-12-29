import { siteConfig } from '@/lib/site-config'

import ruClient from './ru.client'

/**
 * Русские тексты сайта: интерактивные компоненты из ru.client.js плюс то, что
 * рендерится только на сервере. Та же форма, что у ro.js.
 */
// Как люди ищут каждую категорию в Google; новые категории получают общую форму.
const categorySearchNames = {
  nunti: 'Оформление свадеб',
  cumetrii: 'Оформление крестин',
  aniversari: 'Оформление дней рождения',
  'decor-de-craciun': 'Новогодний и рождественский декор',
  'evenimente-corporative': 'Оформление корпоративных мероприятий',
  'cerere-in-casatorie': 'Декор для предложения руки и сердца',
}
const searchName = ({ slug, name }) => categorySearchNames[slug] ?? `${name}: декор`

const ru = {
  ...ruClient,

  meta: {
    title: `Оформление свадеб, крестин и мероприятий в Кишинёве | ${siteConfig.name}`,
    description: `Студия декора в Кишинёве: флористика и оформление свадеб, крестин, дней рождения и предложений руки и сердца по всей Молдове. Телефон: ${siteConfig.phone}.`,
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
    heroEyebrow: 'Декор мероприятий',
    heroTitle: 'Создаём декор, который превращает мгновения в воспоминания.',
    heroText: 'Флористика и декор для свадеб, крестин и особых событий.',
    heroPortfolio: 'Смотреть портфолио',
    heroContact: 'Контакты',
    seeAll: 'Смотреть все',
    contactTitle: 'Напишите нам',
  },

  portfolio: {
    metaTitle: 'Портфолио: оформление свадеб и мероприятий в Кишинёве',
    metaDescription: 'Фотографии свадеб, крестин, дней рождения и корпоративов, оформленных DianeDecor в Кишинёве и по всей Молдове.',
    title: 'Портфолио',
    filterAria: 'Выберите категорию',
    categoryMetaTitle: (category) => `${searchName(category)} в Кишинёве`,
    // Doar pentru Google; pe pagină nu apare nicio descriere.
    categoryMetaDescription: (category) => `${searchName(category)} в Кишинёве и по всей Молдове от DianeDecor. Смотрите фотографии и узнайте стоимость: ${siteConfig.phone}.`,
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
    metaTitle: 'Отзывы клиентов о декоре мероприятий',
    metaDescription: 'Отзывы клиентов DianeDecor о декоре их свадеб, крестин и мероприятий.',
    title: 'Отзывы',
    empty: 'Первые отзывы скоро появятся здесь.',
  },

  contact: {
    metaTitle: 'Контакты студии декора в Кишинёве',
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
