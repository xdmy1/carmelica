import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-12 w-full rounded-2xl border-2 border-blush-200 bg-white/80 px-5 text-base text-rose-ink placeholder:text-rose-ink-soft/60 outline-none transition-all focus:border-blush-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,109,163,0.18)]",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
