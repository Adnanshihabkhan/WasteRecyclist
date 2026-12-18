import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[3px] text-sm font-sans font-medium tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-brand-green-700 text-white hover:bg-brand-green-800",
        terracotta: "bg-brand-yellow-400 text-brand-green-950 font-semibold hover:bg-brand-yellow-300",
        outline:
          "border border-brand-green-700 text-brand-green-800 bg-transparent hover:bg-brand-green-700 hover:text-white",
        outlineLight:
          "border border-brand-yellow-300/80 text-brand-yellow-300 bg-transparent hover:bg-brand-yellow-400 hover:text-brand-green-950",
        outlineCharcoal:
          "border border-rule text-charcoal bg-paper-light hover:border-brand-green-600 hover:text-brand-green-800",
        ghost: "text-charcoal hover:text-brand-green-800 hover:bg-paper-dark/60",
        link: "text-brand-green-700 underline underline-offset-4 hover:text-brand-green-900 p-0 h-auto",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
