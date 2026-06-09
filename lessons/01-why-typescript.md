# Lesson 1 — Why TypeScript?

> Code: `src/01-foundations.ts` · run `npm run l1` · check `npm run check`

## The one-sentence model
**TypeScript = JavaScript + a type layer that's checked before you run, then erased.**
The JS that actually executes is identical — types are a *compile-time* tool only.

## JS vs TS — the core difference
| | JavaScript | TypeScript |
|---|---|---|
| When errors show up | at **runtime** (when it crashes) | **before** running (editor + `tsc`) |
| A typo like `gret('Ali')` | runs, breaks later | red squiggle instantly |
| Wrong argument type | silently wrong (`"Hello, undefined"`) | compile error |
| Autocomplete | guessed, weak | exact, from the types |
| Runtime speed | — | identical (types erased) |

## You already write "TypeScript"
TS **infers** types, so lots of TS has zero annotations:
```ts
const appName = 'learn-ts'   // TS infers: string  (you wrote no type)
```
You add annotations at the **boundaries** — function params, return types, public APIs:
```ts
function greet(name: string) { return `Hello, ${name}` }
```

## Run vs Check (the two verbs)
- `npm run l1` → **tsx** runs the file (strips types, **no** type-check)
- `npm run check` → **tsc** type-checks the whole project (the real safety net)

`tsx` will happily run code that has type errors — so checking is a *separate* step.

## A gotcha you'll hit: every file is a module
A `.ts` file with **no import/export** is treated as a **global script** — declare `greet` in two files and they collide ("Duplicate function implementation"). Fix: give each file an `export`, or set `"moduleDetection": "force"` in `tsconfig.json` (what this repo does).

## Try it
Uncomment any `⛔` line in `src/01-foundations.ts`, then `npm run check`:
```ts
greet(42)    // Argument of type 'number' is not assignable to 'string'
greet()      // Expected 1 argument, but got 0
gret('Ali')  // Cannot find name 'gret'
```
That red output is the whole pitch.

## Next → **Lesson 2**: annotations & basic types.
