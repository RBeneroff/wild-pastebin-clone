import * as React from "react";
import { cn } from "../../lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full border border-[#9badbe] bg-white px-4 py-2 text-sm placeholder:text-[#9badbe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bfdbfe] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };