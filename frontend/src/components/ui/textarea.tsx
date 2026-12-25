import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "outline" | "underlined";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ variant = "default", className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex h-20 w-full rounded-md border border-input bg-background p-2 text-sm shadow-sm resize-y transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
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
Textarea.displayName = "Textarea";
