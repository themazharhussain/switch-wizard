import Link from "next/link";

const links: Record<string, string[]> = {
  Compare: ["Energy", "Broadband", "Mobile", "Insurance (soon)"],
  Company: ["About us", "Careers", "Blog", "Press"],
  Support: ["Help centre", "Contact us", "FAQs"],
  Legal: ["Terms", "Privacy", "Cookies", "Direct Debit Guarantee"],
};

export default function Footer() {
  return (
    <footer className="bg-inverse text-inverse-text mt-[72px]">
      <div className="max-w-[1040px] mx-auto px-6 pt-[56px] pb-[28px]">
        {/* 2-col on mobile, 5-col on md+ (matching ref @media 860px: 1fr 1fr) */}
        <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-8">
          {/* Brand — full width on mobile */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-[10px] font-bold text-[21px] tracking-[-0.4px] text-inverse-text mb-3">
              <svg width="28" height="24" viewBox="0 0 64 54" aria-hidden="true">
                <ellipse cx="32" cy="46" rx="22" ry="5" fill="#FAF6EF" />
                <path d="M15,45 C16,30 22,18 31,10 C36,6 42,8 40,14 C38,18 35,20 34,23 L49,45 Z" fill="#FAF6EF" />
                <path d="M44,2 L46,7 L51,9 L46,11 L44,16 L42,11 L37,9 L42,7 Z" fill="#FFC53D" />
              </svg>
              Switch Wizard
            </div>
            <p className="text-[#9b968c] text-[14px] max-w-[22em] leading-relaxed">
              Better deals on energy, broadband and mobile — found and switched for you.
            </p>
          </div>

          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h5 className="text-[13px] uppercase tracking-[0.5px] text-[#9b968c] font-semibold mb-3">
                {heading}
              </h5>
              <div className="flex flex-col">
                {items.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="text-inverse-text text-[14px] py-[5px] opacity-85 hover:opacity-100 no-underline transition-opacity"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1040px] mx-auto px-6 py-5 border-t border-white/10 flex justify-between flex-wrap gap-3 text-[#9b968c] text-[13px]">
        <span>© 2026 Switch Wizard. A prototype design.</span>
        <span>Made in the UK ✦</span>
      </div>
    </footer>
  );
}
