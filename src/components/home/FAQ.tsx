"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "Is Switch Wizard really free?",
    a: "Yes. It's free to join and free to use. You'll never pay us to find or switch a deal.",
  },
  {
    q: "How do you make money, then?",
    a: "When you switch, the new provider usually pays us a fee. We always show you the genuine saving — and we'll tell you when your current deal is already a good one.",
  },
  {
    q: "Will switching interrupt my service?",
    a: "No. Your energy, broadband or mobile keeps working as normal — the switch happens behind the scenes.",
  },
  {
    q: "How long does a switch take?",
    a: "Usually two to three weeks, depending on the provider. We'll email you at each stage so you always know where things stand.",
  },
  {
    q: "Is my data safe?",
    a: "We use bank-level encryption and never sell your personal data. You're in control and can delete your account anytime.",
  },
  {
    q: "Can I change my mind?",
    a: "Yes. You can cancel before a switch completes, and any Direct Debit you set up is covered by the Direct Debit Guarantee.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      {/* .faq-q: font-size 18px font-weight 600 padding 22px 0 */}
      <button
        className="w-full text-left flex justify-between items-center gap-4 text-text font-semibold cursor-pointer bg-transparent border-none"
        style={{ fontSize: 18, padding: "22px 0" }}
        onClick={() => setOpen((o) => !o)}
      >
        {q}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-[#A7A091]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {/* .faq-a p: font-size 16px padding-bottom 22px */}
            <p className="text-text-muted pb-[22px]" style={{ fontSize: 16 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    /* .section pt:8px */
    <section id="faq" className="max-w-[1040px] mx-auto px-6" style={{ paddingTop: 8, paddingBottom: 64 }}>
      <motion.h2
        className="text-center font-bold text-text"
        style={{ fontSize: 24, letterSpacing: "-0.5px" }}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Questions, answered
      </motion.h2>
      {/* .faq: max-width 760px margin 36px auto 0 */}
      <div style={{ maxWidth: 760, margin: "36px auto 0" }}>
        {faqs.map((f) => (
          <FaqItem key={f.q} {...f} />
        ))}
      </div>
    </section>
  );
}
