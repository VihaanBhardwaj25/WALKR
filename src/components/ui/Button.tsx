import { cn } from "@/lib/cn";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "glass" | "ghost" | "danger" | "ink";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none transition-[transform,background-color,box-shadow,opacity] duration-200 ease-[var(--ease-spring)] active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none [&>svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-collar text-collar-ink shadow-[0_10px_30px_-10px_var(--collar)] hover:shadow-[0_14px_36px_-10px_var(--collar)] hover:brightness-110",
  glass: "glass text-ink hover:bg-[var(--glass-strong)]",
  ghost: "text-ink hover:bg-[var(--line)]",
  danger: "bg-sos text-white shadow-[0_10px_30px_-12px_var(--sos)] hover:brightness-110",
  ink: "bg-ink text-ground hover:opacity-90",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[15px] rounded-[var(--radius-chip)]",
  md: "h-12 px-5 text-[16px] rounded-full",
  lg: "h-14 px-7 text-[17px] rounded-full",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}
