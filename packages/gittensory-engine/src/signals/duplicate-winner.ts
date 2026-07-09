// Thin re-export shim (#4251). The implementation lives at ../duplicate-winner.ts. This file used to hold a
// byte-identical second copy of the same module inside this package — an accidental fork the engine-parity
// audit flags as a real risk pattern. Consolidated to a single source of truth so the two copies can no longer
// drift: the index barrel exports the top-level copy while advisory/gate-advisory.ts imports this signals/ path,
// and both now resolve to one implementation.
export * from "../duplicate-winner.js";
