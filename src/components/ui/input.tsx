import * as React from "react";
import { cn } from "@/lib/utils";
import { useCursorHoverProps } from "@/hooks/useCursor";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  const cursorHover = useCursorHoverProps();
  return (
    <input
      {...cursorHover("text")}
      type={type}
      className={cn(
        "flex h-10 w-full rounded-lg border border-light-surface dark:border-gray-700 bg-white/60 dark:bg-dark-bg/60 px-4 py-2 text-sm font-body text-light-text dark:text-gray-200 placeholder:text-light-text/30 dark:placeholder:text-gray-400/40 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 dark:focus-visible:ring-dark-primary/40 focus-visible:border-light-primary dark:focus-visible:border-dark-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
