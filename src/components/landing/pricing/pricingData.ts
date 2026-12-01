export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  primary: boolean;
}

export const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "0",
    period: "forever",
    description:
      "Practice debugging real company codebases and get senior-level PR reviews.",
    features: [
      "5 AI code reviews per day",
      "4-part senior review & score breakdown",
      "2 issue skips per week",
      "3 progressive hints per issue",
      "Public developer profile & score history",
    ],
    cta: "Start practicing",
    href: "/login",
    primary: false,
  },
  {
    name: "Pro",
    price: "499",
    period: "month",
    description:
      "Built for active interview prep with unlimited reviews and reference solutions.",
    features: [
      "Unlimited AI code reviews (fair use)",
      "Unlimited issue skips",
      "Instant senior reference solutions",
      "Private submissions (opt out of 7-day unlock)",
      "Early access to Python, Go & React Native stacks",
    ],
    cta: "Go Pro",
    href: "/login",
    primary: true,
  },
  {
    name: "Teams",
    price: "Custom",
    period: "for teams",
    description:
      "Train junior engineers and run realistic codebase simulations for your org.",
    features: [
      "Custom internal bug simulations",
      "Private team-only repositories",
      "Junior onboarding & cohort tracking",
      "Team score & readiness reports",
    ],
    cta: "Contact sales",
    href: "/contact",
    primary: false,
  },
];
