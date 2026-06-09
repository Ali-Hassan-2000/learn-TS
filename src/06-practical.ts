// ── LESSON 6 — Practical TS: the tools you'll actually reach for ──────────────

type Driver = { id: string; name: string; phone: string }

// UTILITY TYPES — derive new types from existing ones (don't hand-rewrite them):
type DriverDraft = Partial<Driver> // every field optional
type DriverPreview = Pick<Driver, 'id' | 'name'> // keep a subset
type DriverNoPhone = Omit<Driver, 'phone'> // drop a key
type DriversById = Record<string, Driver> // { [id: string]: Driver }

const draft: DriverDraft = { name: 'Layla' } // ok — rest optional
const preview: DriverPreview = { id: '1', name: 'L' }
const noPhone: DriverNoPhone = { id: '2', name: 'Omar' }
const table: DriversById = { '1': { id: '1', name: 'Layla', phone: '100' } }

// `typeof` (value → its type) and `keyof` (type → union of its keys):
const config = { port: 3000, host: 'localhost' }
type Config = typeof config // { port: number; host: string }
type ConfigKey = keyof Config // 'port' | 'host'
const k: ConfigKey = 'port'
// ↑ THIS is exactly how Hono RPC works: `export type AppType = typeof app`.

// `as const` — freeze values into literal types (great for enums-without-enums):
const roles = ['admin', 'driver', 'client'] as const
type Role = (typeof roles)[number] // 'admin' | 'driver' | 'client'
const role: Role = 'driver'

// TYPE-ONLY import (erased at build) — you saw it in learn-hono's rpc-client.ts:
//   import type { Lesson05Type } from './lessons/lesson05-rpc'

console.log({ draft, preview, noPhone, table, port: config.port, k, role })

// ⛔ uncomment to see TS catch it (npm run check):
// const r: Role = 'manager'                      // not one of the 3 roles
// const c2: Config = { port: 'x', host: 'y' }    // port must be a number
// const p: DriverPreview = { id: '1' }           // 'name' is missing
