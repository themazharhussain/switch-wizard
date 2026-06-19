"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";
import Loader from "@/components/ui/Loader";


type Variant = "primary" | "secondary";

const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-white border-transparent hover:bg-[#08544B] focus-visible:outline-primary",
  secondary: "bg-transparent text-text border-[#CFC7B8] hover:bg-[#F1ECE3] focus-visible:outline-[#A7A091]",
};

interface BaseProps {
  variant?: Variant;
  height?: number;
  width?: number;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  type?: undefined;
  onClick?: undefined;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({
  variant = "primary",
  height = 52,
  width,
  loading = false,
  disabled = false,
  fullWidth = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const style: CSSProperties = {
    height,
    fontSize: 16,
    borderRadius: 12,
    ...(width ? { width } : { paddingLeft: 24, paddingRight: 24 }),
  };

  const cls = [
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0",
    "border-[1.5px] border-solid",
    "transition-colors duration-150 active:scale-[.98]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer",
    variantClass[variant],
    fullWidth ? "w-full" : "",
    className,
  ].filter(Boolean).join(" ");

  const content = <>{loading && <Loader size="sm" />}{children}</>;

  if (rest.href !== undefined) {
    return <Link href={rest.href} className={cls} style={style}>{content}</Link>;
  }

  const { type = "button", onClick } = rest as ButtonAsButton;

  return (
    <button
      type={type}
      className={cls}
      style={style}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {content}
    </button>
  );
}
