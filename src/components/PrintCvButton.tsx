"use client";

import React from "react";
import { Download } from "lucide-react";

export default function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#287094] hover:bg-[#23617F] dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 print:hidden"
    >
      <Download className="w-4 h-4" />
      <span>Download / Print CV</span>
    </button>
  );
}
