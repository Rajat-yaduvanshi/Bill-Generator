import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-primary text-white shadow-sm hover:shadow-md hover:bg-primary/95",
  secondary:
    "border border-border bg-white text-foreground shadow-sm hover:border-primary/25 hover:shadow-md",
  ghost: "text-primary hover:bg-primary/5",
} as const;

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button type="button" className={cn(base, "px-5 py-2.5", variants[variant], className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ className, variant = "primary", prefetch = true, ...props }: ButtonLinkProps) {
  return (
    <Link prefetch={prefetch} className={cn(base, "px-5 py-2.5", variants[variant], className)} {...props} />
  );
}
