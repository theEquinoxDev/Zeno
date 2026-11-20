export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] lg:w-[1100px] aspect-square pointer-events-none select-none z-0"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(21,104,116,0.15)_0%,rgba(37,106,74,0.05)_40%,transparent_70%)] blur-3xl" />
      <div className="absolute inset-[15%] rounded-full bg-[radial-gradient(circle,rgba(230,222,210,0.85)_0%,rgba(21,104,116,0.06)_50%,transparent_70%)] blur-2xl" />
      <div
        className="absolute inset-[10%] rounded-full border border-primary/20"
        style={{
          maskImage: "linear-gradient(to bottom, black 15%, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 15%, transparent 75%)",
        }}
      />
      <div
        className="absolute inset-[22%] rounded-full border border-primary/15 border-dashed"
        style={{
          maskImage: "linear-gradient(to bottom, black 25%, transparent 70%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 25%, transparent 70%)",
        }}
      />
    </div>
  );
}
