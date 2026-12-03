import React from "react";
import { HighlightItem } from "@/types/profile";
import { Card } from "@/components/ui/Card";

export interface ProfileHighlightsProps {
  items: HighlightItem[];
}

export function ProfileHighlights({ items }: ProfileHighlightsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.label} className="p-5 text-center">
          <div className="text-2xl sm:text-3xl font-black font-heading text-[#287094] dark:text-cyan-400">
            {item.value}
          </div>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            {item.label}
          </div>
        </Card>
      ))}
    </div>
  );
}
