"use client";

import { useState, useEffect } from "react";
import { Cpu, Target, CheckCircle2 } from "lucide-react";

type Phase = "scanning" | "found" | "patched";

export function HeroSimulationPane() {
  const [phase, setPhase] = useState<Phase>("scanning");

  useEffect(() => {
    const cycle = () => {
      setPhase("scanning");
      const t1 = setTimeout(() => setPhase("found"), 2500);
      const t2 = setTimeout(() => setPhase("patched"), 5500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    };

    cycle();
    const interval = setInterval(cycle, 9000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-transparent border border-secondary/30 p-5 md:p-8 lg:p-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-secondary" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-secondary" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-secondary" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-secondary" />

      <div className="flex items-center justify-between mb-6 border-b border-secondary/15 pb-4">
        <div className="flex items-center gap-3">
          {phase === "scanning" && (
            <Cpu className="w-4 h-4 text-secondary animate-pulse" />
          )}
          {phase === "found" && (
            <Target className="w-4 h-4 text-secondary animate-ping" />
          )}
          {phase === "patched" && (
            <CheckCircle2 className="w-4 h-4 text-secondary" />
          )}
          <span className="font-mono text-[11px] text-secondary font-bold tracking-widest uppercase">
            spendwise / auth.js
          </span>
        </div>
        <span
          className={`font-mono text-[10px] uppercase tracking-widest transition-colors duration-500 ${
            phase === "found"
              ? "text-secondary"
              : phase === "patched"
                ? "text-emerald-400"
                : "text-slate-500"
          }`}
        >
          {phase === "scanning"
            ? "ANALYZING..."
            : phase === "found"
              ? "⚠ VULNERABILITY DETECTED"
              : "✓ SECURED"}
        </span>
      </div>

      <div className="font-mono text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300 relative overflow-hidden wrap-break-word">
        {phase === "scanning" && (
          <div
            className="absolute inset-0 h-6 animate-[scan_1.5s_ease-in-out_infinite]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, transparent, rgba(68, 110, 135, 0.06), transparent)",
            }}
          />
        )}

        <div className="text-slate-600 text-xs mb-1">
          auth.js — token generation
        </div>
        <div className="opacity-50">{"const generateToken = (user) => {"}</div>
        <div className="opacity-50 pl-4">
          {"const payload = { id: user._id };"}
        </div>

        {phase === "scanning" && (
          <div className="opacity-50 pl-4">
            {"const token = jwt.sign(payload, process.env.SECRET);"}
          </div>
        )}
        {phase === "found" && (
          <div className="relative pl-4">
            <div className="absolute -inset-x-4 -inset-y-1 bg-secondary/15 border-l-2 border-secondary animate-pulse" />
            <span className="relative text-secondary font-semibold">
              {"const token = jwt.sign(payload, process.env.SECRET);"}
            </span>
          </div>
        )}
        {phase === "patched" && (
          <div className="relative pl-4 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="absolute -inset-x-4 -inset-y-1 bg-emerald-500/10 border-l-2 border-emerald-500" />
            <span className="relative text-emerald-400 font-semibold">
              {"const token = jwt.sign(payload, config.jwtSecret);"}
            </span>
          </div>
        )}

        <div className="opacity-50 pl-4 mt-0.5">{"return token;"}</div>
        <div className="opacity-50">{"}"}</div>
      </div>

      <div
        className={`mt-6 w-full rounded-none border p-4 transition-all duration-500 font-mono text-xs tracking-wide bg-transparent ${
          phase === "found"
            ? "border-secondary/50 text-secondary"
            : phase === "patched"
              ? "border-emerald-500/50 text-emerald-400"
              : "border-slate-800 text-slate-600"
        }`}
      >
        {phase === "scanning" && "Awaiting analysis..."}
        {phase === "found" &&
          "[FATAL] process.env.SECRET is exposed in the client bundle. Any user can extract your signing key and forge tokens."}
        {phase === "patched" &&
          "[APPROVED] config.jwtSecret is server-only. Token signing is now secure. Good fix — but also rotate the old key."}
      </div>

      <div className="flex flex-wrap items-center justify-between mt-6 pt-4 border-t border-slate-800 gap-x-4 gap-y-1">
        <span className="font-mono text-[9px] text-slate-600 uppercase tracking-widest min-w-0">
          ISSUE: JWT_SECRET_EXPOSURE · DIFFICULTY: JUNIOR
        </span>
        <span
          className={`font-mono text-[9px] uppercase tracking-widest ${
            phase === "patched" ? "text-emerald-500" : "text-slate-700"
          }`}
        >
          {phase === "patched" ? "PR APPROVED" : "PR PENDING"}
        </span>
      </div>
    </div>
  );
}
