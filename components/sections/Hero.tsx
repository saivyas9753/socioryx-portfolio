import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";

import SceneCanvas from "@/components/three/canvas/SceneCanvas";
import HeroScene from "@/components/three/scenes/HeroScene";

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050506]">
      <HeroBackground />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-32 pb-20 md:px-10 lg:grid-cols-2 lg:pt-24">
        <HeroContent />

        <div className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0D0E10]/40 lg:block">
          <SceneCanvas>
            <HeroScene />
          </SceneCanvas>
        </div>
      </div>
    </section>
  );
}