import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "neutral";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  primary:
    "bg-[#287094]/10 dark:bg-cyan-500/15 text-[#287094] dark:text-cyan-300",
  secondary:
    "bg-[#8BA0A0]/20 dark:bg-slate-800 text-[#23617F] dark:text-cyan-400",
  neutral:
    "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
};

export function Badge({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
