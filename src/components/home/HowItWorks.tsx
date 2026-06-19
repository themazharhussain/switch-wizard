"use client";

import { motion } from "motion/react";

const steps = [
  {
    step: "Step 1",
    title: "Tell us what you pay",
    body: "A few quick questions about your current energy, broadband or mobile.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0E8E7E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    step: "Step 2",
    title: "We find better deals",
    body: "We compare the market and show you the real saving — or tell you to stay put.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0E8E7E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
    ),
  },
  {
    step: "Step 3",
    title: "We handle the switch",
    body: "Sit back — we sort the paperwork and keep you posted every step of the way.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0E8E7E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="max-w-[1040px] mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-center font-bold text-text" style={{ fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.5px" }}>
          How Switch Wizard works
        </h2>
        <p className="text-center text-text-muted mx-auto mt-[10px]" style={{ fontSize: 17, maxWidth: "34em" }}>
          No jargon, no hard sell. We do the boring part so you don&apos;t have to.
        </p>
      </motion.div>

      {/* 1 col mobile, 3 col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            className="bg-white border border-border rounded-[16px]"
            style={{ padding: 28 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <div
              className="flex items-center justify-center bg-[#E6F4F1] mb-4"
              style={{ width: 48, height: 48, borderRadius: 12 }}
            >
              {s.icon}
            </div>
            <div className="font-semibold text-[#08544B]" style={{ fontSize: 13 }}>{s.step}</div>
            <h3 className="font-semibold text-text mt-[6px]" style={{ fontSize: 19 }}>{s.title}</h3>
            <p className="text-text-muted mt-2" style={{ fontSize: 15 }}>{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
