/**
 * Generează valoarea pentru ADMIN_PASSWORD_HASH.
 *
 *   node scripts/hash-password.js 'parola-ta'
 *
 * Rezultatul se pune în `.env.local` și în variabilele de mediu de pe Vercel.
 * Parola în clar nu se salvează nicăieri — nici în repo, nici în env.
 *
 * Nu importă src/lib/auth.js: acela cere `next/headers`, care nu se încarcă
 * în afara lui Next, și scriptul pica. Parametrii trebuie să rămână identici
 * cu SCRYPT din auth.js; verificarea de la final o confirmă.
 */

import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const SCRYPT = { N: 16384, r: 8, p: 1, keyLength: 64 }
const options = { N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p, maxmem: 256 * 1024 * 1024 }

const password = process.argv[2]

if (!password) {
  console.error("Folosire: node scripts/hash-password.js 'parola-ta'")
  process.exit(1)
}

if (password.length < 8) {
  console.error('Parola trebuie să aibă cel puțin 8 caractere.')
  process.exit(1)
}

const salt = randomBytes(16)
const key = scryptSync(password, salt, SCRYPT.keyLength, options)
const hash = ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString('hex'), key.toString('hex')].join(':')

// Aceeași verificare ca la login, ca un hash stricat să nu ajungă în Vercel.
const check = scryptSync(password, salt, SCRYPT.keyLength, options)
if (!timingSafeEqual(check, key)) {
  console.error('Hash-ul nu se verifică. Nu-l folosi.')
  process.exit(1)
}

console.log(hash)
