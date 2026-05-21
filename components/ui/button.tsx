import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#1E3A5F] text-white hover:bg-[#162d4a] shadow-md",
        accent: "bg-[#F97316] text-white hover:bg-[#ea580c] shadow-md",
        outline:
          "border-2 border-[#1E3A5F] bg-transparent text-[#1E3A5F] hover:bg-[#1E3A5F]/5",
        ghost: "hover:bg-[#1E3A5F]/10 text-[#1E3A5F]",
        whatsapp: "bg-[#16A34A] text-white hover:bg-[#15803d] shadow-md",
      },
      size: {
        default: "min-h-11 px-6 py-2.5",
        sm: "min-h-10 rounded-lg px-4 text-xs",
        lg: "min-h-12 rounded-2xl px-8 text-base",
        icon: "h-11 w-11 min-h-11 min-w-11",
        compact: "min-h-9 rounded-lg px-3.5 py-1.5 text-xs",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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
