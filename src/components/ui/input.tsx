import { forwardRef, InputHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-[8px] border border-[var(--border-input)] bg-white px-3 text-sm text-[var(--text-strong)] shadow-sm transition-colors duration-150 placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)]",
        className,
      )}
      {...props}
    />
  ),
)

Input.displayName = "Input"
