"use client";

import { type InputHTMLAttributes, forwardRef } from "react";

interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  label: string;
  error?: string;
  /** Shown to the right of the label — useful for "Forgot password?" links */
  labelAddon?: React.ReactNode;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ id, label, error, labelAddon, className = "", ...rest }, ref) => {
    return (
      <div>
        <div className="flex items-center justify-between mb-[7px]">
          <label htmlFor={id} className="block font-semibold text-text text-[14px]">
            {label}
          </label>
          {labelAddon}
        </div>
        <input
          ref={ref}
          id={id}
          className={[
            "w-full h-[52px] px-[16px] text-[16px] rounded-[12px]",
            "bg-white text-text outline-none",
            "border-[1.5px] border-[#CFC7B8]",
            "transition-[border-color,box-shadow]",
            "placeholder-[#A7A091]",
            "hover:border-[#A7A091]",
            "focus:border-primary focus:[box-shadow:0_0_0_3px_rgba(14,142,126,.16)]",
            error ? "!border-[#E5484D] [box-shadow:0_0_0_3px_rgba(229,72,77,.14)]" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />
        {error && (
          <p className="font-medium mt-[6px] text-[13px] text-[#C23A3E]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
