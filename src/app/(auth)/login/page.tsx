import Image from "next/image";
import Link from "next/link";

import { AuthCard } from "@/components/auth/AuthCard";
import { PastTimeline } from "@/components/auth/PastTimeline";
import { FutureTimeline } from "@/components/auth/FutureTimeline";

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 select-none">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-sm">
        <Image
          src="/logo.png"
          alt=""
          aria-hidden
          width={32}
          height={32}
          className="h-full w-full object-cover pointer-events-none"
          draggable={false}
        />
      </div>
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-foreground pointer-events-none">
        Zeno
      </span>
    </Link>
  );
}

function SplitBackground() {
  return (
    <div className="absolute inset-0 flex pointer-events-none">
      <div className="w-1/2 bg-background" />
      <div className="w-1/2 bg-primary" />
    </div>
  );
}

function DividerLine() {
  return (
    <div className="absolute left-0 right-0 pointer-events-none" style={{ top: "50%" }}>
      <div className="h-px w-1/2 bg-foreground/10 inline-block" />
      <div className="h-px w-1/2 bg-white/10 inline-block" />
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
