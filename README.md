# learn-ts

A hands-on **TypeScript** course for a JavaScript developer — the bridge to `learn-hono`.
Each lesson contrasts the **JS way vs the TS way** and ships a runnable demo where you
*watch* `tsc` catch errors plain JS would let through.

**Stack:** TypeScript (strict) + `tsx`. No framework — just the language.

## Run vs Check (the two verbs)
```bash
npm install          # already done
npm run check        # tsc --noEmit — type-check everything (the real safety net)
npm run l1           # run lesson 1 with tsx  (l1..l6)
```
`tsx` **runs** TS (strips types, no checking); `tsc` **checks** it. They're separate.

## The course
| # | Lesson | Code |
|---|---|---|
| 1 | [Why TypeScript?](lessons/01-why-typescript.md) | `src/01-foundations.ts` |
| 2 | [Annotations & basic types](lessons/02-types-annotations.md) | `src/02-types.ts` |
| 3 | [Object shapes (`type` & `interface`)](lessons/03-types-interfaces.md) | `src/03-shapes.ts` |
| 4 | [Unions, literals & narrowing](lessons/04-unions-narrowing.md) | `src/04-unions.ts` |
| 5 | [Functions & generics](lessons/05-functions-generics.md) | `src/05-generics.ts` |
| 6 | [Practical TS (utility types, `typeof`, `as const`)](lessons/06-practical-ts.md) | `src/06-practical.ts` |

## How to study each lesson
1. Read the lesson `.md`.
2. Run it: `npm run lN` — see the output.
3. Open the `.ts` file and **uncomment a `⛔` line**, then `npm run check` — watch TS catch it.

## JS vs TS in one table
| | JavaScript | TypeScript |
|---|---|---|
| Errors caught | at runtime (crash) | before running (editor + `tsc`) |
| Autocomplete | weak/guessed | exact, from types |
| Refactors | risky | safe (rename flags every use) |
| Object shapes | unchecked | enforced (`type`/`interface`) |
| Runtime cost | — | none (types erased) |
| Best for | scripts, small apps | typed APIs/RPC, big codebases, refactors |

Then graduate to `learn-hono` — every TS feature here shows up there.
