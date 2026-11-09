"use client";

import { InputHTMLAttributes, forwardRef, useState } from "react";
import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, className, ...props }, ref) => {
    const [show, setShow] = useState(false);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label className="text-sm font-medium text-graphite">{label}</label>
        <div className="relative">
          <input
            ref={ref}
            type={show ? "text" : "password"}
            className={clsx(
              "w-full h-12 pl-4 pr-12 rounded-lg border bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-colors",
              error ? "border-red-500" : "border-gray-200",
              className
            )}
            {...props}
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-brand-500 transition-colors"
            aria-label={show ? "Скрыть пароль" : "Показать пароль"}
            tabIndex={-1}
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {error && <span className="text-xs text-red-500">{error}</span>}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";