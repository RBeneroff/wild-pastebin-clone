import * as React from "react";
import { cn } from "../../lib/utils";

const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
  const variants = {
    default: "bg-[#1E293B] text-[#bfdbfe] hover:bg-[#1E293B]/90",
    outline: "border border-[#1E293B] bg-white hover:bg-[#9badbe]/20",
    ghost: "hover:bg-[#9badbe]/20",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-4",
    lg: "h-11 px-8",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E293B] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };