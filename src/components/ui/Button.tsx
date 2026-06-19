"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";
import Loader from "@/components/ui/Loader";

type Variant = "primary" | "secondary" | "ghost";
type Color = "brand" | "danger" | "neutral";

// Per-color token sets: [filled, outline/ghost]
const colorMap: Record<Color, { filled: string; outline: string; ghost: string }> = {
  brand: {
    filled: "bg-[#0B6F63] text-white border-transparent hover:bg-[#08544B] focus-visible:outline-primary",
    outline: "bg-transparent text-primary border-primary hover:bg-primary-subtle focus-visible:outline-primary",
    ghost:   "bg-transparent text-primary border-transparent hover:bg-primary-subtle focus-visible:outline-primary",
  },
  danger: {
    filled: "bg-[#E5484D] text-white border-transparent hover:bg-[#C23A3E] focus-visible:outline-[#E5484D]",
    outline: "bg-transparent text-[#C23A3E] border-[#E5484D] hover:bg-[#FFF0F0] focus-visible:outline-[#E5484D]",
    ghost:   "bg-transparent text-[#C23A3E] border-transparent hover:bg-[#FFF0F0] focus-visible:outline-[#E5484D]",
  },
  neutral: {
    filled: "bg-inverse text-inverse-text border-transparent hover:bg-[#5A5449] focus-visible:outline-[#191A23]",
    outline: "bg-transparent text-text border-[#CFC7B8] hover:bg-[#F1ECE3] focus-visible:outline-[#A7A091]",
    ghost:   "bg-transparent text-text-muted border-transparent hover:text-text focus-visible:outline-[#A7A091]",
  },
};

function resolveColorClass(variant: Variant, color: Color): string {
  if (variant === "primary") return colorMap[color].filled;
  if (variant === "secondary") return colorMap[color].outline;
  return colorMap[color].ghost;
}

const DEFAULT_HEIGHT = 52;
const DEFAULT_PADDING_X = 24;
const DEFAULT_FONT_SIZE = 16;
const DEFAULT_RADIUS = 12;

interface BaseProps {
  variant?: Variant;
  /** Color palette — defaults to "brand" (teal) */
  color?: Color;
  height?: number;
  width?: number;
  fontSize?: number;
  borderRadius?: number;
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
  color = "brand",
  height = DEFAULT_HEIGHT,
  width,
  fontSize = DEFAULT_FONT_SIZE,
  borderRadius = DEFAULT_RADIUS,
  loading = false,
  disabled = false,
  fullWidth = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const style: CSSProperties = {
    height,
    ...(width ? { width } : { paddingLeft: DEFAULT_PADDING_X, paddingRight: DEFAULT_PADDING_X }),
    fontSize,
    borderRadius,
  };

  const base = [
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0",
    "border-[1.5px] border-solid",
    "transition-colors duration-150",
    "active:scale-[.98]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
    "select-none cursor-pointer",
    resolveColorClass(variant, color),
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading && <Loader size="sm" />}
      {children}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link href={rest.href} className={base} style={style}>
        {content}
      </Link>
    );
  }

  const { type = "button", onClick } = rest as ButtonAsButton;

  return (
    <button
      type={type}
      className={base}
      style={style}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {content}
    </button>
  );
}
