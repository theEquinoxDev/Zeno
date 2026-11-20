export function AuthBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,54,49,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,54,49,0.025)_1px,transparent_1px)] bg-[size:40px_40px]"
        style={{
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />
    </div>
  );
}
