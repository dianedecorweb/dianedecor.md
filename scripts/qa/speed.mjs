/** Viteza pe live: internet real și 4G lent + CPU x4 (FCP, LCP pe telefon). */
import { connect, firstProjectPath } from './cdp.mjs'
const BASE = process.env.BASE ?? 'https://dianedecor.vercel.app'
const page = await connect()
await page.device(390, 844, 2)
await page.send('Network.enable')
await page.send('Network.setCacheDisabled', { cacheDisabled: true })
const measure = () => page.evaluate(`new Promise(res => { let lcp = 0, el = ''
  new PerformanceObserver(l => { for (const e of l.getEntries()) { lcp = e.startTime; el = (e.element?.tagName || '') + ' ' + (e.url || '').slice(-50) } }).observe({ type: 'largest-contentful-paint', buffered: true })
  setTimeout(() => { const n = performance.getEntriesByType('navigation')[0]
    res({ conn: Math.round(n.requestStart), ttfb: Math.round(n.responseStart), fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0), lcp: Math.round(lcp), el }) }, 300) })`)
const projectPath = await firstProjectPath(BASE)
const pages = ['/', '/portofoliu', ...(projectPath ? [projectPath] : []), '/portofoliu/categorie/nunti', '/recenzii', '/contact', '/ru', '/ru/portofoliu']
for (const [label, throttle] of [['Internet real (fără limitare)', false], ['4G lent + CPU x4, conexiune deja deschisă', true]]) {
  console.log('\n==', label)
  if (throttle) {
    await page.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 })
    await page.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  }
  for (const p of pages) {
    await page.goto(BASE + '/robots.txt', throttle ? 1500 : 600)
    await page.goto(BASE + p, throttle ? 9000 : 4000)
    const m = await measure()
    console.log(`${p.padEnd(40)} conectare ${m.conn}ms · TTFB ${m.ttfb}ms · FCP ${m.fcp}ms · LCP ${m.lcp}ms  [${m.el}]`)
  }
}
await page.send('Emulation.setCPUThrottlingRate', { rate: 1 })
await page.close()
