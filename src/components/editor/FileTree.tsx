"use client";

import { useState } from "react";
import { ChevronRight, FileCode, Folder, FolderOpen } from "lucide-react";
import type { TreeNode } from "@/types/editor";

function sortTree(nodes: TreeNode[]): TreeNode[] {
  return [...nodes]
    .map((node) => ({
      ...node,
      children: sortTree(node.children),
    }))
    .sort((a, b) => {
      if (a.isDir && !b.isDir) return -1;
      if (!a.isDir && b.isDir) return 1;
      return a.name.localeCompare(b.name);
    });
}

function buildTree(paths: string[]): TreeNode[] {
  const root: TreeNode = { name: "", path: "", isDir: true, children: [] };

  for (const path of paths) {
    const parts = path.split("/");
    let node = root;
    for (let i = 0; i < parts.length; i++) {
      const name = parts[i];
      const isLast = i === parts.length - 1;
      let child = node.children.find((c) => c.name === name);
      if (!child) {
        child = {
          name,
          path: parts.slice(0, i + 1).join("/"),
          isDir: !isLast,
          children: [],
        };
        node.children.push(child);
      } else if (!isLast) {
        child.isDir = true;
      }
      node = child;
    }
  }

  return sortTree(root.children);
}

type Props = {
  paths: string[];
  activeFile: string | null;
  dirtyFiles: string[];
  onSelect: (path: string) => void;
};

export function FileTree({ paths, activeFile, dirtyFiles, onSelect }: Props) {
  const nodes = buildTree(paths);
  return (
    <div className="h-full overflow-y-auto py-3">
      {nodes.map((node) => (
        <TreeItem
          key={node.path}
          node={node}
          depth={0}
          activeFile={activeFile}
          dirtyFiles={dirtyFiles}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

type ItemProps = {
  node: TreeNode;
  depth: number;
  activeFile: string | null;
  dirtyFiles: string[];
  onSelect: (path: string) => void;
};

function TreeItem({ node, depth, activeFile, dirtyFiles, onSelect }: ItemProps) {
  const [expanded, setExpanded] = useState(depth === 0);

  if (node.isDir) {
    return (
      <div>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex w-full items-center gap-1.5 px-3 py-0.5 text-left hover:bg-[#1a1a1a] transition-colors group"
          style={{ paddingLeft: `${12 + depth * 14}px` }}
        >
          <ChevronRight
            className={`w-3 h-3 text-neutral-600 transition-transform shrink-0 ${expanded ? "rotate-90" : ""}`}
          />
          {expanded ? (
            <FolderOpen className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
          ) : (
            <Folder className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
          )}
          <span className="font-mono text-[11px] text-neutral-400 truncate">
            {node.name}
          </span>
        </button>
        {expanded &&
          node.children.map((child) => (
            <TreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              activeFile={activeFile}
              dirtyFiles={dirtyFiles}
              onSelect={onSelect}
            />
          ))}
      </div>
    );
  }

  const isActive = node.path === activeFile;
  const isDirty = dirtyFiles.includes(node.path);

  return (
    <button
      onClick={() => onSelect(node.path)}
      className={`flex w-full items-center gap-1.5 py-0.5 text-left transition-colors ${
        isActive
          ? "bg-primary/20 text-primary"
          : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-neutral-300"
      }`}
      style={{ paddingLeft: `${12 + depth * 14}px`, paddingRight: "12px" }}
    >
      <FileCode className="w-3.5 h-3.5 shrink-0 opacity-60" />
      <span className="font-mono text-[11px] truncate flex-1">{node.name}</span>
      {isDirty && <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />}
    </button>
  );
}
