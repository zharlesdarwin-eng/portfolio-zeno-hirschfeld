"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Home,
  User,
  Mail,
  FolderKanban,
  Copy,
  SunMoon,
  ExternalLink,
  CornerDownLeft,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";
import { useToast } from "@/components/Toast";

interface CommandItem {
  id: string;
  group: "Navigatie" | "Projecten" | "Acties";
  title: string;
  subtitle?: string;
  keywords?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { showToast } = useToast();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigatie",
        title: "Portfolio",
        subtitle: "Overzicht van alle projecten",
        icon: <Home className="w-4 h-4" />,
        onSelect: () => router.push("/"),
      },
      {
        id: "nav-about",
        group: "Navigatie",
        title: "Over Mij",
        subtitle: "Ervaring, tijdlijn & vaardigheden",
        icon: <User className="w-4 h-4" />,
        onSelect: () => router.push("/over-mij"),
      },
      {
        id: "nav-contact",
        group: "Navigatie",
        title: "Contact",
        subtitle: "Stuur een bericht of bekijk gegevens",
        icon: <Mail className="w-4 h-4" />,
        onSelect: () => router.push("/contact"),
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projecten",
      title: project.title,
      subtitle: `${project.client} · ${project.category}`,
      keywords: `${project.technologies.join(" ")} ${project.badgeTop} ${project.badgeBottom}`,
      icon: <FolderKanban className="w-4 h-4" />,
      onSelect: () => router.push(`/project-detail/${project.slug}`),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "Acties",
        title: "Kopieer e-mailadres",
        subtitle: "z.g.s.hirschfeld@outlook.com",
        icon: <Copy className="w-4 h-4" />,
        onSelect: () => {
          navigator.clipboard?.writeText("z.g.s.hirschfeld@outlook.com");
          showToast("E-mailadres gekopieerd naar klembord!", "success");
        },
      },
      {
        id: "act-theme",
        group: "Acties",
        title: "Wissel thema (Licht / Donker)",
        subtitle: `Huidig: ${resolvedTheme === "dark" ? "Donker" : "Licht"}`,
        icon: <SunMoon className="w-4 h-4" />,
        onSelect: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "act-linkedin",
        group: "Acties",
        title: "Open LinkedIn profiel",
        subtitle: "linkedin.com/in/zenohirschfeld",
        icon: <ExternalLink className="w-4 h-4" />,
        onSelect: () => window.open("https://www.linkedin.com/in/zenohirschfeld/", "_blank", "noopener,noreferrer"),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [resolvedTheme, router, setTheme, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const runItem = (item: CommandItem) => {
    setOpen(false);
    item.onSelect();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) runItem(chosen);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-slate-950/55 backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Snelle navigatie"
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#11161d] border border-[#D3DCE1] dark:border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D3DCE1] dark:border-slate-800">
          <Search className="w-4 h-4 text-[#287094] dark:text-cyan-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Zoek projecten, pagina's of acties..."
            className="w-full bg-transparent text-sm text-[#3D3D3D] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Sluit zoekvenster"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Geen resultaten gevonden voor &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isActive
                      ? "bg-[#287094]/10 dark:bg-cyan-500/15 text-[#287094] dark:text-cyan-300"
                      : "text-[#3D3D3D] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex-shrink-0 opacity-80">{item.icon}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.title}</div>
                      {item.subtitle && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {item.group}
                    </span>
                    {isActive && <CornerDownLeft className="w-3.5 h-3.5 opacity-70" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#D3DCE1] dark:border-slate-800 bg-[#f6f6f6] dark:bg-[#0c1015] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Gebruik ↑ ↓ om te navigeren, Enter om te openen</span>
          <span className="font-mono">Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
