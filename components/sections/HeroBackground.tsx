export function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#050506]">
      <div
        className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div
        className="absolute -top-1/4 left-[10%] h-[60vw] w-[60vw] max-h-[720px] max-w-[720px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.14) 0%, rgba(167,139,250,0) 70%)",
        }}
      />

      <div
        className="absolute bottom-[-20%] right-[5%] h-[45vw] w-[45vw] max-h-[560px] max-w-[560px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214,178,94,0.10) 0%, rgba(214,178,94,0) 70%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 40%, #050506 100%)",
        }}
      />
    </div>
  );
}