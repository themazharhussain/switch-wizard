"use client";

import { motion } from "motion/react";

const stats = [
  { n: "£312", l: "average yearly saving" },
  { n: "500k+", l: "switches handled" },
  { n: "4.8★", l: "customer rating" },
  { n: "3 min", l: "to your first deal" },
];

export default function Stats() {
  return (
    <section className="max-w-[1040px] mx-auto px-6">
      {/* 2 cols on mobile, 4 on md+ — matches ref @media(max-width:860px) */}
      <div
        className="border-t border-b border-border grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4"
        style={{ padding: "26px 0" }}
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            className="text-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <div className="font-bold text-text" style={{ fontSize: 26, letterSpacing: "-0.5px" }}>{s.n}</div>
            <div className="text-text-muted mt-[2px]" style={{ fontSize: 13 }}>{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
