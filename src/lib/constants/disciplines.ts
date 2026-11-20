export type DisciplineMeta = {
  key: string;
  label: string;
  description: string;
  isActive: boolean;
  comingSoonLabel?: string;
};

export const DISCIPLINES: DisciplineMeta[] = [
  {
    key: "backend",
    label: "Backend Engineering",
    description:
      "REST APIs, database design, auth flows, background jobs, and service architecture.",
    isActive: true,
  },
  {
    key: "frontend",
    label: "Frontend Engineering",
    description:
      "Component architecture, state management, performance, and UI correctness.",
    isActive: true,
  },
  {
    key: "data",
    label: "Data & ML Engineering",
    description:
      "Data pipelines, async endpoints, and machine-learning inference services.",
    isActive: false,
    comingSoonLabel: "Coming soon",
  },
  {
    key: "mobile",
    label: "Mobile Engineering",
    description:
      "Cross-platform apps, native modules, and mobile-specific patterns.",
    isActive: false,
    comingSoonLabel: "Coming soon",
  },
];

export const ACTIVE_DISCIPLINES = DISCIPLINES.filter((d) => d.isActive);

export function getDisciplineByKey(key: string): DisciplineMeta | undefined {
  return DISCIPLINES.find((d) => d.key === key);
}
