import { createPatch } from "diff";
import type { FileMap } from "@/types/editor";

export function computeUnifiedDiff(base: FileMap, current: FileMap): string {
  const changed = Object.keys(current).filter((p) => current[p] !== base[p]);
  return changed
    .map((path) => createPatch(path, base[path] ?? "", current[path] ?? ""))
    .join("\n");
}

export function computePatches(
  base: FileMap,
  current: FileMap
): Record<string, string> {
  const patches: Record<string, string> = {};
  for (const path of Object.keys(current)) {
    if (current[path] !== base[path]) {
      patches[path] = createPatch(path, base[path] ?? "", current[path] ?? "");
    }
  }
  return patches;
}

export function countDiffLines(diff: string): { added: number; removed: number } {
  let added = 0;
  let removed = 0;
  for (const line of diff.split("\n")) {
    if (line.startsWith("+") && !line.startsWith("+++")) added++;
    else if (line.startsWith("-") && !line.startsWith("---")) removed++;
  }
  return { added, removed };
}

export function hasMeaningfulChanges(diff: string, threshold = 1): boolean {
  const { added, removed } = countDiffLines(diff);
  return added + removed >= threshold;
}

export function getChangedFilePaths(base: FileMap, current: FileMap): string[] {
  return Object.keys(current).filter((p) => current[p] !== base[p]);
}
