import { create } from "zustand";
import type { FileMap, SaveStatus } from "@/types/editor";

type EditorStore = {
  baseFiles: FileMap;
  userFiles: FileMap;
  activeFile: string | null;
  openTabs: string[];
  saveStatus: SaveStatus;
  isDirty: boolean;
  changedFiles: string[];

  hydrate: (base: FileMap, saved: FileMap | null) => void;
  openFile: (path: string) => void;
  closeTab: (path: string) => void;
  updateFile: (path: string, content: string) => void;
  setSaveStatus: (status: SaveStatus) => void;
  resetToBase: () => void;
};

function getChangedFiles(baseFiles: FileMap, userFiles: FileMap) {
  return Object.keys(userFiles).filter((path) => userFiles[path] !== baseFiles[path]);
}

function getChangeState(baseFiles: FileMap, userFiles: FileMap) {
  const changedFiles = getChangedFiles(baseFiles, userFiles);
  return {
    changedFiles,
    isDirty: changedFiles.length > 0,
  };
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  baseFiles: {},
  userFiles: {},
  activeFile: null,
  openTabs: [],
  saveStatus: "idle",
  isDirty: false,
  changedFiles: [],

  hydrate: (base, saved) => {
    const baseFiles = { ...base };
    const userFiles = saved ? { ...base, ...saved } : { ...base };
    set({
      baseFiles,
      userFiles,
      activeFile: null,
      openTabs: [],
      saveStatus: "idle",
      ...getChangeState(baseFiles, userFiles),
    });
  },

  openFile: (path) => {
    set((s) => {
      const openTabs = s.openTabs.includes(path) ? s.openTabs : [...s.openTabs, path];
      if (s.activeFile === path && openTabs === s.openTabs) return s;
      return { activeFile: path, openTabs };
    });
  },

  closeTab: (path) => {
    set((s) => {
      const openTabs = s.openTabs.filter((t) => t !== path);
      if (openTabs.length === s.openTabs.length) return s;
      const activeFile =
        s.activeFile === path ? (openTabs.at(-1) ?? null) : s.activeFile;
      return { openTabs, activeFile };
    });
  },

  updateFile: (path, content) => {
    set((s) => {
      if (s.userFiles[path] === content) return s;
      const userFiles = { ...s.userFiles, [path]: content };
      return { userFiles, ...getChangeState(s.baseFiles, userFiles) };
    });
  },

  setSaveStatus: (saveStatus) => {
    set((s) => (s.saveStatus === saveStatus ? s : { saveStatus }));
  },

  resetToBase: () => {
    const { baseFiles } = get();
    const userFiles = { ...baseFiles };
    set((s) => ({
      userFiles,
      saveStatus: "idle",
      ...getChangeState(s.baseFiles, userFiles),
    }));
  },
}));
