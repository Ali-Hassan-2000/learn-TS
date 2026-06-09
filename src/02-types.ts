// ── LESSON 2 — Annotations & basic types ─────────────────────────────────────
// Annotate with `: type`. But TS INFERS most of the time — annotate at the
// boundaries (function params, public APIs), let inference do the rest.

let count: number = 0
let label: string = 'box'
let ready: boolean = true
let ids: string[] = ['a', 'b'] // array of string
let pair: [string, number] = ['age', 30] // tuple = fixed-length, fixed-types

// Inference — no annotation needed, TS already knows:
const inferred = ['x', 'y'] // string[]
const total = 1 + 2 // number

// `any`  = opt OUT of all checking (avoid it — it's "JS mode").
// `unknown` = the safe `any`: you must NARROW before using it.
let loose: any = 5
// loose.foo.bar  // TS ALLOWS this (any disables checks) — but it CRASHES at runtime. That's the trap.
let safe: unknown = 5
// safe + 1       // ⛔ 'safe' is of type 'unknown' — must narrow first
if (typeof safe === 'number') console.log('narrowed:', safe + 1) // ok now

console.log({ count, label, ready, ids, pair, inferred, total, loose })

// ⛔ uncomment to see TS catch type mistakes (npm run check):
// count = 'three'         // Type 'string' is not assignable to type 'number'
// ids.push(99)            // Argument of type 'number' is not assignable to 'string'
// const x: number = 'no'  // Type 'string' is not assignable to type 'number'
