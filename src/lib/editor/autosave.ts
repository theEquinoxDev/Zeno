import { computePatches } from "./diff";
import type { FileMap, SaveStatus } from "@/types/editor";

const DEBOUNCE_MS = 30_000;

export function createAutosaver(
  assignmentId: string,
  onStatusChange: (status: SaveStatus) => void
) {
  let timer: ReturnType<typeof setTimeout> | null = null;

  async function flush(base: FileMap, current: FileMap) {
    const patches = computePatches(base, current);
    if (Object.keys(patches).length === 0) return;

    onStatusChange("saving");
    try {
      const res = await fetch("/api/editor/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId, patches }),
      });
      onStatusChange(res.ok ? "saved" : "error");
    } catch {
      onStatusChange("error");
    }
  }

  function schedule(base: FileMap, current: FileMap) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => flush(base, current), DEBOUNCE_MS);
  }

  function cancel() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  return { schedule, flush, cancel };
}
