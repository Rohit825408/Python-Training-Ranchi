import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "outline" | "underlined";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ variant = "default", className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background p-2 text-sm shadow-sm transition-colors file:border-none file:bg-transparent file:text-sm file:placeholder-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          variant === "outline"
            ? "border-2 border-input bg-transparent"
            : variant === "underlined"
              ? "border-b-2 border-b border-b-input placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              : "",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
