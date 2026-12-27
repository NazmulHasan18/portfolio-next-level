import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-semibold font-body transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-light-primary dark:bg-dark-primary text-white dark:text-dark-bg shadow hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover",
        secondary:
          "border-transparent bg-light-surface dark:bg-dark-surface text-light-text dark:text-gray-200 hover:bg-light-surface/80 dark:hover:bg-gray-700",
        destructive:
          "border-transparent bg-red-500 text-white shadow hover:bg-red-600",
        outline:
          "border-light-surface dark:border-gray-700 text-light-text dark:text-gray-200",
        primary:
          "border-transparent bg-light-primary/10 dark:bg-dark-primary/10 text-light-primary dark:text-dark-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
