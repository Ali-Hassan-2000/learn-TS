// ── LESSON 5 — Functions & generics ──────────────────────────────────────────

// Typed params + return. `?` = optional, `=` = default value.
function add(a: number, b: number): number {
  return a + b
}
function greet(name: string, loud: boolean = false) {
  return loud ? `HI ${name}!` : `hi ${name}`
}

// GENERICS = a TYPE parameter. `<T>` lets one function work for ANY type, safely —
// the return type tracks whatever you passed in.
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}
const a = first([1, 2, 3]) // a: number | undefined
const b = first(['x', 'y']) // b: string | undefined
console.log(add(2, 3), greet('Ali', true), a, b)

// You ALREADY met generics in learn-hono — same idea, "specialized to this type":
//   hc<Lesson05Type>(url)            ← client typed to your server
//   new Hono<{ Variables: {...} }>() ← app typed with its context vars
//   Map<string, Driver>              ← a map from string keys to Driver values
const box = new Map<string, number>()
box.set('a', 1)
console.log('map a =', box.get('a'))

// ⛔ uncomment to see TS catch it (npm run check):
// add('2', 3)        // Argument of type 'string' is not assignable to 'number'
// box.set('b', 'two') // value must be number, not string
