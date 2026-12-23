/**
 * Generează toate iconițele site-ului din floarea logo-ului (public/logo.svg).
 *
 *     node scripts/generate-icons.mjs
 *
 * Linia florii are o jumătate de unitate; la 16px ar dispărea. De aceea fiecare
 * mărime primește propria îngroșare, iar cele mici se decupează mai strâns.
 */
import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const IVORY = '#faf7f2'
const logo = await readFile('public/logo.svg', 'utf8')
const paths = [...logo.matchAll(/<path transform[\s\S]*?\/>/g)].map((m) => m[0])
const petals = paths.findIndex((p) => p.includes('#f5abab'))
if (petals < 0) throw new Error('Nu găsesc petalele în public/logo.svg')
const [fill, line] = paths.slice(petals, petals + 2)

// Floarea în coordonatele logo-ului: [x, y, lățime, înălțime].
const WITH_STEM = [316, 99, 96, 84.5]
const BLOOM = [331.5, 99, 80.5, 77.5]

/** `scale`: cât din latură ocupă floarea; `radius`: colțurile plăcii, din latură. */
function svg({ size, box, scale, stroke, radius = 0 }) {
  const [x, y, w, h] = box
  const side = Math.max(w, h) / scale
  const vx = x + w / 2 - side / 2
  const vy = y + h / 2 - side / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${vx} ${vy} ${side} ${side}">
<rect x="${vx}" y="${vy}" width="${side}" height="${side}" rx="${side * radius}" fill="${IVORY}"/>
<clipPath id="c"><rect x="${vx}" y="${vy}" width="${side}" height="${y + h - vy}"/></clipPath>
<g clip-path="url(#c)">${fill}<g stroke="#000" stroke-width="${stroke}" stroke-linejoin="round">${line}</g></g>
</svg>`
}

const png = (options) => sharp(Buffer.from(svg(options)), { density: 72 }).png({ compressionLevel: 9 }).toBuffer()

/** Fișier .ico cu PNG-uri în el; toate browserele de azi îl citesc. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16
    header.writeUInt8(size, at)
    header.writeUInt8(size, at + 1)
    header.writeUInt16LE(1, at + 4)
    header.writeUInt16LE(32, at + 6)
    header.writeUInt32LE(data.length, at + 8)
    header.writeUInt32LE(offset, at + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((image) => image.data)])
}

const small = [
  { size: 16, stroke: 0.7 },
  { size: 32, stroke: 1 },
  { size: 48, stroke: 0.9 },
]
const icons = await Promise.all(
  small.map(async ({ size, stroke }) => ({
    size,
    data: await png({ size, stroke, box: BLOOM, scale: 0.92, radius: 0.18 }),
  }))
)

await Promise.all([
  writeFile('src/app/favicon.ico', ico(icons)),
  // Browserele care aleg PNG-ul îl micșorează singure, deci linia rămâne groasă.
  png({ size: 192, stroke: 1, box: BLOOM, scale: 0.88, radius: 0.18 }).then((b) => writeFile('src/app/icon.png', b)),
  // iOS rotunjește singur colțurile și pune negru sub transparență: placă plină.
  png({ size: 180, stroke: 0.5, box: WITH_STEM, scale: 0.76 }).then((b) => writeFile('src/app/apple-icon.png', b)),
  png({ size: 192, stroke: 0.6, box: WITH_STEM, scale: 0.84, radius: 0.18 }).then((b) => writeFile('public/icon-192.png', b)),
  png({ size: 512, stroke: 0.3, box: WITH_STEM, scale: 0.84, radius: 0.18 }).then((b) => writeFile('public/icon-512.png', b)),
  // Android decupează până la un cerc de 80% din latură; floarea stă toată în el.
  png({ size: 512, stroke: 0.3, box: WITH_STEM, scale: 0.6 }).then((b) => writeFile('public/icon-maskable-512.png', b)),
])
console.log('Iconițe generate.')
