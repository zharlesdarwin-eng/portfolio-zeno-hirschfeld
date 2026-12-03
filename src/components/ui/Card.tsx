import React from "react";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-[#11161d] rounded-2xl border border-[#D3DCE1] dark:border-slate-800 shadow-sm transition-colors ${className}`}
    >
      {children}
    </div>
  );
}
