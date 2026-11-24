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
    name: "Hobby",
    price: "0",
    period: "forever",
    description:
      "Get started simulating codebase issues and building initial exposure.",
    features: [
      "5 AI evaluations per day",
      "Access to Beginner & Junior issues",
      "2 skip tokens per week",
      "Standard community support",
    ],
    cta: "Get started",
    href: "#waitlist",
    primary: false,
  },
  {
    name: "Pro",
    price: "499",
    period: "month",
    description:
      "For engineers ready to bridge the gap between hobby and senior production code.",
    features: [
      "Unlimited AI evaluations",
      "Access to all issues (Beginner to Expert)",
      "Unlimited skips",
      "Detailed scoring & feedback metrics",
      "Priority email support",
    ],
    cta: "Go Pro",
    href: "/login",
    primary: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "for teams",
    description:
      "Scale your onboarding and train developers inside secure, custom simulations.",
    features: [
      "Custom organization repositories",
      "Private developer simulations",
      "Team metrics & performance analytics",
      "Dedicated Slack support channel",
    ],
    cta: "Contact sales",
    href: "/contact",
    primary: false,
  },
];
