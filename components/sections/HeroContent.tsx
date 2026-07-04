import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroContent() {
  return (
    <div className="flex flex-col items-start justify-center">
      <span className="mb-6 inline-flex items-center rounded-full border border-[rgba(255,255,255,0.08)] px-4 py-1.5 text-xs tracking-[0.2em] text-[#A1A1AA]">
        AI <span className="mx-2 text-[#D6B25E]">•</span> AUTOMATION{" "}
        <span className="mx-2 text-[#D6B25E]">•</span> DIGITAL EXPERIENCES
      </span>

      <h1 className="font-[var(--font-display)] text-5xl leading-[1.08] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
        Crafting Digital
        <br />
        Experiences
        <br />
        That Drive
        <br />
        <span className="italic text-[#A78BFA]">Real Impact.</span>
      </h1>

      <p className="mt-6 max-w-md text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
        We partner with ambitious brands to design, build, and automate
        digital products — where strategy, craft, and intelligent systems
        meet to create outcomes that matter.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Button
          asChild
          size="lg"
          className="rounded-full bg-[#F5F5F5] px-8 text-[#050506] hover:bg-[#D6B25E]"
        >
          <Link href="#contact">Start a Project</Link>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-full border-[rgba(255,255,255,0.08)] bg-transparent px-8 text-[#F5F5F5] hover:bg-[#0D0E10] hover:text-[#F5F5F5]"
        >
          <Link href="#work">View Our Work</Link>
        </Button>
      </div>
    </div>
  );
}