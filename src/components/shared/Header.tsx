import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Header() {
  return (
    <header>
      <div className="flex items-center justify-between px-6 py-[18px] max-w-[1040px] mx-auto">

        <Link href="/" className="shrink-0">
          <Image
            src="/logos/switch-wizard-logo-primary.svg"
            alt="Switch Wizard"
            width={160}
            height={33}
            priority
          />
        </Link>

        <nav className="flex shrink-0 items-center gap-3 md:gap-6 ml-4 md:ml-6">
          {/* Anchor links — desktop only */}
          <Link href="/#how" className="hidden md:inline text-text-muted text-[15px] font-medium no-underline hover:text-text transition-colors whitespace-nowrap">
            How it works
          </Link>
          <Link href="/#faq" className="hidden md:inline text-text-muted text-[15px] font-medium no-underline hover:text-text transition-colors whitespace-nowrap">
            FAQs
          </Link>

          {/* Log in */}
          <Link href="/login" className="shrink-0 text-text-muted text-[14px] font-medium no-underline hover:text-text transition-colors whitespace-nowrap">
            Log in
          </Link>

          {/* Get started */}
          <Button href="/register" variant="primary" height={42} width={130}>
            Get started
          </Button>
        </nav>

      </div>
    </header>
  );
}
