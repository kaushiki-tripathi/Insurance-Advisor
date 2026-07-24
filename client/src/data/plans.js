import {
  Landmark,
  HeartHandshake,
  Coins,
  ShieldCheck,
  PiggyBank,
} from "lucide-react";

export const plans = [
  {
    icon: Landmark,
    title: "Endowment Plans",
    description: "Build savings while securing your family's future.",
    highlights: [
      "Guaranteed Savings",
      "Life Insurance Cover",
      "Tax Benefits",
    ],
    path: "/insurance-plans/endowment",
  },
  {
    icon: HeartHandshake,
    title: "Whole Life Plans",
    description: "Lifetime financial protection for your loved ones.",
    highlights: [
      "Lifelong Coverage",
      "Wealth Transfer",
      "Bonus Benefits",
    ],
    path: "/insurance-plans/whole-life",
  },

  {
    icon: Coins,
    title: "Money Back Plans",
    description: "Enjoy periodic payouts while staying protected.",
    highlights: [
      "Regular Returns",
      "Survival Benefits",
      "Financial Security",
    ],
    path: "/insurance-plans/money-back",
  },

  {
    icon: ShieldCheck,
    title: "Term Assurance Plans",
    description: "High life cover at an affordable premium.",
    highlights: [
      "High Sum Assured",
      "Low Premium",
      "Tax Savings",
    ],
    path: "/insurance-plans/term-assurance",
  },

  {
    icon: PiggyBank,
    title: "Pension Plans",
    description: "Secure a comfortable & independent retirement.",
    highlights: [
      "Retirement Income",
      "Financial Independence",
      "Peace of Mind",
    ],
    path: "/insurance-plans/pension",
  },
];