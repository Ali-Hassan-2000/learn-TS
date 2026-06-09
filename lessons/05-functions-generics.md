# Lesson 5 — Functions & generics

> Code: `src/05-generics.ts` · run `npm run l5`

## Typed functions
```ts
function add(a: number, b: number): number { return a + b }
function greet(name: string, loud: boolean = false) {  // = default, ? = optional
  return loud ? `HI ${name}!` : `hi ${name}`
}
add('2', 3)   // ⛔ string not assignable to number
```
The return type (`: number`) is usually inferred — annotate it when you want TS to *enforce* what a function returns.

## Generics — the part that looks scary but isn't
A generic is a **type parameter** — a placeholder type filled in per call. It lets one function stay type-safe for *any* type:
```ts
function first<T>(arr: T[]): T | undefined { return arr[0] }

const a = first([1, 2, 3])   // T = number → a: number | undefined
const b = first(['x', 'y'])  // T = string → b: string | undefined
```
Without generics you'd either write `first` per type, or use `any` and lose safety. `<T>` keeps the link between input and output.

## You've already used generics (in learn-hono)
Same idea — "this thing, specialized to that type":
```ts
hc<Lesson05Type>(url)             // client typed to your server
new Hono<{ Variables: {...} }>()  // app typed with its context vars
new Map<string, Driver>()         // map: string keys → Driver values
```

## JS vs TS
```js
// JS: works, but `first` returns `any` — no help, no safety
function first(arr) { return arr[0] }
```
```ts
// TS: returns the element type, tracked automatically
function first<T>(arr: T[]): T | undefined { return arr[0] }
```

## Try it → uncomment the `⛔` lines in `src/05-generics.ts`, `npm run check`.

## Next → **Lesson 6**: practical TS (utility types, `typeof`/`keyof`, `as const`).
