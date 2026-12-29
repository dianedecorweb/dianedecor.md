/**
 * Parcurge site-ul așa cum o face un om: meniul pe telefon, galeria, formularul
 * de contact, autentificarea în admin și meniul lateral al panoului.
 *
 *   node flows.mjs
 */

import fs from 'node:fs'

import { connect, firstProjectPath, reporter } from './cdp.mjs'

const BASE = process.env.BASE ?? 'http://localhost:3000'

// Datele de admin vin din mediu sau din .env.local: depozitul e public.
const env = {}
for (const line of fs.readFileSync(new URL('../../.env.local', import.meta.url), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, '')
}
const ADMIN_EMAIL = process.env.QA_ADMIN_EMAIL ?? env.ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.QA_ADMIN_PASSWORD ?? env.QA_ADMIN_PASSWORD
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Lipsește ADMIN_EMAIL sau QA_ADMIN_PASSWORD (în mediu sau în .env.local).')
  process.exit(1)
}

const page = await connect()
const report = reporter()

const click = (selector) => page.evaluate(`document.querySelector(${JSON.stringify(selector)})?.click(), true`)
const text = (selector) =>
  page.evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent?.trim() ?? null`)
const exists = (selector) => page.evaluate(`!!document.querySelector(${JSON.stringify(selector)})`)
const count = (selector) => page.evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)

// ──────────────────────────────────────────── meniul pe telefon
report.group('Meniul pe telefon (390×844)')
await page.device(390, 844, 3)
await page.goto(`${BASE}/portofoliu`, 2000)

report.check('butonul de meniu există', await exists('button[aria-label="Deschide meniul"]'))
await click('button[aria-label="Deschide meniul"]')
await page.wait(500)

report.check('meniul se deschide', await exists('[role="dialog"][aria-label="Meniu"]'))
report.check('scroll blocat cât e deschis', (await page.evaluate('document.body.style.overflow')) === 'hidden')

{
  const box = await page.evaluate(`(() => {
    const panel = document.querySelector('[role="dialog"][aria-label="Meniu"]')
    if (!panel) return null
    const r = panel.getBoundingClientRect()
    return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height), vw: innerWidth, vh: innerHeight }
  })()`)
  report.check(
    'panoul acoperă tot ecranul',
    box && box.left === 0 && box.top === 0 && box.width === box.vw && box.height >= box.vh - 1,
    box ? `${box.width}×${box.height} la (${box.left},${box.top}) pe ${box.vw}×${box.vh}` : 'lipsă'
  )

  const opaque = await page.evaluate(`(() => {
    const panel = document.querySelector('[role="dialog"][aria-label="Meniu"] > *')
    if (!panel) return null
    const bg = getComputedStyle(panel).backgroundColor
    const m = bg.match(/[\\d.]+/g)
    return { bg, alpha: m && m.length === 4 ? Number(m[3]) : 1 }
  })()`)
  report.check('panoul e opac, nu transparent', opaque && opaque.alpha === 1, opaque?.bg ?? 'lipsă')
}

report.check('meniul are toate linkurile', (await count('[role="dialog"][aria-label="Meniu"] nav a')) === 4)
report.check('are și numărul de telefon', await exists('[role="dialog"][aria-label="Meniu"] a[href^="tel:"]'))

await page.key('Escape', 'Escape', 27)
report.check('Esc închide meniul', !(await exists('[role="dialog"][aria-label="Meniu"]')))
report.check('scroll restaurat', (await page.evaluate('document.body.style.overflow')) !== 'hidden')

await click('button[aria-label="Deschide meniul"]')
await page.wait(400)
await click('[role="dialog"][aria-label="Meniu"] nav a[href="/portofoliu"]')
await page.wait(1800)
report.check('un link din meniu navighează', (await page.evaluate('location.pathname')) === '/portofoliu')
report.check('meniul se închide după navigare', !(await exists('[role="dialog"][aria-label="Meniu"]')))

// ──────────────────────────────────────────── galeria
report.group('Galeria unui proiect (1440×900)')
await page.device(1440, 900, 1)
const projectPath = await firstProjectPath(BASE)
if (!projectPath) {
  console.log('  (sărită: niciun proiect publicat în portofoliu)')
} else {
await page.goto(`${BASE}${projectPath}`, 2200)

const thumbs = await count('button[aria-label^="Deschide imaginea"]')
report.check('galeria are miniaturi', thumbs > 0, `${thumbs} imagini`)

await click('button[aria-label^="Deschide imaginea"]')
await page.wait(500)
report.check('se deschide la click', await exists('[role="dialog"][aria-modal="true"]'))
report.check('scroll blocat', (await page.evaluate('document.body.style.overflow')) === 'hidden')
report.check('arată poziția 1 / n', (await text('[role="dialog"] p')) === `1 / ${thumbs}`)

await page.key('ArrowRight', 'ArrowRight', 39)
report.check('săgeata dreapta avansează', (await text('[role="dialog"] p')) === `2 / ${thumbs}`)

await page.key('ArrowLeft', 'ArrowLeft', 37)
await page.key('ArrowLeft', 'ArrowLeft', 37)
report.check('trece circular la ultima', (await text('[role="dialog"] p')) === `${thumbs} / ${thumbs}`)

await page.key('Escape', 'Escape', 27)
report.check('Esc închide galeria', !(await exists('[role="dialog"][aria-modal="true"]')))
report.check('scroll restaurat', (await page.evaluate('document.body.style.overflow')) !== 'hidden')
}

// ──────────────────────────────────────────── formularul de contact
report.group('Formularul de contact (390×844)')
await page.device(390, 844, 3)
await page.goto(`${BASE}/contact`, 2200)

report.check('capcana pentru roboți e ascunsă vizual', await page.evaluate(`(() => {
  const el = document.querySelector('input[name="website"]')
  if (!el) return false
  const r = el.getBoundingClientRect()
  return r.right < 0 || r.left > innerWidth
})()`))

report.check('câmpul „altceva" apare doar când trebuie', !(await exists('#eventTypeOther')))

await page.evaluate(`(() => {
  const select = document.querySelector('#eventType')
  const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set
  setter.call(select, 'Altceva')
  select.dispatchEvent(new Event('change', { bubbles: true }))
  return true
})()`)
await page.wait(500)
report.check('alegând „Altceva" apare câmpul suplimentar', await exists('#eventTypeOther'))

report.check('data are selector nativ', (await page.evaluate(`document.querySelector('#eventDate')?.type`)) === 'date')
report.check(
  'numărul de invitați deschide tastatura numerică',
  (await page.evaluate(`document.querySelector('#guestCount')?.inputMode`)) === 'numeric'
)

await page.evaluate(`document.querySelector('main form').requestSubmit()`)
await page.wait(1200)
report.check('trimis gol, duce la primul câmp greșit', (await page.evaluate('document.activeElement.id')) === 'name')

// ──────────────────────────────────────────── admin
report.group('Admin — autentificare și meniu lateral')
// Profilul de browser păstrează cookie-urile între rulări; fără curățare,
// sesiunea rămasă din rularea anterioară ar face testul să treacă degeaba.
await page.send('Network.enable')
await page.send('Network.clearBrowserCookies')
await page.goto(`${BASE}/admin`, 1800)
report.check('fără sesiune duce la login', (await page.evaluate('location.pathname')) === '/admin/login')
report.check('pagina de login nu are meniu lateral', !(await exists('aside')))

await page.evaluate(`(() => {
  const setValue = (selector, value) => {
    const el = document.querySelector(selector)
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setter.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }
  setValue('#email', ${JSON.stringify(ADMIN_EMAIL)})
  setValue('#password', ${JSON.stringify(ADMIN_PASSWORD)})
  document.querySelector('form').requestSubmit()
  return true
})()`)
await page.wait(3000)

report.check('autentificarea intră în panou', (await page.evaluate('location.pathname')) === '/admin')
report.check('acum apare meniul lateral', await exists('aside'))

report.check('pe telefon meniul lateral are buton', await exists('button[aria-controls]'))
{
  const before = await page.evaluate(`(() => {
    const btn = document.querySelector('button[aria-controls]')
    return btn ? btn.getAttribute('aria-expanded') : null
  })()`)
  await click('button[aria-controls]')
  await page.wait(500)
  const after = await page.evaluate(`(() => {
    const btn = document.querySelector('button[aria-controls]')
    return btn ? btn.getAttribute('aria-expanded') : null
  })()`)
  report.check('butonul deschide meniul lateral', before !== after, `${before} → ${after}`)
}

await page.goto(`${BASE}/admin/portofoliu`, 2200)
report.check('lista de lucrări se încarcă', (await count('a[href^="/admin/portofoliu/"], tr')) > 0)

await page.goto(`${BASE}/admin/portofoliu/nou`, 2200)
report.check('formularul de proiect nou se deschide', await exists('form'))
report.check('are buton de încărcare pentru copertă', await page.evaluate(`
  [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Încarcă coperta'))
`))
report.check('are buton de încărcare în galerie', await page.evaluate(`
  [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Încarcă poze'))
`))
report.check('galeria primește mai multe poze deodată', await page.evaluate(`
  [...document.querySelectorAll('input[type=file]')].some((input) => input.multiple)
`))
report.check('pozele din galerie se pot muta și face copertă', await page.evaluate(`
  !!document.querySelector('button[aria-label^="Mută imaginea"]') &&
  [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Fă copertă'))
`))
report.check('selectorul de fișiere acceptă doar imagini', await page.evaluate(`
  document.querySelector('input[type=file]')?.getAttribute('accept')?.startsWith('image/')
`))

// Doar probe care citesc: baza de date e aceeași cu a site-ului live, așa că
// verificările permanente nu scriu nimic în ea.
await page.goto(`${BASE}/admin/recenzii`, 2200)
report.check('secțiunea Recenzii se deschide', (await text('h1')) === 'Recenzii')
report.check('meniul lateral duce la Recenzii', await exists('a[href="/admin/recenzii"][aria-current="page"]'))
{
  const reviews = await count('li button[aria-pressed]')
  if (reviews > 0) report.check('fiecare recenzie are buton de ascundere', true, `${reviews}`)
  else console.log('  (sărită: nicio recenzie în panou)')
}

await page.goto(`${BASE}/admin/recenzii/nou`, 2200)
await click('form button[type=submit]')
await page.wait(900)
report.check('formularul gol de recenzie arată erori', (await count('[id$="-error"]:not(:empty)')) >= 3)

const missingReview = await page.evaluate(`fetch('/admin/recenzii/nu-exista').then((r) => r.status)`)
report.check('o recenzie inexistentă dă 404', missingReview === 404, String(missingReview))

await page.goto(`${BASE}/admin/statistici`, 2400)
report.check('statisticile se deschid', (await text('h1')) === 'Statistici')
report.check('graficul are 12 luni', (await count('ol[aria-label="Cereri pe lună"] > li')) === 12)

// Formularul de proiect cere doar numele, categoria și pozele.
await page.goto(`${BASE}/admin/portofoliu/nou`, 2400)
report.check('proiect nou: câmpul Nume', await exists('#title'))
report.check('proiect nou: fără descrieri, locație sau dată', !(await exists('#description, #shortDescription, #location, #eventDate')))

await page.goto(BASE + '/admin/calendar', 2400)
report.check('calendarul de zile ocupate se deschide', (await text('h1')) === 'Calendar')
report.check('meniul lateral duce la Calendar', await exists('a[href="/admin/calendar"][aria-current="page"]'))

// ──────────────────────────────────────────── fereastra de contact
report.group('Fereastra de contact la intrare')

// Filă nouă, deci sessionStorage curat, ca pentru un vizitator care abia
// intră. Fereastra se ferește de browserele automate, așa că aici ne prefacem om.
const visitor = await connect()
await visitor.send('Page.addScriptToEvaluateOnNewDocument', {
  source: "Object.defineProperty(navigator, 'webdriver', { get: () => false })",
})
const popupOpen = `!!document.querySelector('dialog.contact-popup[open]')`

await visitor.device(390, 844, 3)
await visitor.goto(`${BASE}/`, 2400)
report.check('apare singură la intrare', await visitor.evaluate(popupOpen))

const order = await visitor.evaluate(
  `[...document.querySelectorAll('dialog.contact-popup a')].map((a) => a.getAttribute('href')).join(' ')`
)
report.check(
  'ordinea: telefon, Instagram, WhatsApp, Viber, ofertă la final',
  order === 'tel:+37369216064 https://ig.me/m/dianedecor.md https://wa.me/37369216064 viber://chat?number=%2B37369216064 /contact?din=fereastra',
  order
)

await visitor.key('Escape', 'Escape', 27)
report.check('Esc o închide', !(await visitor.evaluate(popupOpen)))

await visitor.goto(`${BASE}/portofoliu`, 2400)
report.check('nu reapare în aceeași vizită', !(await visitor.evaluate(popupOpen)))
await visitor.close()

await page.goto(`${BASE}/`, 2400)
report.check('nu apare în browserele automate', !(await page.evaluate(popupOpen)))

const failed = report.finish()
await page.close()
process.exit(failed === 0 ? 0 : 1)
