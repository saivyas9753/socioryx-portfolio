import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 md:top-6">
      <div className="flex items-center justify-between rounded-full border border-[rgba(255,255,255,0.08)] bg-[#0D0E10]/60 px-5 py-3 backdrop-blur-xl backdrop-saturate-150 md:px-6">
        <Link
          href="/"
          className="font-[var(--font-display)] text-lg tracking-wide text-[#F5F5F5] transition-colors hover:text-[#D6B25E]"
        >
          Sociory<span className="text-[#A78BFA]">X</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          asChild
          size="sm"
          className="rounded-full bg-[#F5F5F5] text-[#050506] hover:bg-[#D6B25E]"
        >
          <Link href="#contact">Let&apos;s Talk</Link>
        </Button>
      </div>
    </header>
  );
}