export function HeroFeaturePills() {
  const features = ["Real codebases", "Real issues", "Real reviews"];

  return (
    <div className="flex flex-wrap items-center justify-center gap-7">
      {features.map((label) => (
        <div key={label} className="flex items-center gap-2">
          <div className="h-px w-4 bg-primary/45" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-primary/65">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
