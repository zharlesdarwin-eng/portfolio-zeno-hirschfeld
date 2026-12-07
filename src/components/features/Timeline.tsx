import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { TimelineItem } from "@/types/profile";
import { Card } from "@/components/ui/Card";

interface TimelineCardProps {
  item: TimelineItem;
  alignRight?: boolean;
}

function TimelineCard({ item, alignRight = false }: TimelineCardProps) {
  const isEducation = item.type === "opleiding";

  return (
    <Card className={`p-6 hover:border-[#287094]/50 dark:hover:border-cyan-500/40 ${alignRight ? "sm:text-right" : ""}`}>
      <div className={`flex flex-wrap items-center gap-2 mb-2 ${alignRight ? "sm:justify-end" : ""}`}>
        <span
          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
            isEducation
              ? "bg-[#8BA0A0]/20 text-[#23617F] dark:bg-cyan-950 dark:text-cyan-300"
              : "bg-[#287094]/10 text-[#287094] dark:bg-cyan-500/15 dark:text-cyan-300"
          }`}
        >
          {isEducation ? "Opleiding" : "Ervaring"}
        </span>
        <span className="text-xs font-bold text-[#287094] dark:text-cyan-400 uppercase tracking-wider">
          {item.period}
        </span>
      </div>

      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#3D3D3D] dark:text-white">
        {item.title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
        {item.organization}
        {item.location ? ` · ${item.location}` : ""}
      </p>

      {item.description && (
        <p className="text-slate-600 dark:text-slate-300 text-sm mt-3 leading-relaxed">
          {item.description}
        </p>
      )}

      {item.tags && item.tags.length > 0 && (
        <div className={`flex flex-wrap gap-1.5 mt-4 ${alignRight ? "sm:justify-end" : ""}`}>
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#f6f6f6] dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-[#D3DCE1]/70 dark:border-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}

export interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative ml-4 sm:ml-0">
      <div
        aria-hidden="true"
        className="absolute left-0 sm:left-1/2 top-2 bottom-2 w-0.5 sm:-translate-x-1/2 bg-gradient-to-b from-[#287094] via-[#8BA0A0] to-[#D3DCE1] dark:from-cyan-500 dark:via-cyan-700 dark:to-slate-800"
      />

      <div className="space-y-10 sm:space-y-0">
        {items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          const isEducation = item.type === "opleiding";

          return (
            <div
              key={`${item.period}-${item.title}`}
              className={`relative flex flex-col sm:flex-row items-start group pointer-events-none ${
                idx > 0 ? "sm:-mt-28" : ""
              }`}
            >
              <div
                className={`absolute -left-4 sm:left-1/2 sm:-translate-x-1/2 top-5 w-8 h-8 rounded-full text-white flex items-center justify-center shadow-md border-4 border-white dark:border-[#0c1015] z-10 transition-transform duration-200 group-hover:scale-110 ${
                  isEducation ? "bg-[#8BA0A0] dark:bg-cyan-700" : "bg-[#287094] dark:bg-cyan-500"
                }`}
              >
                {isEducation ? <GraduationCap className="w-3.5 h-3.5" /> : <Briefcase className="w-3.5 h-3.5" />}
              </div>

              <div className={`w-full sm:w-1/2 pl-8 sm:pl-0 pointer-events-auto ${isLeft ? "sm:pr-10" : "hidden sm:block sm:pr-10 sm:pointer-events-none"}`}>
                {isLeft && <TimelineCard item={item} alignRight />}
              </div>

              <div className={`w-full sm:w-1/2 pl-8 sm:pl-10 pointer-events-auto ${!isLeft ? "" : "hidden sm:block sm:pointer-events-none"}`}>
                {!isLeft && <TimelineCard item={item} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
