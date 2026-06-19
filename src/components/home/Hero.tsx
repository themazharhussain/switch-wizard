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

// Desktop slots: absolute positioned, 300px wide cards
const SLOTS_DESKTOP = [
  { y: 0,   rotate: -5, z: 3, delay: 0.05 },
  { y: 64,  rotate:  4, z: 2, delay: 0.18 },
  { y: 128, rotate: -2, z: 1, delay: 0.31 },
];

// Mobile slots: same rotations, y-offsets scaled down for narrower container
const SLOTS_MOBILE = [
  { y: 0,  rotate: -5, z: 3, delay: 0.05 },
  { y: 56, rotate:  4, z: 2, delay: 0.18 },
  { y: 112, rotate: -2, z: 1, delay: 0.31 },
];

function HCard({ card, delay }: { card: typeof cards[0]; delay: number }) {
  return (
    <motion.div
      className="bg-white border border-border rounded-[16px] px-[22px] py-[20px]"
      style={{ boxShadow: "0 8px 30px rgba(25,26,35,.10)" }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55 }}
    >
      <div className="flex items-center gap-[9px]">
        <span
          className="flex items-center justify-center flex-shrink-0"
          style={{ width: 30, height: 30, borderRadius: 9, background: card.dotBg }}
        >
          {card.icon}
        </span>
        <span className="text-[13px] font-semibold text-text-muted uppercase tracking-[0.5px]">
          {card.category}
        </span>
      </div>
      <div className="font-bold text-text mt-3" style={{ fontSize: 30, letterSpacing: "-1px" }}>
        {card.price}
        <span className="text-[14px] text-text-muted font-medium"> /mo</span>
      </div>
      <div
        className="inline-flex items-center gap-[6px] font-semibold mt-3"
        style={{ background: "#FFC53D", color: "#5a4300", fontSize: 13, padding: "6px 12px", borderRadius: 999 }}
      >
        <span>✦</span>
        {card.saving}
      </div>
    </motion.div>
  );
}

function FanStack({
  order,
  slots,
  containerHeight,
  cardWidth,
  onMouseEnter,
  onMouseLeave,
}: {
  order: number[];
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
        return (
          <motion.div
            key={card.category}
            className="absolute"
            style={{ left: "50%", width: cardWidth, zIndex: slot.z }}
            animate={{ x: "-50%", y: slot.y, rotate: slot.rotate }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <HCard card={card} delay={slot.delay} />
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
      <h1
        className="text-text font-bold"
        style={{ fontSize: "clamp(36px, 5vw, 48px)", lineHeight: 1.05, letterSpacing: "-1.5px" }}
      >
        Better deals on the bills you forget about.
      </h1>
      <p className="text-text-muted mt-[10px]" style={{ fontSize: 18, maxWidth: "30em" }}>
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
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function startTimer() {
    timerRef.current = setInterval(() => {
      setOrder((prev) => {
        const next = [...prev];
        next.push(next.shift()!);
        return next;
      });
    }, 2800);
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

  return (
    <section className="max-w-[1040px] mx-auto px-6">

      {/* ── Mobile layout (< md) ── */}
      <div className="md:hidden flex flex-col gap-6 py-7">
        <HeroCopy />
        {/* Same rotating fan animation, full-width cards, shorter container */}
        <FanStack
          order={order}
          slots={SLOTS_MOBILE}
          containerHeight={270}
          cardWidth="100%"
          onMouseEnter={stopTimer}
          onMouseLeave={() => { if (!timerRef.current) startTimer(); }}
        />
      </div>

      {/* ── Desktop layout (≥ md) ── */}
      <div
        className="hidden md:grid items-center"
        style={{ gridTemplateColumns: "1.1fr .9fr", gap: 48, paddingTop: 44, paddingBottom: 56 }}
      >
        <HeroCopy />
        <FanStack
          order={order}
          slots={SLOTS_DESKTOP}
          containerHeight={312}
          cardWidth={300}
          onMouseEnter={stopTimer}
          onMouseLeave={() => { if (!timerRef.current) startTimer(); }}
        />
      </div>

    </section>
  );
}
