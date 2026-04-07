import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  ref?: React.Ref<HTMLButtonElement>;
}

function Button({ className, variant = "default", ref, ...props }: ButtonProps) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-md px-6 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-main disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-[var(--color-brand-main)] text-white hover:bg-[var(--color-brand-hover)] border border-transparent shadow-sm": variant === "default",
          "bg-white text-[var(--color-brand-main)] border border-[var(--color-brand-main)] hover:bg-gray-50": variant === "outline",
          "bg-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-100": variant === "ghost"
        },
        className
      )}
      {...props}
    />
  )
}
Button.displayName = "Button"

export { Button }
