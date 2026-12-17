export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-architectural-grid opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 22%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 22%, black 25%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-48 right-[-10%] h-[540px] w-[540px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(226,199,153,0.18) 0%, rgba(226,199,153,0) 70%)",
        }}
      />
      <div
        className="absolute top-[38%] -left-48 h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(125,211,252,0.13) 0%, rgba(125,211,252,0) 70%)",
        }}
      />
    </div>
  );
}
