import type { Patch } from "@/content/types";

/** Apply one more change on top of what already changed in the scene. */
export function mergePatch(base: Patch, next: Patch | undefined): Patch {
  if (!next) return base;
  const out: Patch = { ...base };
  for (const [id, change] of Object.entries(next)) out[id] = { ...out[id], ...change };
  return out;
}
