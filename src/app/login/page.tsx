"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";

const inputBase =
  "w-full bg-white text-text outline-none transition-[border-color,box-shadow] placeholder-[#A7A091]";
const inputStyle = { height: 52, padding: "0 16px", fontSize: 16, border: "1.5px solid #CFC7B8", borderRadius: 12 };
const inputFocus = "hover:border-[#A7A091] focus:border-primary focus:[box-shadow:0_0_0_3px_rgba(14,142,126,.16)]";
const inputError = "!border-[#E5484D] [box-shadow:0_0_0_3px_rgba(229,72,77,.14)]";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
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
    <div className="min-h-screen bg-[#FAF6EF] flex flex-col">
      {/* Topbar */}
      <div className="max-w-[1040px] mx-auto w-full px-6 py-[18px] flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image src="/logos/switch-wizard-logo-primary.svg" alt="Switch Wizard" width={160} height={33} priority />
        </Link>
        <Link href="/register" className="text-text-muted text-[14px] font-medium no-underline hover:text-text transition-colors whitespace-nowrap">
          Sign up free
        </Link>
      </div>

      {/* Stage */}
      <div className="flex-1 flex flex-col max-w-[1040px] mx-auto w-full px-6 pb-20 pt-2">
        <motion.div
          className="bg-white border border-border rounded-[16px] w-full mx-auto"
          style={{ maxWidth: 460, marginTop: 24, padding: 36, boxShadow: "0 1px 2px rgba(25,26,35,.06), 0 8px 24px rgba(25,26,35,.06)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <h2 className="font-bold text-text" style={{ fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.5px" }}>
            Welcome back
          </h2>
          <p className="text-text-muted mt-[10px]" style={{ fontSize: 16 }}>
            Log in to your Switch Wizard account.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div style={{ marginBottom: 18, marginTop: 24 }}>
              <label htmlFor="email" className="block font-semibold text-text mb-[7px]" style={{ fontSize: 14 }}>
                Email address
              </label>
              <input
                id="email" type="email" autoComplete="email" placeholder="you@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                className={`${inputBase} ${inputFocus} ${errors.email ? inputError : ""}`}
                style={inputStyle}
              />
              {errors.email && <p className="font-medium mt-[6px]" style={{ fontSize: 13, color: "#C23A3E" }}>{errors.email}</p>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 18 }}>
              <div className="flex items-center justify-between mb-[7px]">
                <label htmlFor="password" className="font-semibold text-text" style={{ fontSize: 14 }}>Password</label>
                <Link href="#" className="text-text-muted no-underline hover:text-text transition-colors" style={{ fontSize: 13 }}>
                  Forgot password?
                </Link>
              </div>
              <input
                id="password" type="password" autoComplete="current-password" placeholder="Your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                className={`${inputBase} ${inputFocus} ${errors.password ? inputError : ""}`}
                style={inputStyle}
              />
              {errors.password && <p className="font-medium mt-[6px]" style={{ fontSize: 13, color: "#C23A3E" }}>{errors.password}</p>}
            </div>

            <Button type="submit" variant="primary" fullWidth loading={loading} className="mt-2">
              Log in
            </Button>
          </form>

          <p className="text-center mt-[14px]" style={{ fontSize: 13, color: "#5A5449" }}>
            By continuing you agree to our{" "}
            <Link href="#" className="underline hover:text-text">Terms</Link>{" "}
            and{" "}
            <Link href="#" className="underline hover:text-text">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
