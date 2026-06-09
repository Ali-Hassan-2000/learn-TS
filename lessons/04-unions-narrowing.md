# Lesson 4 — Unions, literals & narrowing

> Code: `src/04-unions.ts` · run `npm run l4`

## Union = "one of these". Literal = "exactly this value."
```ts
type Status = 'active' | 'pending' | 'banned'   // only these 3 strings
type Id = string | number
const bad: Status = 'deleted'   // ⛔ not one of the 3
```
This is huge vs JS: in JS a "status" is just a `string` and `'deleted'` slips through. In TS the set of valid values is enforced.

## Narrowing — TS makes you prove the type
A union must be **narrowed** before you use type-specific methods:
```ts
function format(id: string | number): string {
  if (typeof id === 'number') return `#${id.toFixed(0)}`  // here id is number
  return id.toUpperCase()                                  // here id is string
}
```
Narrowing tools: `typeof`, `in`, `instanceof`, truthiness, `===` against a literal.

## Null safety — the bug class TS kills
With strict mode, `T | null` **must be checked**:
```js
// JS — the billion-dollar mistake, silently:
function findName(name) { return name.toUpperCase() }  // 💥 if name is null
```
```ts
// TS — caught at compile time:
function findName(name: string | null) {
  // return name.toUpperCase()             // ⛔ 'name' is possibly 'null'
  return name ? name.toUpperCase() : 'anon' // ok — checked
}
```

## Discriminated unions — the pro pattern
Perfect for API results / state machines. The shared `ok` field tells TS which branch you're in:
```ts
type Result = { ok: true; data: string } | { ok: false; error: string }
function handle(r: Result) {
  if (r.ok) return r.data    // TS knows .data exists here
  return r.error             // and .error here
}
```
(You'll see this exact shape come back in Hono RPC's status-discriminated responses.)

## Try it → uncomment the `⛔` lines in `src/04-unions.ts`, `npm run check`.

## Next → **Lesson 5**: functions & generics.
