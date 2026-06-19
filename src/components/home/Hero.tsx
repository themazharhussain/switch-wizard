"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";

const cards = [
  {
    category: "Energy",
    price: "£88",
    saving: "Save £204 a year",
    dotBg: "#FFF3D6",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    ),
  },
  {
    category: "Broadband",
    price: "£24",
    saving: "Save £132 a year",
    dotBg: "#E1EFFB",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2C6FB0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01" />
      </svg>
    ),
  },
  {
    category: "Mobile",
    price: "£8",
    saving: "Save £168 a year",
    dotBg: "#FBE4E1",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2453A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
];

// Slot positions matching ref exactly
const SLOTS_DESKTOP = [
  { y: 0,   rotate: -5, z: 3 },
  { y: 64,  rotate:  4, z: 2 },
  { y: 128, rotate: -2, z: 1 },
];

const SLOTS_MOBILE = [
  { y: 0,   rotate: -5, z: 3 },
  { y: 56,  rotate:  4, z: 2 },
  { y: 112, rotate: -2, z: 1 },
];


function HCard({ card }: { card: typeof cards[0] }) {
  return (
    <div className="bg-white border border-border rounded-[16px] px-[22px] py-[20px] shadow-[0_8px_30px_rgba(25,26,35,.10)]">
      <div className="flex items-center gap-[9px]">
        <span
          className="flex items-center justify-center flex-shrink-0 w-[30px] h-[30px] rounded-[9px]"
          style={{ background: card.dotBg }}
        >
          {card.icon}
        </span>
        <span className="text-[13px] font-semibold text-text-muted uppercase tracking-[0.5px]">
          {card.category}
        </span>
      </div>
      <div className="font-bold text-text mt-3 text-[30px] tracking-[-1px]">
        {card.price}
        <span className="text-[14px] text-text-muted font-medium"> /mo</span>
      </div>
      <div className="inline-flex items-center gap-[6px] font-semibold mt-3 text-[13px] bg-[#FFC53D] text-[#5a4300] px-[12px] py-[6px] rounded-full">
        <span>✦</span>
        {card.saving}
      </div>
    </div>
  );
}

function FanStack({
  order,
  leaving,
  snapBack,
  slots,
  containerHeight,
  cardWidth,
  onMouseEnter,
  onMouseLeave,
}: {
  order: number[];
  leaving: number | null;
  snapBack: number | null;  // card index that just snapped to back (no transition)
  slots: typeof SLOTS_DESKTOP;
  containerHeight: number;
  cardWidth: number | string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <div
      className="relative w-full"
      style={{ height: containerHeight }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {order.map((cardIdx, slotIdx) => {
        const card = cards[cardIdx];
        const slot = slots[slotIdx];
        const isLeaving = leaving === slotIdx;
        const isSnapBack = snapBack === cardIdx;

        return (
          <motion.div
            key={card.category}
            className="absolute"
            style={{ left: "50%", width: cardWidth, zIndex: isLeaving ? 4 : slot.z }}
            animate={
              isLeaving
                ? { x: "-50%", y: -44, rotate: -9, scale: 0.95, opacity: 0 }
                : { x: "-50%", y: slot.y, rotate: slot.rotate, scale: 1, opacity: 1 }
            }
            transition={
              isLeaving
                ? { duration: 0.45, ease: "easeIn" }
                : isSnapBack
                  ? { duration: 0 }                           // snap instantly, no animation
                  : { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
            }
          >
            <HCard card={card} />
          </motion.div>
        );
      })}
    </div>
  );
}

function HeroCopy() {
  return (
    <div>
      <div className="inline-flex items-center gap-[7px] text-[13px] font-semibold text-[#08544B] bg-[#E6F4F1] px-3 py-[6px] rounded-full mb-[18px]">
        Switching, sorted ✦
      </div>
      <h1 className="text-text font-bold text-[clamp(36px,5vw,48px)] leading-[1.05] tracking-[-1.5px]">
        Better deals on the bills you forget about.
      </h1>
      <p className="text-text-muted mt-[10px] text-[18px] max-w-[30em]">
        Energy, broadband and mobile — we find you a great deal in minutes, then handle the switch for you. Free to join.
      </p>
      <div className="flex flex-wrap gap-3 mt-7">
        <Button href="/register" variant="primary">
          Get started — it&apos;s free
        </Button>
        <Button href="/#how" variant="secondary" color="neutral">
          See how it works
        </Button>
      </div>
      <p className="text-[13px] text-text-muted mt-[14px]">
        Takes about 3 minutes · No card needed
      </p>
    </div>
  );
}

export default function Hero() {
  const [order, setOrder] = useState([0, 1, 2]);
  const [leaving, setLeaving] = useState<number | null>(null);
  // The card index that just snapped to back — gets instant (no-trans) placement
  const [snapBack, setSnapBack] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function advance() {
    setLeaving(0);
    setTimeout(() => {
      setOrder((prev) => {
        const next = [...prev];
        // The card that was front becomes the new back — snap it instantly
        setSnapBack(prev[0]);
        next.push(next.shift()!);
        return next;
      });
      setLeaving(null);
      // Clear snapBack after one frame so it transitions normally going forward
      requestAnimationFrame(() => setSnapBack(null));
    }, 600);
  }

  function startTimer() {
    timerRef.current = setInterval(advance, 2800);
  }

  function stopTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sharedProps = {
    order,
    leaving,
    snapBack,
    onMouseEnter: stopTimer,
    onMouseLeave: () => { if (!timerRef.current) startTimer(); },
  };

  return (
    <section className="max-w-[1040px] mx-auto px-6">

      {/* Mobile (< md) */}
      <div className="md:hidden flex flex-col gap-6 py-7">
        <HeroCopy />
        <FanStack {...sharedProps} slots={SLOTS_MOBILE} containerHeight={270} cardWidth="100%" />
      </div>

      {/* Desktop (≥ md) */}
      <div className="hidden md:grid items-center gap-12 pt-11 pb-14 [grid-template-columns:1.1fr_.9fr]">
        <HeroCopy />
        <FanStack {...sharedProps} slots={SLOTS_DESKTOP} containerHeight={312} cardWidth={300} />
      </div>

    </section>
  );
}
