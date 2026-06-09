// ── LESSON 4 — Unions, literals & narrowing (incl. null safety) ──────────────

// A UNION = "one of these types". LITERAL types = exact allowed values.
type Status = 'active' | 'pending' | 'banned' // only these 3 strings
type Id = string | number

const s: Status = 'active'
// const bad: Status = 'deleted'  // ⛔ not assignable — only the 3 literals allowed

// NARROWING — TS makes you prove which type you have before using it:
function format(id: Id): string {
  if (typeof id === 'number') return `#${id.toFixed(0)}` // here TS knows id is number
  return id.toUpperCase() // here TS knows id is string
}
console.log(format(42), format('abc'), s)

// NULL SAFETY (strict mode) — `T | null` MUST be checked before use.
// This is the bug class TS kills that JS silently lets through.
function findName(name: string | null) {
  // return name.toUpperCase()             // ⛔ 'name' is possibly 'null'
  return name ? name.toUpperCase() : 'anon' // ok — checked first
}
console.log(findName(null), findName('ali'))

// DISCRIMINATED UNION — the pro pattern for API results / state:
type Result = { ok: true; data: string } | { ok: false; error: string }
function handle(r: Result): string {
  if (r.ok) return r.data // TS knows .data exists on this branch
  return r.error // and .error on this one
}
console.log(handle({ ok: true, data: 'yes' }), handle({ ok: false, error: 'nope' }))
