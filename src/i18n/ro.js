import { siteConfig } from '@/lib/site-config'

import roClient from './ro.client'

/**
 * Textele site-ului în română: cele ale componentelor interactive din
 * ro.client.js, plus cele care se randează doar pe server. Puține, la cererea
 * studioului: titluri și date de contact, fără descrieri de întreținut.
 * ru.js are exact aceeași formă.
 */
const ro = {
  ...roClient,

  meta: {
    title: `${siteConfig.name} — decor pentru evenimente în Chișinău`,
    description: 'Decor pentru nunți, cumetrii și evenimente în Chișinău și în toată Moldova.',
    locale: 'ro_MD',
    country: 'Republica Moldova',
  },

  footer: {
    navigation: 'Navigare',
    contact: 'Contacte',
    address: siteConfig.address,
    workingHours: siteConfig.workingHours,
    rights: 'Toate drepturile rezervate.',
  },

  home: {
    heroEyebrow: 'Decor pentru evenimente · Chișinău',
    heroTitle: 'Creăm decoruri care transformă momentele în amintiri.',
    heroText: 'Design floral și decor pentru nunți, cumetrii și evenimente speciale.',
    heroPortfolio: 'Vezi portofoliul',
    heroContact: 'Contacte',
    seeAll: 'Vezi toate',
    contactTitle: 'Scrie-ne',
  },

  portfolio: {
    metaTitle: 'Portofoliu',
    metaDescription: 'Nunți, cumetrii și evenimente decorate de DianeDecor.',
    title: 'Portofoliu',
    filterAria: 'Alege categoria',
    categoryMetaTitle: (name) => `Portofoliu: ${name}`,
    // Doar pentru Google; pe pagină nu apare nicio descriere, cum a cerut studioul.
    categoryMetaDescription: (name) => `${name}: decoruri realizate de DianeDecor în Chișinău și în toată Moldova. Fotografii din portofoliu.`,
    projectMetaDescription: (title, category) => `${title}, ${category.toLowerCase()}: fotografii cu decorul realizat de DianeDecor, Chișinău.`,
    categoryUnavailable: 'Categorie indisponibilă',
    emptyTitle: 'Momentan nu sunt proiecte în această categorie.',
    emptyAction: 'Vezi tot portofoliul',
    emptyAll: 'Lucrările apar aici în curând.',
  },

  project: {
    unavailable: 'Proiect indisponibil',
    beforeAfter: 'Înainte și după',
    gallery: 'Galerie foto',
    neighbours: 'Alte proiecte din aceeași categorie',
    previous: 'Anterior',
    next: 'Următor',
  },

  info: {
    metaTitle: 'Recenzii',
    metaDescription: 'Recenziile clienților DianeDecor despre decorul nunților, cumetriilor și evenimentelor lor.',
    title: 'Recenzii',
    empty: 'Primele recenzii apar aici în curând.',
  },

  contact: {
    metaTitle: 'Contacte',
    metaDescription: `Adresa: ${siteConfig.address}. Program: ${siteConfig.workingHours}. Telefon: ${siteConfig.phone}.`,
    title: 'Contacte',
    address: 'Adresa oficiului',
    hours: 'Program',
    phone: 'Telefon',
    map: 'Vezi pe hartă',
    formTitle: 'Sau lasă-ne un mesaj',
    call: 'Sună acum',
    whatsapp: 'WhatsApp',
  },
}

export default ro
