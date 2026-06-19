import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF6EF] flex flex-col">
      <div className="max-w-[1040px] mx-auto w-full px-6 py-[18px]">
        <Link href="/" className="shrink-0 inline-block">
          <Image
            src="/logos/switch-wizard-logo-primary.svg"
            alt="Switch Wizard"
            width={160}
            height={33}
            priority
          />
        </Link>
      </div>
      <div className="flex-1 flex flex-col max-w-[1040px] mx-auto w-full px-6 pb-20 pt-2">
        {children}
      </div>
    </div>
  );
}
