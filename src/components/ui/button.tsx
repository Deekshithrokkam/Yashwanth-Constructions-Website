import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gold-400 text-navy-950 hover:bg-gold-300 shadow-[0_8px_24px_-8px_rgba(212,162,76,0.6)] hover:shadow-[0_12px_32px_-8px_rgba(212,162,76,0.75)] hover:-translate-y-0.5",
        outline:
          "border border-foreground/20 bg-transparent text-foreground hover:bg-foreground/5 hover:border-foreground/40",
        ghost: "bg-transparent text-foreground hover:bg-foreground/5",
        secondary:
          "bg-steel-600 text-white hover:bg-steel-500 shadow-[0_8px_24px_-8px_rgba(59,111,168,0.5)] hover:-translate-y-0.5",
        link: "text-gold-500 underline-offset-4 hover:underline",
        whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebd5a]",
      },
      size: {
        default: "min-h-12 px-7 py-2.5",
        sm: "min-h-9 px-4 py-1.5 text-xs",
        lg: "min-h-14 px-9 py-3 text-base",
        icon: "h-11 w-11 rounded-full",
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
