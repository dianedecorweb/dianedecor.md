import { siteConfig } from '@/lib/site-config'

import roClient from './ro.client'

/**
 * Textele site-ului în română: cele ale componentelor interactive din
 * ro.client.js, plus cele care se randează doar pe server. Puține, la cererea
 * studioului: titluri și date de contact, fără descrieri de întreținut.
 * ru.js are exact aceeași formă.
 */
// Cum caută lumea pe Google fiecare categorie; categoriile noi din panou primesc forma generală.
const categorySearchNames = {
  nunti: 'Decor nunți',
  cumetrii: 'Decor cumetrii și botezuri',
  aniversari: 'Decor aniversări și zile de naștere',
  'decor-de-craciun': 'Decor de Crăciun',
  'evenimente-corporative': 'Decor evenimente corporative',
  'cerere-in-casatorie': 'Decor cerere în căsătorie',
}
const searchName = ({ slug, name }) => categorySearchNames[slug] ?? `Decor ${name.toLowerCase()}`

const ro = {
  ...roClient,

  meta: {
    title: `Decor nunți, cumetrii și evenimente în Chișinău | ${siteConfig.name}`,
    description: `Studio de decor în Chișinău: design floral și decor pentru nunți, cumetrii, aniversări și cereri în căsătorie, în toată Moldova. Cere o ofertă: ${siteConfig.phone}.`,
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
    heroEyebrow: 'Decor pentru evenimente',
    heroTitle: 'Creăm decoruri care transformă momentele în amintiri.',
    heroText: 'Design floral și decor pentru nunți, cumetrii și evenimente speciale.',
    heroPortfolio: 'Vezi portofoliul',
    heroContact: 'Contacte',
    seeAll: 'Vezi toate',
    contactTitle: 'Scrie-ne',
  },

  portfolio: {
    metaTitle: 'Portofoliu decor nunți și evenimente în Chișinău',
    metaDescription: 'Fotografii cu nunți, cumetrii, aniversări și evenimente corporative decorate de DianeDecor în Chișinău și în toată Moldova.',
    title: 'Portofoliu',
    filterAria: 'Alege categoria',
    categoryMetaTitle: (category) => `${searchName(category)} în Chișinău`,
    // Doar pentru Google; pe pagină nu apare nicio descriere, cum a cerut studioul.
    categoryMetaDescription: (category) => `${searchName(category)} în Chișinău și în toată Moldova, de la DianeDecor. Vezi fotografii din portofoliu și cere o ofertă: ${siteConfig.phone}.`,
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
    metaTitle: 'Recenzii clienți decor evenimente',
    metaDescription: 'Recenziile clienților DianeDecor despre decorul nunților, cumetriilor și evenimentelor lor.',
    title: 'Recenzii',
    empty: 'Primele recenzii apar aici în curând.',
  },

  contact: {
    metaTitle: 'Contacte studio decor în Chișinău',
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
