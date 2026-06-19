"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";

export default function CTABand() {
  return (
    /* .home wrapper + .cta-band */
    <section className="max-w-[1040px] mx-auto px-6 pb-16">
      <motion.div
        className="text-center bg-[#E6F4F1] rounded-[16px]"
        style={{ padding: "48px 24px", marginTop: 24 }}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-bold text-text" style={{ fontSize: 30, letterSpacing: "-0.5px" }}>
          Ready to stop overpaying?
        </h2>
        <p className="text-text-muted mx-auto mt-[10px]" style={{ fontSize: 16, maxWidth: "28em" }}>
          Join free and see what you could save in the next few minutes.
        </p>
        <div className="mt-4 inline-flex">
          <Button href="/register" variant="primary">
            Get started — it&apos;s free
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
