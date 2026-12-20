/** Cerințele studioului, verificate în pagina randată pe site-ul live (doar citire). */
import { connect, firstProjectPath } from './cdp.mjs'

const BASE = process.env.BASE ?? 'https://dianedecor.vercel.app'
let pass = 0
let fail = 0
const check = (ok, name, detail = '') => {
  ok ? pass++ : fail++
  console.log(ok ? ' PASS ' : ' FAIL ', name, detail ? `— ${detail}` : '')
}

const page = await connect()
const ev = page.evaluate
await page.device(390, 844, 2)

// ── cerințele clientei, în pagina randată ──
console.log('\n== Cerințele clientei (live, telefon)')
await page.goto(`${BASE}/`, 3000)
const nav = await ev(`[...document.querySelectorAll('header nav a, header a')].map(a => a.textContent.trim()).filter(Boolean)`)
const body = await ev(`document.body.innerText`)
check(!/despre noi/i.test(body), 'acasă: fără „Despre noi"')
check(!/\bde la\s*\d|lei|€|\bMDL\b/i.test(body), 'acasă: fără prețuri')

await page.send('Emulation.setAutomationOverride', { enabled: false }).catch(() => {})
await page.goto(`${BASE}/portofoliu`, 3000)
await ev(`document.querySelector('button[aria-label="Deschide meniul"]')?.click()`)
await page.wait(500)
const menu = await ev(`[...document.querySelectorAll('[role="dialog"][aria-label="Meniu"] nav a')].map(a => a.textContent.trim())`)
check(JSON.stringify(menu) === JSON.stringify(['Acasă', 'Portofoliu', 'Recenzii', 'Contacte']), 'meniu: doar Acasă, Portofoliu, Recenzii, Contacte', menu.join(', '))
await page.key('Escape', 'Escape', 27)

const pBody = await ev(`document.querySelector('main').innerText`)
const captions = await ev(`[...document.querySelectorAll('main h3')].map(h => h.textContent.trim())`)
check(captions.length > 0 && captions.every(c => c.split(/\s+/).length <= 4), 'portofoliu: sub poze doar numele', captions.slice(0, 6).join(' | '))
check(!/\b20\d\d\b/.test(pBody) && !/ianuarie|februarie|martie|aprilie|mai |iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie/i.test(pBody), 'portofoliu: fără date de eveniment')
check(!/\bde la\s*\d|lei|€/i.test(pBody), 'portofoliu: fără prețuri')
const hasWeddings = /Nunți/i.test(pBody) && /Cumetrii/i.test(pBody)
check(hasWeddings, 'portofoliu: grupat pe categorii (Nunți, Cumetrii...)')

// Primul proiect publicat, oricare ar fi: cele demo au fost șterse.
const projectPath = await firstProjectPath(BASE)
if (!projectPath) {
  console.log('  (sărite: niciun proiect publicat în portofoliu)')
} else {
  await page.goto(`${BASE}${projectPath}`, 3000)
  const prj = await ev(`({ h1: document.querySelector('h1')?.textContent.trim(), paras: [...document.querySelectorAll('main p')].map(p => p.textContent.trim()).filter(t => t.length > 60), imgs: document.querySelectorAll('main img').length })`)
  check(!!prj.h1 && prj.h1.split(/\s+/).length <= 4, 'proiect: titlul e doar numele', prj.h1)
  check(prj.paras.length === 0, 'proiect: fără texte descriptive', prj.paras[0] ?? '')
  check(prj.imgs > 0, 'proiect: galeria are poze', `${prj.imgs}`)
}

await page.goto(`${BASE}/contact`, 3000)
const c = await ev(`document.querySelector('main').innerText`)
check(/Munce[sș]ti 137/i.test(c) && /et\. ?4/i.test(c), 'contacte: adresa șos. Muncești 137, et. 4')
check(/Luni\s*[–-]\s*Vineri/i.test(c) && /09:00\s*[–-]\s*18:00/.test(c), 'contacte: program Luni – Vineri 09:00 – 18:00')
check(/069\s?216\s?064|\+373\s?69\s?216\s?064/.test(c), 'contacte: telefon')
const links = await ev(`[...document.querySelectorAll('main a')].map(a => a.href)`)
check(links.some(h => h.startsWith('tel:')), 'contacte: buton Sună')
check(links.some(h => h.includes('wa.me')), 'contacte: buton WhatsApp')
check(links.some(h => h.startsWith('viber:')), 'contacte: buton Viber')
check(links.some(h => h.includes('ig.me') || h.includes('instagram')), 'contacte: buton Instagram')
check(links.some(h => h.includes('google.com/maps')), 'contacte: link spre hartă')

// fereastra de la intrare, ca un vizitator real (nu automatizat)
await page.goto(`${BASE}/`, 1000)
await ev(`sessionStorage.clear()`)
await page.goto(`${BASE}/`, 6000)
const popup = await ev(`(() => { const d = document.querySelector('[aria-labelledby="contact-popup-title"]'); return d ? [...d.querySelectorAll('a')].map(a => a.href) : null })()`)
check(Array.isArray(popup), 'fereastra de la intrare apare', popup ? `${popup.length} butoane` : 'nu a apărut')
if (popup) {
  check(popup.some(h => h.includes('wa.me')) && popup.some(h => h.startsWith('viber:')) && popup.some(h => h.includes('ig.me') || h.includes('instagram')), 'fereastra: Instagram, WhatsApp, Viber')
  check(popup.at(-1)?.includes('/contact'), 'fereastra: „Cere o ofertă" la final', popup.at(-1))
}

await page.goto(`${BASE}/recenzii`, 3000)
const info = await ev(`({ h1: document.querySelector('h1')?.textContent.trim(), txt: document.querySelector('main').innerText.length })`)
check(/^Recenzii$/i.test(info.h1 ?? ''), 'recenzii: titlul „Recenzii"', info.h1)

for (const [from, to] of [['/despre', '/recenzii'], ['/info', '/recenzii'], ['/servicii', '/portofoliu'], ['/chirie-decor', '/contact'], ['/ru/despre', '/ru/recenzii']]) {
  const r = await fetch(BASE + from, { redirect: 'manual' })
  check([307, 308].includes(r.status) && (r.headers.get('location') ?? '').endsWith(to), `${from} → ${to}`, `${r.status}`)
}

await page.goto(`${BASE}/ru`, 3000)
const ru = await ev(`document.body.innerText`)
check(/Главная/.test(ru) && /Портфолио/.test(ru) && /Контакты/.test(ru), 'rusă: meniul tradus')
await page.goto(`${BASE}/ru/contact`, 3000)
check(/Мунчешть 137/.test(await ev(`document.body.innerText`)), 'rusă: adresa pe contacte')


console.log(`\n${pass}/${pass + fail} verificări trecute`)
await page.close()
process.exit(fail ? 1 : 0)
