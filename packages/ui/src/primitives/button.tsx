import * as React from "react";
import { cn } from "../lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "soft" | "outline";
};

export function Button({
  className,
  variant = "solid",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition";
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    solid: "bg-black text-white hover:opacity-90",
    soft: "bg-black/10 text-black hover:bg-black/15",
    outline: "border border-black/20 hover:bg-black/5",
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}
