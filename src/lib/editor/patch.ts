import { applyPatch } from "diff";
import type { FileMap } from "@/types/editor";

export function applyPatches(
  base: FileMap,
  patches: Record<string, string>
): FileMap {
  const result = { ...base };
  for (const [path, patch] of Object.entries(patches)) {
    const applied = applyPatch(base[path] ?? "", patch);
    if (applied !== false) {
      result[path] = applied;
    }
  }
  return result;
}
