export function HeroPerspectiveGrid() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[260px] sm:h-[340px] pointer-events-none select-none z-10 overflow-hidden shrink-0"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[85%] max-w-4xl h-28 bg-[radial-gradient(ellipse_at_top,rgba(21,104,116,0.24)_0%,rgba(37,106,74,0.07)_45%,transparent_75%)] blur-2xl" />

      <div
        className="absolute inset-0 top-0 overflow-hidden"
        style={{
          perspective: "460px",
          perspectiveOrigin: "50% 0%",
          maskImage:
            "linear-gradient(to bottom, black 15%, black 65%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 15%, black 65%, transparent 100%)",
        }}
      >
        <div
          className="absolute -left-[50%] -right-[50%] top-0 h-[600px] origin-top bg-gradient-to-b from-surface/75 via-surface/25 to-background"
          style={{
            transform: "rotateX(72deg)",
            backgroundImage: `
              linear-gradient(to right, rgba(21, 104, 116, 0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(21, 104, 116, 0.12) 1px, transparent 1px)
            `,
            backgroundSize: "52px 52px",
            animation: "gridDrift 20s linear infinite",
          }}
        />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400/90 to-transparent blur-[0.5px] animate-[horizonSweep_10s_ease-in-out_infinite]" />

    </div>
  );
}
