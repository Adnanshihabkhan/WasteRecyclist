import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-brand-green-600 text-white shadow hover:bg-brand-green-700",
        secondary:
          "border-transparent bg-brand-green-100 text-brand-green-800 hover:bg-brand-green-200",
        yellow:
          "border-transparent bg-brand-yellow-400 text-brand-green-950 font-bold hover:bg-brand-yellow-300",
        yellowSubtle:
          "border border-brand-yellow-400/50 bg-brand-yellow-100 text-brand-yellow-900",
        outline:
          "border border-slate-200 text-slate-700 bg-white hover:bg-slate-50",
        greenOutline:
          "border border-brand-green-600/40 text-brand-green-700 bg-brand-green-50/50",
        destructive:
          "border-transparent bg-red-100 text-red-800 hover:bg-red-200",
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
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

