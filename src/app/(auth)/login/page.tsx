import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Zeno to simulate real codebase work and track your progress.",
};

import { AuthCard } from "@/components/auth/AuthCard";
import { PastTimeline } from "@/components/auth/PastTimeline";
import { FutureTimeline } from "@/components/auth/FutureTimeline";



function SplitBackground() {
  return (
    <div className="absolute inset-0 flex pointer-events-none">
      <div className="w-1/2 bg-background" />
      <div className="w-1/2 bg-[#061f21]" />
    </div>
  );
}

function DividerLine() {
  return (
    <div className="absolute left-0 right-0 pointer-events-none z-0" style={{ top: "50%", transform: "translateY(-50%)" }}>
      <svg className="w-full h-4 overflow-visible">
        <line
          x1="0"
          y1="8"
          x2="50%"
          y2="8"
          stroke="var(--color-slate-800)"
          strokeWidth="1.5"
        />
        <line
          x1="50%"
          y1="8"
          x2="100%"
          y2="8"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
        />
        <line
          x1="0"
          y1="8"
          x2="50%"
          y2="8"
          stroke="var(--color-slate-500)"
          strokeWidth="1.5"
          strokeDasharray="6,4"
          opacity="0.6"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="20;0"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="50%"
          y1="8"
          x2="100%"
          y2="8"
          stroke="#5ca3a6"
          strokeWidth="1.5"
          strokeDasharray="6,4"
          opacity="0.95"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="20;0"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </line>
      </svg>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="h-screen flex flex-col overflow-hidden relative">
      <SplitBackground />

      <div className="relative z-10 flex-none px-10 pt-8">
        <Logo />
      </div>

      <div className="relative z-10 flex-1 flex lg:hidden items-center justify-center px-8">
        <AuthCard />
      </div>

      <div className="relative z-10 flex-1 hidden lg:block">
        <DividerLine />
        <PastTimeline />
        <FutureTimeline />

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-72">
          <AuthCard />
        </div>
      </div>
    </div>
  );
}
