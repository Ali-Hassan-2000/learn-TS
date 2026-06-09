// ── LESSON 1 — Why TypeScript? ───────────────────────────────────────────────
// TS = JavaScript + a TYPE layer that's checked before you run, then ERASED.
// The JS that actually executes is identical. Types are a compile-time tool only.

// This is valid TS *and* valid JS — you wrote no types; TS INFERRED them:
const appName = 'learn-ts' // TS infers: string
const version = 1 // TS infers: number
console.log(`${appName} v${version}`)

// The difference from JS: TS knows the types and stops mistakes BEFORE runtime.
function greet(name: string) {
  return `Hello, ${name}`
}
console.log(greet('Ali'))

// ⛔ In plain JS each line below RUNS (and misbehaves: "Hello, undefined", crash…).
//    In TS they're compile errors. Uncomment one + run `npm run check`:
// console.log(greet(42))     // Argument of type 'number' is not assignable to 'string'
// console.log(greet())       // Expected 1 argument, but got 0
// console.log(gret('Ali'))   // Cannot find name 'gret'. Did you mean 'greet'?

// RUN vs CHECK — the two things you do with TS:
//   npm run l1     → tsx RUNS this file (strips types, does NOT type-check)
//   npm run check  → tsc type-CHECKS the whole project (the real safety net)
