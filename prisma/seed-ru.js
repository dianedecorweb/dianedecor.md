/**
 * Completează traducerile rusești ale conținutului existent (categorii și
 * recenzii), după slug sau după numele autorului.
 *
 *   node prisma/seed-ru.js           completează doar câmpurile rusești goale
 *   node prisma/seed-ru.js --force   le rescrie și pe cele completate
 *
 * Fără --force nu atinge nimic din ce a scris studioul în panou.
 */
import './load-env.js'

import { PrismaClient } from '@prisma/client'

const FORCE = process.argv.includes('--force')

const categories = {
  nunti: {
    nameRu: 'Свадьбы',
    descriptionRu: 'Полный декор свадьбы: арка, президиум, столы, зал и улица, продуманные как одна концепция.',
  },
  cumetrii: {
    nameRu: 'Крестины',
    descriptionRu: 'Фотозоны, декор столов и шары для крестин — в тёплых тонах и без излишеств.',
  },
  'cerere-in-casatorie': {
    nameRu: 'Предложение руки и сердца',
    descriptionRu:
      'Романтичные сетапы в помещении и на улице, смонтированные незаметно, со свечами, объёмными буквами и цветами.',
  },
  aniversari: {
    nameRu: 'Дни рождения',
    descriptionRu: 'Дни рождения для детей и взрослых: фотозона, кенди-бар, объёмные цифры и декор столов.',
  },
  'cununie-in-aer-liber': {
    nameRu: 'Выездные церемонии',
    descriptionRu: 'Церемонии в саду, на винограднике или у воды, с аркой, дорожкой и стульями для гостей.',
  },
  'decor-de-craciun': {
    nameRu: 'Рождественский декор',
    descriptionRu:
      'Сезонный декор для магазинов, ресторанов и домов — монтаж и демонтаж силами нашей команды.',
  },
  'evenimente-corporative': {
    nameRu: 'Корпоративные мероприятия',
    descriptionRu: 'Гала-вечера, запуски брендов и корпоративы с декором в фирменном стиле клиента.',
  },
}

/** După numele autorului: id-urile diferă de la o bază la alta. */
const testimonials = {
  'Dumitru B.': {
    eventTypeRu: 'Крестины, Бельцы',
    contentRu:
      'Приехали из Кишинёва в Бельцы, смонтировали всё за два часа и собрали в конце вечера. Цена из предложения оказалась окончательной, без доплат.',
  },
  'Nicoleta P.': {
    eventTypeRu: 'Свадьба, Орхей',
    contentRu:
      'У нас был маленький зал, и я боялась, что будет выглядеть перегруженно. Мне предложили убрать половину того, что я хотела изначально, и это было правильное решение. Получилось ровно столько, сколько нужно.',
  },
  'Ana M.': {
    eventTypeRu: 'Свадьба, Кишинёв',
    contentRu:
      'Мы встречались три раза до свадьбы, и каждый раз уходили с чёткими ответами, а не с общими словами. В день свадьбы мы вошли в зал в обещанное время, и всё было готово. В тот день мне не пришлось решать ни одного вопроса по телефону.',
  },
  'Cristina R.': {
    eventTypeRu: 'Свадьба, Сороки',
    contentRu:
      'У нас было 210 гостей, и я ожидала хаоса на монтаже. Команда работала организованно и не мешала персоналу ресторана. Все 21 стол выглядели одинаково.',
  },
  'Victoria C.': {
    eventTypeRu: '40-летие, Кишинёв',
    contentRu:
      'Я просила обойтись без шаров и цифр, и это была первая студия, которая не пыталась меня переубедить. Декор получился именно таким, как я описала при первом разговоре.',
  },
  'Sergiu T.': {
    eventTypeRu: 'Выездная церемония, Орхей',
    contentRu:
      'Приехали посмотреть сад, прежде чем назвать цену, и прямо сказали, что там делать не имеет смысла. Ценю, что мне не продавали то, что мне было не нужно.',
  },
}

const isEmpty = (value) => (Array.isArray(value) ? value.length === 0 : !value?.trim())

/** Scrie doar câmpurile rusești goale (sau toate, cu --force). Întoarce câte a scris. */
async function fill(model, rows, keyField, translations) {
  let written = 0
  for (const row of rows) {
    const translation = translations[row[keyField]]
    if (!translation) continue
    const data = Object.fromEntries(
      Object.entries(translation).filter(([field]) => FORCE || isEmpty(row[field]))
    )
    if (Object.keys(data).length === 0) continue
    await model.update({ where: { id: row.id }, data })
    written += 1
  }
  return written
}

const prisma = new PrismaClient()

try {
  const results = {
    categorii: await fill(prisma.category, await prisma.category.findMany(), 'slug', categories),
    recenzii: await fill(prisma.testimonial, await prisma.testimonial.findMany(), 'authorName', testimonials),
  }
  console.log('Actualizate:', results)
} finally {
  await prisma.$disconnect()
}
