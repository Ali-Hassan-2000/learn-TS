// ── LESSON 3 — Object shapes: `type` and `interface` ─────────────────────────
// In JS an object can be any shape and nobody checks it. In TS you declare the
// shape once and every use is verified against it.

type Driver = { id: string; name: string; phone?: string } // phone is OPTIONAL (?)

interface Pickup {
  id: string
  driver: Driver
  readonly createdAt: string // readonly = can't reassign after creation
}

const layla: Driver = { id: '1', name: 'Layla' } // phone omitted — fine, it's optional
const job: Pickup = { id: 'pk1', driver: layla, createdAt: '2026-06-05' }
console.log(job.driver.name, 'on', job.createdAt)

// `type` vs `interface`:
//  - Both describe object shapes and are ~interchangeable here.
//  - `interface` can be re-opened/extended; `type` can ALSO do unions & primitives (Lesson 4).
//  - Rule of thumb: `interface` for objects you might extend, `type` for everything else.

// ⛔ uncomment to see TS catch shape mistakes (npm run check):
// const bad: Driver = { id: '2' }                      // Property 'name' is missing
// const bad2: Driver = { id: '2', name: 'X', vip: true } // 'vip' does not exist in type 'Driver'
// job.createdAt = 'tomorrow'                            // Cannot assign to 'createdAt' (read-only)
