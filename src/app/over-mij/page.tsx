/**
 * @file page.tsx
 * @description 'Over Mij' profielpagina met bio, tijdlijn, vaardigheidsbalken en ProfilePage JSON-LD.
 * 
 * @layer Application Page / Over Mij
 * @architecture Server Component met Schema.org `ProfilePage` JSON-LD schema.
 */

import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Code,
  Briefcase,
  GraduationCap,
  Layers,
  CheckCircle,
  ExternalLink,
  Laptop,
  Palette,
} from "lucide-react";
import SkillBars from "@/components/SkillBars";
import PrintCvButton from "@/components/PrintCvButton";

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

interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  type: "ervaring" | "opleiding";
  tags?: string[];
}

export default function OverMijPage() {
  const timeline: TimelineItem[] = [
    {
      period: "2024 – Heden",
      title: "Zelfstandig Fullstack & AI Developer",
      organization: "Zelfstandig / Eigen Projecten",
      location: "Den Haag",
      description:
        "Voor mezelf bezig met het ontwikkelen van fullstack webapplicaties en andere AI-ontwikkelingen, zoals AI-automatisering. Mijn kennis uitgebreid door aan de slag te gaan met verschillende AI-modellen en IDE's.",
      type: "ervaring",
      tags: ["Next.js", "React + Vite", "TypeScript", "Tailwind CSS", "Prisma", "Supabase", "Firebase", "PostgreSQL", "Gemini", "Claude", "n8n", "Docker"],
    },
    {
      period: "mrt. 2022 – Heden · 4 jr 9 mnd",
      title: "Front-endontwikkelaar",
      organization: "PixelPerfect · Parttime",
      location: "Den Haag",
      description:
        "Ontwerpen en realiseren van gebruiksvriendelijke en geavanceerde gebruikersinterfaces met HTML, SCSS, JavaScript, C#, Umbraco en Figma.",
      type: "ervaring",
      tags: ["HTML", "SCSS", "JavaScript", "C#", "Umbraco", "Figma", "Azure DevOps", "Teamwork"],
    },
    {
      period: "2020 – 2022",
      title: "Traineeship Front-end Development",
      organization: "PixelPerfect",
      location: "Opleiding",
      description:
        "Vanaf scratch front-end code leren opbouwen met HTML, CSS en JavaScript. Hier het fundament gelegd voor het schrijven, onderhouden en schaalbaar maken van code, component-based development, responsiveness, testen en klantinteracties via documentatie en trainingen.",
      type: "opleiding",
      tags: ["HTML", "CSS", "JavaScript", "Component-based development", "Responsiveness", "Testen"],
    },
    {
      period: "jan. 2013 – aug. 2016",
      title: "Freelance — Zelfstandig Eigenaar",
      organization: "Infinity Marketing",
      location: "Nederland",
      description:
        "Zelfstandig ondernemer verantwoordelijk voor klantprojecten, digitale strategie en projectmanagement.",
      type: "ervaring",
      tags: ["Projectmanagement"],
    },
    {
      period: "2016 – 2018",
      title: "HBO ICT",
      organization: "De Haagse Hogeschool",
      location: "Den Haag",
      description:
        "Hogere beroepsopleiding Informatie- en Communicatietechnologie met focus op softwareontwikkeling en digitale systemen.",
      type: "opleiding",
    },
    {
      period: "okt. 2012 – aug. 2015",
      title: "Restaurantmanager",
      organization: "Natuurlijk015",
      location: "Zuid-Holland, Nederland",
      description:
        "Verantwoordelijk voor algemene leiding, samenwerking binnen het team en de organisatie en aansturing van evenementen.",
      type: "ervaring",
      tags: ["Teamwork", "Evenementmanagement"],
    },
    {
      period: "2002 – 2009",
      title: "VWO",
      organization: "Voorbereidend Wetenschappelijk Onderwijs",
      description: "",
      type: "opleiding",
    },
  ];

  const skills = [
    { name: "HTML5 & Semantic Markup", level: 5, percentage: 100, class: "bg-[#8BA0A0] dark:bg-cyan-500" },
    { name: "CSS3 / SCSS / Tailwind CSS", level: 5, percentage: 100, class: "bg-[#8BA0A0] dark:bg-cyan-500" },
    { name: "JavaScript / TypeScript", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
    { name: "React / Next.js", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
    { name: "Agentische AI-ontwikkeling", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
    { name: "Prisma ORM & PostgreSQL", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
    { name: "UI/UX Design & Prototyping (Figma)", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
    { name: "Software Project Management & Azure DevOps", level: 4, percentage: 80, class: "bg-[#A0B1B1] dark:bg-cyan-700" },
  ];

  const tools = [
    "Next.js",
    "React",
    "React + Vite",
    "TypeScript",
    "Tailwind CSS",
    "HTML",
    "SCSS / SASS",
    "JavaScript",
    "C#",
    "Umbraco",
    "Prisma",
    "Supabase",
    "Firebase",
    "PostgreSQL",
    "Gemini",
    "Claude",
    "n8n",
    "Docker",
    "Agentische AI-ontwikkeling",
    "Azure DevOps",
    "Figma",
    "Git & GitHub",
    "Node.js",
    "REST APIs",
    "Component-based development",
    "Responsiveness",
    "Testen",
    "Teamwork",
    "Projectmanagement",
    "Evenementmanagement",
    "Software Project Management",
  ];

  return (
    <div className="w-full min-h-[100dvh] py-10 px-6 sm:px-10 lg:px-16 flex flex-col items-center">
      {/* Schema.org ProfilePage gestructureerde data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

      {/* Paginatitel & Korte Introductie */}
      <div className="w-full max-w-4xl text-center mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-[#287094] dark:text-cyan-400 tracking-tight mb-4">
          Over Mij
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-[#3D3D3D] dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Gedreven Frontend Developer en Designer met een passie voor intuïtieve interfaces, moderne webarchitectuur en doordacht visueel design.
        </p>
      </div>

      <div className="w-full max-w-5xl space-y-12 sm:space-y-16 mb-20">
        {/* Introductie & Profiel Kaart */}
        <div className="bg-white dark:bg-[#11161d] rounded-2xl p-8 sm:p-10 shadow-sm border border-[#D3DCE1] dark:border-slate-800 flex flex-col md:flex-row gap-8 items-center md:items-start transition-colors">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#287094]/10 dark:bg-cyan-500/10 border-2 border-[#287094] dark:border-cyan-500 flex items-center justify-center flex-shrink-0 text-[#287094] dark:text-cyan-400">
            <Laptop className="w-16 h-16" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
                Zeno Hirschfeld
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#23617F] dark:text-cyan-300/90 mt-1">
                Front-endontwikkelaar bij PixelPerfect · Agentische AI-ontwikkeling · Prisma ORM · Tailwind CSS
              </p>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Ik heb vier jaar als front-endontwikkelaar bij PixelPerfect gewerkt, nadat ik daar eerst een eenjarig traineeship had afgerond. In die periode heb ik geleerd om vanaf scratch code op te bouwen, herbruikbare componenten en eigen libraries te creëren, en in teamverband te werken via Azure. Daarnaast bouwde ik UI-designs uit in Figma, schreef ik technische documentatie en gaf ik trainingen bij klanten over het gebruik van hun applicatie.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              De laatste twee jaar heb ik mezelf verder ontwikkeld in het bouwen van complete full-stack webapplicaties en slimme oplossingen met behulp van AI en verschillende taalmodellen. Zo combineer ik mijn sterke front-endfundament met moderne technologieën en AI-automatisering om snel schaalbare, responsieve en intuïtieve producten neer te zetten.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#287094]/10 dark:bg-cyan-500/15 text-[#287094] dark:text-cyan-300">
                <CheckCircle className="w-3.5 h-3.5" /> Front-endontwikkelaar
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#287094]/10 dark:bg-cyan-500/15 text-[#287094] dark:text-cyan-300">
                <Code className="w-3.5 h-3.5" /> Snelle full-stack MVP&apos;s
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#8BA0A0]/20 dark:bg-slate-800 text-[#23617F] dark:text-cyan-400">
                <Palette className="w-3.5 h-3.5" /> UI/UX
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Briefcase className="w-3.5 h-3.5" /> Den Haag
              </span>
              <PrintCvButton />
            </div>
          </div>
        </div>

        {/* Highlights / Kerncijfers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#11161d] rounded-2xl p-5 border border-[#D3DCE1] dark:border-slate-800 shadow-sm text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-[#287094] dark:text-cyan-400">
              6+ jaar
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Frontend &amp; UI/UX ervaring
            </div>
          </div>
          <div className="bg-white dark:bg-[#11161d] rounded-2xl p-5 border border-[#D3DCE1] dark:border-slate-800 shadow-sm text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-[#287094] dark:text-cyan-400">
              8+ projecten
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Portalen, backoffice &amp; prototypes
            </div>
          </div>
          <div className="bg-white dark:bg-[#11161d] rounded-2xl p-5 border border-[#D3DCE1] dark:border-slate-800 shadow-sm text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-[#287094] dark:text-cyan-400">
              Fullstack &amp; AI
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Snelle MVP&apos;s met Next.js &amp; AI
            </div>
          </div>
        </div>

        {/* Visuele Tijdlijn: Ervaring & Opleiding */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
              Ervaring &amp; Opleiding
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Een chronologisch overzicht van mijn werkervaring en opleidingen
            </p>
          </div>

          <div className="relative ml-4 sm:ml-0">
            {/* Verticale tijdlijn-as (mobiel links, desktop midden) */}
            <div
              aria-hidden="true"
              className="absolute left-0 sm:left-1/2 top-2 bottom-2 w-0.5 sm:-translate-x-1/2 bg-gradient-to-b from-[#287094] via-[#8BA0A0] to-[#D3DCE1] dark:from-cyan-500 dark:via-cyan-700 dark:to-slate-800"
            />

            <div className="space-y-10 sm:space-y-12">
              {timeline.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isEducation = item.type === "opleiding";

                return (
                  <div
                    key={`${item.period}-${item.title}`}
                    className="relative flex flex-col sm:flex-row items-start group"
                  >
                    {/* Node op de tijdlijn */}
                    <div
                      className={`absolute -left-4 sm:left-1/2 sm:-translate-x-1/2 top-5 w-8 h-8 rounded-full text-white flex items-center justify-center shadow-md border-4 border-white dark:border-[#0c1015] z-10 transition-transform duration-200 group-hover:scale-110 ${
                        isEducation
                          ? "bg-[#8BA0A0] dark:bg-cyan-700"
                          : "bg-[#287094] dark:bg-cyan-500"
                      }`}
                    >
                      {isEducation ? (
                        <GraduationCap className="w-3.5 h-3.5" />
                      ) : (
                        <Briefcase className="w-3.5 h-3.5" />
                      )}
                    </div>

                    {/* Linker kolom (desktop) */}
                    <div
                      className={`w-full sm:w-1/2 pl-8 sm:pl-0 ${
                        isLeft ? "sm:pr-10" : "hidden sm:block sm:pr-10"
                      }`}
                    >
                      {isLeft && (
                        <div className="bg-white dark:bg-[#11161d] rounded-2xl p-6 shadow-sm border border-[#D3DCE1] dark:border-slate-800 hover:border-[#287094]/50 dark:hover:border-cyan-500/40 transition-all sm:text-right">
                          <div className="flex flex-wrap items-center gap-2 sm:justify-end mb-2">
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
                          <p className="text-slate-600 dark:text-slate-300 text-sm mt-3 leading-relaxed">
                            {item.description}
                          </p>
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 sm:justify-end mt-4">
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
                        </div>
                      )}
                    </div>

                    {/* Rechter kolom (desktop) */}
                    <div
                      className={`w-full sm:w-1/2 pl-8 sm:pl-10 ${
                        !isLeft ? "" : "hidden sm:block"
                      }`}
                    >
                      {!isLeft && (
                        <div className="bg-white dark:bg-[#11161d] rounded-2xl p-6 shadow-sm border border-[#D3DCE1] dark:border-slate-800 hover:border-[#287094]/50 dark:hover:border-cyan-500/40 transition-all">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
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
                          <p className="text-slate-600 dark:text-slate-300 text-sm mt-3 leading-relaxed">
                            {item.description}
                          </p>
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-4">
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
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vaardigheden met geanimeerde voortgangsbalken */}
        <SkillBars skills={skills} />

        {/* Technologieën & Tools Grid */}
        <div className="bg-white dark:bg-[#11161d] rounded-2xl p-8 sm:p-10 shadow-sm border border-[#D3DCE1] dark:border-slate-800 transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-6 h-6 text-[#287094] dark:text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#287094] dark:text-cyan-400">
              Technologieën &amp; Tools
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {tools.map((tool, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-[#f6f6f6] dark:bg-slate-800 hover:bg-[#287094]/10 dark:hover:bg-cyan-500/10 text-[#3D3D3D] dark:text-slate-200 hover:text-[#287094] dark:hover:text-cyan-400 border border-[#D3DCE1] dark:border-slate-700/60 text-sm font-semibold transition-colors shadow-2xs"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Call to action naar de contactpagina */}
        <div className="text-center bg-gradient-to-r from-[#287094] to-[#23617F] dark:from-[#1b4e67] dark:to-[#16384a] rounded-2xl p-8 sm:p-12 text-white shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-3">
            Samenwerken aan een volgend project?
          </h3>
          <p className="text-slate-200 max-w-xl mx-auto mb-6 text-sm sm:text-base">
            Ik ben altijd geïnteresseerd in nieuwe uitdagingen, innovatieve webprojecten en inspirerende samenwerkingen.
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
