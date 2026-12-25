import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = "default", size = "default", asChild = false, children, ...props },
    ref
  ) {
    const classes = cn(
      "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
      variant === "default"
        ? "bg-primary text-primary-foreground hover:bg-primary/90"
        : variant === "outline"
          ? "border border-input bg-background hover:bg-accent hover:text-primary-foreground"
          : "bg-transparent hover:bg-accent",
      size === "sm" ? "h-9 py-1 px-3" : size === "lg" ? "h-10 py-2 px-8" : "h-10 py-2 px-4",
      className
    );

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<React.HTMLAttributes<HTMLElement>>;
      return React.cloneElement(child, {
        className: cn(classes, child.props.className),
      });
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
