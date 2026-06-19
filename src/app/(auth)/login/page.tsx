"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import { isValidEmail, isValidPassword } from "@/utils/validation";
import TextInput from "@/components/ui/TextInput";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: typeof errors = {};
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPassword(password)) next.password = "Use at least 8 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // TODO: wire up auth
    setLoading(false);
  }

  return (
    <motion.div
      className="bg-white border border-border rounded-[16px] w-full mx-auto"
      style={{ maxWidth: 460, marginTop: 24, padding: 36, boxShadow: "0 1px 2px rgba(25,26,35,.06), 0 8px 24px rgba(25,26,35,.06)" }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <h2 className="font-bold text-text text-[24px] leading-[1.2] ">
        Welcome back
      </h2>
      <p className="text-text-muted mt-[10px] text-[16px]">
        Log in to your Switch Wizard account.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[18px] mt-6">
        <TextInput
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
          error={errors.email}
        />
        <TextInput
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
          error={errors.password}
          labelAddon={
            <Link href="#" className="text-text-muted text-[13px] no-underline hover:text-text transition-colors">
              Forgot password?
            </Link>
          }
        />
        <Button type="submit" variant="primary" fullWidth loading={loading} className="mt-1">
          Log in
        </Button>
      </form>

      <p className="text-center mt-[14px] text-[13px] text-text-muted">
        By continuing you agree to our{" "}
        <Link href="#" className="underline hover:text-text">Terms</Link>{" "}
        and{" "}
        <Link href="#" className="underline hover:text-text">Privacy Policy</Link>.
      </p>
    </motion.div>
  );
}
