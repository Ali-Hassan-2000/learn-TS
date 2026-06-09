# Lesson 2 — Annotations & basic types

> Code: `src/02-types.ts` · run `npm run l2`

## The syntax: `name: type`
```ts
let count: number = 0
let label: string = 'box'
let ready: boolean = true
let ids: string[] = ['a', 'b']        // array of string
let pair: [string, number] = ['age', 30]  // tuple = fixed length + types
```
JS has the same values — TS just adds the `: type` part, which is erased at runtime.

## Annotate boundaries, let inference do the rest
You rarely annotate locals — TS already knows:
```ts
const inferred = ['x', 'y']   // TS: string[]
const total = 1 + 2           // TS: number
```
Rule: annotate **function params / returns / exported things**; let inference handle the inside.

## `any` vs `unknown` (important)
| | meaning |
|---|---|
| `any` | opt **out** of all checking — "JS mode". Avoid it. |
| `unknown` | the **safe** any — you must **narrow** before using it |

```ts
let loose: any = 5
loose.foo.bar    // TS allows it → CRASHES at runtime. The trap of `any`.

let safe: unknown = 5
safe + 1                                   // ⛔ must narrow first
if (typeof safe === 'number') safe + 1     // ok after the check
```

## JS vs TS here
```js
// JS: nothing stops this — it runs and corrupts data
let count = 0
count = 'three'
```
```ts
// TS: caught before running
let count: number = 0
count = 'three'   // ⛔ Type 'string' is not assignable to type 'number'
```

## Try it
Uncomment in `src/02-types.ts` + `npm run check`:
```ts
count = 'three'   // string → number
ids.push(99)      // number → string[]
```

## Next → **Lesson 3**: object shapes (`type` & `interface`).
