import { forwardRef, TextareaHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full rounded-[8px] border border-[var(--border-input)] bg-white px-3 py-2 text-sm text-[var(--text-strong)] shadow-sm transition-colors duration-150 placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)]",
        className,
      )}
      {...props}
    />
  ),
)

Textarea.displayName = "Textarea"
