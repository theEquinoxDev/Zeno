import type { FileMap } from "@/types/editor";

type FileEntry = {
  path?: unknown;
  content?: unknown;
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function normalizeFileMap(value: unknown): FileMap | null {
  if (Array.isArray(value)) {
    const entries = value
      .filter((file): file is FileEntry => isPlainObject(file))
      .filter(
        (file) => typeof file.path === "string" && typeof file.content === "string"
      )
      .map((file) => [file.path as string, file.content as string]);

    return entries.length > 0 ? Object.fromEntries(entries) : null;
  }

  if (!isPlainObject(value)) return null;

  const entries = Object.entries(value);
  if (entries.some(([, content]) => typeof content !== "string")) return null;

  return Object.fromEntries(entries) as FileMap;
}

export function normalizePatchMap(value: unknown): Record<string, string> | null {
  return normalizeFileMap(value);
}
