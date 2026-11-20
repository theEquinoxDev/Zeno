import type { StackType } from "@/generated/prisma/enums";

export type StackMeta = {
  key: string;
  disciplineKey: string;
  label: string;
  stackType: StackType;
  description: string;
  technologies: string[];
  isActive: boolean;
  comingSoonLabel?: string;
};

export const STACKS: StackMeta[] = [
  {
    key: "node-express",
    disciplineKey: "backend",
    label: "Node.js / Express",
    stackType: "REACT_NODE",
    description:
      "REST APIs, PostgreSQL, JWT authentication, and Express middleware patterns.",
    technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
    isActive: true,
  },
  {
    key: "python-fastapi",
    disciplineKey: "backend",
    label: "Python / FastAPI",
    stackType: "PYTHON_FASTAPI",
    description:
      "Async endpoints, SQLAlchemy models, Pydantic schemas, and FastAPI patterns.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Redis"],
    isActive: true,
  },
  {
    key: "react-typescript",
    disciplineKey: "frontend",
    label: "React / TypeScript",
    stackType: "REACT_NODE",
    description:
      "Component architecture, custom hooks, state management, and UI correctness.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
    isActive: true,
  },
];

export const FRONTEND_REPO_NAMES = [
  "FLOWKIT",
  "DASHIFY",
  "GRIDBOARD",
  "PIXLR",
  "STATSY",
  "CARDY",
  "FORMLY",
  "NOTELO",
];

export const ACTIVE_STACKS = STACKS.filter((s) => s.isActive);

export function getStackByKey(key: string): StackMeta | undefined {
  return STACKS.find((s) => s.key === key);
}

export function getStacksForDiscipline(disciplineKey: string): StackMeta[] {
  return STACKS.filter((s) => s.disciplineKey === disciplineKey);
}

export function getActiveStacksForDiscipline(disciplineKey: string): StackMeta[] {
  return STACKS.filter((s) => s.disciplineKey === disciplineKey && s.isActive);
}
