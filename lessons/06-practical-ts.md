# Lesson 6 — Practical TS

> Code: `src/06-practical.ts` · run `npm run l6`

The everyday tools that make TS pay off — and the bridge back to learn-hono.

## Utility types — derive types, don't rewrite them
Given `type Driver = { id: string; name: string; phone: string }`:
```ts
type DriverDraft   = Partial<Driver>            // every field optional
type DriverPreview = Pick<Driver, 'id' | 'name'> // keep a subset
type DriverNoPhone = Omit<Driver, 'phone'>       // drop a key
type DriversById   = Record<string, Driver>      // { [id: string]: Driver }
```
Change `Driver` once and all four update. (No JS equivalent — JS has no types to derive.)

## `typeof` and `keyof`
```ts
const config = { port: 3000, host: 'localhost' }
type Config    = typeof config   // { port: number; host: string }  (value → type)
type ConfigKey = keyof Config    // 'port' | 'host'                  (type → its keys)
```
**`typeof` is exactly how Hono RPC works:** `export type AppType = typeof app` turns your *server value* into a *type* the client imports.

## `as const` — freeze to literal types
```ts
const roles = ['admin', 'driver', 'client'] as const
type Role = (typeof roles)[number]   // 'admin' | 'driver' | 'client'
```
The go-to "enum without enum". Without `as const`, `roles` is just `string[]`.

## Type-only imports
```ts
import type { Lesson05Type } from './lessons/lesson05-rpc'
```
`import type` is erased at build (no runtime import) — you saw it in learn-hono's `rpc-client.ts`.

## 🎓 Course complete — and now learn-hono makes sense
Re-open `learn-hono`: you'll now recognize every TS feature in it —
`new Hono<{ Variables }>()` (generics), `c.req.valid('json')` (inferred types),
`export type Lesson05Type = typeof app` (typeof), `import type` (type-only import),
`zValidator(..., z.object({...}))` (schema → type).

**When to use TS vs JS (your rule):** TS earns its keep for typed APIs / **RPC**, big codebases, and refactor safety. Small scripts and your existing JS apps (Pick-up) are fine as JS. Use the right tool per project.
