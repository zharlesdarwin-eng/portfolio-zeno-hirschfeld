/**
 * @file page.tsx
 * @description 'Over Mij' profielpagina met bio, tijdlijn, vaardigheidsbalken en ProfilePage JSON-LD.
 *
 * @layer Application Page / Over Mij
 * @architecture Dunne Server Component die data uit `@/data/profile` en feature-componenten orkestreert.
 */

import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Code,
  Briefcase,
  Layers,
  CheckCircle,
  ExternalLink,
  Laptop,
  Palette,
} from "lucide-react";
import SkillBars from "@/components/SkillBars";
import PrintCvButton from "@/components/PrintCvButton";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Timeline } from "@/components/features/Timeline";
import { ProfileHighlights } from "@/components/features/ProfileHighlights";
import {
  highlightItems,
  skillItems,
  timelineItems,
  toolItems,
} from "@/data/profile";

const SITE_URL = "https://portfolio-zeno-hirschfeld.vercel.app";

export const metadata: Metadata = {
  title: "Over Mij",
  description:
    "Ervaring, vaardigheden en achtergrond van Zeno Hirschfeld — Frontend Developer en UI/UX Designer uit Den Haag. Gespecialiseerd in Next.js, React, TypeScript en backoffice architecturen.",
  alternates: {
    canonical: "/over-mij",
  },
  openGraph: {
    title: "Over Mij | Zeno Hirschfeld",
    description:
      "Achtergrond, vaardigheden en werkervaring van Frontend Specialist Zeno Hirschfeld uit Den Haag.",
    url: `${SITE_URL}/over-mij`,
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Zeno Hirschfeld",
    jobTitle: "Frontend Developer & UI/UX Designer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Den Haag",
      addressCountry: "NL",
    },
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL",
      "Agentische AI-ontwikkeling",
      "UI/UX Design",
      "Azure DevOps",
      "Software Project Management",
    ],
  },
};

export default function OverMijPage() {
  return (
    <div className="w-full min-h-[100dvh] py-10 px-6 sm:px-10 lg:px-16 flex flex-col items-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

      <div className="w-full max-w-4xl text-center mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-[#287094] dark:text-cyan-400 tracking-tight mb-4">
          Over Mij
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-[#3D3D3D] dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Gedreven frontend developer en designer met een passie voor intuïtieve interfaces, moderne webarchitectuur en doordacht visueel design.
        </p>
      </div>

      <div className="w-full max-w-5xl space-y-12 sm:space-y-16 mb-20">
        <Card className="p-8 sm:p-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#287094]/10 dark:bg-cyan-500/10 border-2 border-[#287094] dark:border-cyan-500 flex items-center justify-center flex-shrink-0 text-[#287094] dark:text-cyan-400">
            <Laptop className="w-16 h-16" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
                Zeno Hirschfeld
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#23617F] dark:text-cyan-300/90 mt-1">
                Front-endontwikkelaar bij PixelPerfect · Agentische AI-ontwikkeling · Supabase · Tailwind CSS
              </p>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Ik heb vier jaar als front-endontwikkelaar bij PixelPerfect gewerkt, nadat ik daar eerst een eenjarig traineeship had afgerond. In die periode heb ik geleerd om vanaf scratch code op te bouwen, herbruikbare componenten en eigen libraries te creëren. Uiteraard werd er gewerkt in teamverband met Azure. Daarnaast schetste ik wireframes met Balsamiq om de requirements van klant goed in kaart te brengen. Vervolgens bouwde ik UI-designs uit in Figma. Ook de nazorg verzorgde ik door middel van het schrijven van de technische documentatie en gaf ik trainingen bij klanten over het gebruik van hun applicatie.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              De laatste twee jaar heb ik mezelf verder ontwikkeld in het bouwen van complete full-stack webapplicaties en slimme oplossingen met behulp van AI en verschillende modellen. Zo combineer ik mijn sterke front-end fundament met moderne technologieën en AI-automatisering om snel schaalbare, responsieve en intuïtieve webapplicaties neer te zetten.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <Badge variant="primary">
                <CheckCircle className="w-3.5 h-3.5" /> Front-endontwikkelaar
              </Badge>
              <Badge variant="primary">
                <Code className="w-3.5 h-3.5" /> Snelle full-stack MVP&apos;s
              </Badge>
              <Badge variant="secondary">
                <Palette className="w-3.5 h-3.5" /> UI/UX
              </Badge>
              <Badge variant="neutral">
                <Briefcase className="w-3.5 h-3.5" /> Utrecht
              </Badge>
              <PrintCvButton />
            </div>
          </div>
        </Card>

        <ProfileHighlights items={highlightItems} />

        <div>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
              Ervaring &amp; Opleiding
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Een chronologisch overzicht van mijn werkervaring en opleidingen
            </p>
          </div>
          <Timeline items={timelineItems} />
        </div>

        <SkillBars skills={skillItems} />

        <Card className="p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-6 h-6 text-[#287094] dark:text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
              Technologieën &amp; Tools
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {toolItems.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-xl bg-[#f6f6f6] dark:bg-slate-800 hover:bg-[#287094]/10 dark:hover:bg-cyan-500/10 text-[#3D3D3D] dark:text-slate-200 hover:text-[#287094] dark:hover:text-cyan-400 border border-[#D3DCE1] dark:border-slate-700/60 text-sm font-semibold transition-colors shadow-2xs"
              >
                {tool}
              </span>
            ))}
          </div>
        </Card>

        <div className="text-center bg-gradient-to-r from-[#287094] to-[#23617F] dark:from-[#1b4e67] dark:to-[#16384a] rounded-2xl p-8 sm:p-12 text-white shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-3">
            Zin om samen iets moois te bouwen?
          </h3>
          <p className="text-slate-200 max-w-xl mx-auto mb-6 text-sm sm:text-base">
            Zoek je iemand voor een nieuw webproject, een strakke interface of een snel werkend MVP? Stuur me gerust een berichtje.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-[#287094] font-bold hover:bg-slate-100 active:scale-95 transition-all shadow-md"
          >
            <span>Neem direct contact op</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
