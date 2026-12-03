import { HighlightItem, SkillItem, TimelineItem } from "@/types/profile";

export const timelineItems: TimelineItem[] = [
  {
    period: "2024 – Heden",
    title: "Zelfstandig Fullstack & AI Developer",
    organization: "Zelfstandig / Eigen Projecten",
    location: "Den Haag",
    description:
      "Voor mezelf bezig met het ontwikkelen van fullstack webapplicaties en andere AI-ontwikkelingen, zoals AI-automatisering. Mijn kennis uitgebreid door aan de slag te gaan met verschillende AI-modellen en IDE's.",
    type: "ervaring",
    tags: [
      "Next.js",
      "React + Vite",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Supabase",
      "Firebase",
      "PostgreSQL",
      "Gemini",
      "Claude",
      "n8n",
      "Docker",
    ],
  },
  {
    period: "mrt. 2020 – mrt. 2024",
    title: "Front-endontwikkelaar",
    organization: "PixelPerfect · Parttime",
    location: "Den Haag",
    description:
      "Ontwerpen en realiseren van gebruiksvriendelijke en geavanceerde gebruikersinterfaces met HTML, SCSS, JavaScript, C#, Umbraco en Figma.",
    type: "ervaring",
    tags: ["HTML", "SCSS", "JavaScript", "C#", "Umbraco", "Figma", "Azure DevOps", "Teamwork"],
  },
  {
    period: "2018 – 2020",
    title: "Traineeship Front-end Development",
    organization: "PixelPerfect",
    location: "Opleiding",
    description:
      "Vanaf scratch front-end code leren opbouwen met HTML, CSS en JavaScript. Hier het fundament gelegd voor het schrijven, onderhouden en schaalbaar maken van code, component-based development, responsiveness, testen en klantinteracties via documentatie en trainingen.",
    type: "opleiding",
    tags: ["HTML", "CSS", "JavaScript", "Component-based development", "Responsiveness", "Testen"],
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

export const skillItems: SkillItem[] = [
  { name: "HTML5 & Semantic Markup", level: 5, percentage: 100, class: "bg-[#8BA0A0] dark:bg-cyan-500" },
  { name: "CSS3 / SCSS / Tailwind CSS", level: 5, percentage: 100, class: "bg-[#8BA0A0] dark:bg-cyan-500" },
  { name: "JavaScript / TypeScript", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
  { name: "React / Next.js", level: 3, percentage: 60, class: "bg-[#A0B1B1] dark:bg-cyan-700" },
  { name: "Agentische AI-ontwikkeling", level: 4, percentage: 80, class: "bg-[#96A9A9] dark:bg-cyan-600" },
  { name: "Prisma ORM & PostgreSQL", level: 2, percentage: 40, class: "bg-[#A0B1B1] dark:bg-cyan-700" },
  { name: "UI/UX Design & Prototyping (Figma)", level: 3, percentage: 60, class: "bg-[#A0B1B1] dark:bg-cyan-700" },
  { name: "Software Project Management & Azure DevOps", level: 4, percentage: 80, class: "bg-[#A0B1B1] dark:bg-cyan-700" },
];

export const highlightItems: HighlightItem[] = [
  { value: "6+ jaar", label: "Frontend & UI/UX ervaring" },
  { value: "8+ projecten", label: "Portalen, backoffice & prototypes" },
  { value: "Fullstack & AI", label: "Snelle MVP's met Next.js & AI" },
];

export const toolItems: string[] = [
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
