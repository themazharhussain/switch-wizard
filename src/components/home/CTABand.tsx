"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";

export default function CTABand() {
  return (
    <section className="max-w-[1040px] mx-auto px-6 pb-16">
      <motion.div
        className="text-center bg-primary-subtle rounded-[16px] px-6 py-12 mt-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-bold text-text text-[30px] ">
          Ready to stop overpaying?
        </h2>
        <p className="text-text-muted mx-auto mt-[10px] text-[16px] max-w-[28em]">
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
