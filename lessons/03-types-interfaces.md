# Lesson 3 — Object shapes: `type` & `interface`

> Code: `src/03-shapes.ts` · run `npm run l3`

## The problem with JS objects
In JS an object can be any shape and **nobody checks it**:
```js
const driver = { id: '1' }       // forgot name? JS doesn't care
console.log(driver.name.toUpperCase())  // 💥 crash at runtime
```
In TS you declare the shape **once** and every use is verified:
```ts
type Driver = { id: string; name: string; phone?: string }  // phone OPTIONAL (?)
const driver: Driver = { id: '1' }   // ⛔ Property 'name' is missing
```

## `type` vs `interface`
```ts
type Driver = { id: string; name: string; phone?: string }

interface Pickup {
  id: string
  driver: Driver
  readonly createdAt: string   // readonly = can't reassign later
}
```
- Both describe object shapes; **mostly interchangeable**.
- `interface` can be re-opened/extended (`extends`); `type` can **also** do unions & primitives (Lesson 4).
- Rule of thumb: `interface` for objects you'll extend, `type` for everything else. Pick one, be consistent.

## Modifiers
- `phone?:` — **optional** (may be missing)
- `readonly createdAt` — can't be reassigned after creation
- excess keys are rejected: `{ id, name, vip: true }` → ⛔ `'vip' does not exist in type 'Driver'`

## Try it
Uncomment in `src/03-shapes.ts` + `npm run check`:
```ts
const bad: Driver = { id: '2' }            // missing 'name'
job.createdAt = 'tomorrow'                 // readonly
```

## Next → **Lesson 4**: unions, literals & narrowing (incl. null safety).
