/**
 * @file projects.ts
 * @description Centrale gegevensbron met alle 8 portfolio-projecten van Zeno Hirschfeld.
 * 
 * @layer Data
 * @architecture Statische datalaag (SSG-ready). Deze array voedt:
 *  - `/` (Home): Zowel de desktop `HorizontalGallery` als de mobiele `VerticalGallery`.
 *  - `/project-detail/[slug]`: Statische routegeneratie (`generateStaticParams`) en detailweergave.
 * 
 * @assets
 *  Alle afbeeldingen bevinden zich in `/public/images/projects/` en hebben een consistente
 *  hoge resolutie (oorspronkelijke verhouding 375:511 of retina 750:1022).
 */

import { Project } from "@/types/project";

/**
 * Complete collectie van gerealiseerde projecten en interactieve prototypes.
 * Gerangschikt in chronologische en thematische volgorde.
 */
export const projects: Project[] = [
  {
    slug: "b2b-klantenportaal",
    badgeTop: "B2B SAAS",
    badgeBottom: "KLANTENPORTAAL",
    title: "B2B SaaS klantenportaal",
    client: "Eigen project / B2B SaaS",
    category: "Fullstack & AI Webapplicatie",
    image: "/images/projects/b2b-klantenportaal-showcase.png",
    description:
      "Een B2B-klantenportaal waarin zakelijke klanten direct de voortgang van hun project, documenten, facturen en supporttickets op één plek bijhouden.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "AI"],
    year: "2026",
    githubUrl: "https://github.com/zharlesdarwin-eng/clientpulse-portal",
    features: [
      "Rolgebaseerde toegang (RBAC) voor beheerders en zakelijke klantaccounts",
      "Realtime statusoverzicht van lopende opdrachten, tickets en documenten",
      "Geautomatiseerde notificaties en slimme zoekfunctie",
      "Schaalbare fullstack architectuur met Next.js en PostgreSQL"
    ],
    caseStudy: {
      challenge:
        "Op basis van een zelfbedachte use case ontwierp en bouwde ik een overzichtelijk B2B SaaS klantenportaal om versnipperde e-mailcommunicatie rondom projectstatus, facturen en klantvragen te centraliseren.",
      approach:
        "Opgebouwd met Next.js, TypeScript, Tailwind CSS en PostgreSQL met strikte rolgebaseerde toegang (RBAC) voor zowel het interne team als externe zakelijke klanten.",
      result:
        "Eén centraal portaal waar klanten direct voortgang, milestones en documenten inzien zonder eindeloos heen-en-weer mailen."
    }
  },
  {
    slug: "ai-document-intake",
    badgeTop: "DOCUMENT &",
    badgeBottom: "INTAKE PLATFORM",
    title: "Document & Intake Platform",
    client: "Eigen project / AI Workflow",
    category: "Fullstack & AI Webapplicatie",
    image: "/images/projects/ai-document-intake-showcase.png",
    description:
      "Een slim intake- en documentplatform dat geüploade PDF's en formulieren automatisch uitleest met AI, samenvat met bronvermelding en doorzet naar je workflow.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Gemini", "Claude", "n8n"],
    year: "2026",
    githubUrl: "https://github.com/zharlesdarwin-eng/docubrief-ai",
    features: [
      "Automatische extractie en samenvatting van geüploade documenten via AI",
      "Gestructureerde intake-flow met directe validatie en datakoppeling",
      "Workflow-automatisering met n8n en webhook-integraties",
      "Veilige opslag en authenticatie via Supabase"
    ],
    caseStudy: {
      challenge:
        "Op basis van een zelfbedachte use case ontwierp en bouwde ik een overzichtelijke, gebruiksvriendelijke full-stack & AI-webapplicatie om het handmatig doorlezen en samenvatten van klantbriefings en offertes te automatiseren.",
      approach:
        "Gebouwd met Next.js, TypeScript en Supabase voor veilige documentopslag, gecombineerd met AI-modellen (Gemini/Claude) voor bronvermelde extractie en n8n-workflows.",
      result:
        "Een snelle intake-assistent die documenten direct indexeert en teamleden binnen seconden de juiste antwoorden met bronvermelding geeft."
    }
  },
  {
    slug: "multitenant-afspraak",
    badgeTop: "MULTI-TENANT SAAS",
    badgeBottom: "AFSPRAAK PLATFORM",
    title: "Multi-Tenant Afspraak & Planning Platform",
    client: "Eigen project / SaaS",
    category: "Fullstack Webapplicatie",
    image: "/images/projects/multitenant-afspraak-showcase.png",
    description:
      "Een multi-tenant boekingssysteem waarmee bedrijven hun eigen afsprakenpagina, diensten, beschikbaarheid en klantcommunicatie zelf beheren.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    year: "2026",
    githubUrl: "https://github.com/zharlesdarwin-eng/werkbon-boeking",
    features: [
      "Strikt gescheiden multi-tenant data-architectuur per organisatie",
      "Interactieve kalender en realtime beschikbaarheidsberekening",
      "Eigen boekingspagina en instelbare diensten per tenant",
      "Automatische afspraakbevestigingen en herinneringen"
    ],
    caseStudy: {
      challenge:
        "Op basis van een zelfbedachte use case ontwierp en bouwde ik een multi-tenant afspraken- en offerteplatform om handmatige planning en losse aanvragen voor vakmensen en bedrijven te stroomlijnen.",
      approach:
        "Ontwikkeld met Next.js, React, TypeScript, Tailwind CSS en PostgreSQL, waarbij elke organisatie een eigen afgeschermde werkruimte en publieke boekingslink krijgt.",
      result:
        "Klanten plannen zelfstandig een afspraak met directe richtprijs, terwijl bedrijven alle aanvragen en beschikbaarheid vanuit één dashboard beheren."
    }
  },
  {
    slug: "inkhustlers",
    badgeTop: "TATTOO STUDIO",
    badgeBottom: "INK HUSTLER",
    title: "Ink Hustler Tattoos Utrecht",
    client: "Ink Hustler Tattoos",
    category: "Website & Portfolio Platform",
    image: "/images/projects/inkhustlers-showcase.png",
    description:
      "Een strakke, donkere website en interactief portfolio voor Ink Hustler Tattoos in Utrecht (gevestigd in een voormalige gevangeniscel op het Wolvenplein), met ruim 228 werken verdeeld over tattoos, schilderijen en studio-beelden.",
    technologies: ["React + Vite", "TypeScript", "SCSS", "Responsive Design", "JSON-LD SEO", "Vercel"],
    year: "2026",
    link: "https://inkhustlertattoos.vercel.app/",
    githubUrl: "https://github.com/zharlesdarwin-eng/ink-hustler-showcase",
    features: [
      "Interactieve portfoliopagina met categoriefilters voor 228 werken (Tattoos, Schilderijen, Studio, Gebouw, Drone)",
      "Editorial vormgeving met self-hosted typografie (Barlow Condensed, DM Sans, IBM Plex Mono)",
      "Geoptimaliseerde WebP-aflevering en directe WhatsApp- & contactkoppeling",
      "Uitgebreide lokale SEO met Schema.org JSON-LD (TattooParlor & FAQPage)"
    ],
    caseStudy: {
      challenge:
        "Voor Ink Hustler Tattoos in Utrecht was er een website nodig die de rauwe, artistieke sfeer van de studio in de voormalige gevangenis op het Wolvenplein overbrengt en tegelijkertijd honderden werken overzichtelijk presenteert.",
      approach:
        "Gebouwd als snelle Single-Page Application met React + Vite, custom SCSS-architectuur, self-hosted fonts en geoptimaliseerde WebP-afbeeldingen, ondersteund door lokale SEO-structured data.",
      result:
        "Een snelle, herkenbare online etalage waar bezoekers moeiteloos door 228 werken filteren en direct contact opnemen via WhatsApp of het contactformulier."
    }
  },
  {
    slug: "an-verhuurders",
    badgeTop: "VERHUURDERS",
    badgeBottom: "A&N VASTGOED",
    title: "Verhuurders Platform",
    client: "A&N Vastgoed",
    category: "Webapplicatie & Portaal",
    image: "/images/projects/an-verhuurders-showcase.png",
    description:
      "Een op maat gemaakt portaal voor verhuurders van A&N Vastgoed, waarmee pandeigenaren realtime inzicht hebben in verhuurstatussen, documenten en financiële overzichten.",
    technologies: ["Eigen SCSS libraries", "Vanilla JS", "jQuery", "Leaflet", "Chart.js", "C#", "Umbraco"],
    year: "2023",
    githubUrl: "https://github.com/zharlesdarwin-eng/anvastgoed-clickabledemo",
    features: [
      "Inzage in huurovereenkomsten en status van panden",
      "Upload en digitaal accorderen van documenten",
      "Overzichtelijke dashboards en financieel rendement",
      "Mobiel-geoptimaliseerde interface voor verhuurders onderweg"
    ]
  },
  {
    slug: "an-backoffice",
    badgeTop: "BACKOFFICE",
    badgeBottom: "A&N VASTGOED",
    title: "Vastgoed Backoffice Systeem",
    client: "A&N Vastgoed",
    category: "Management & CRM",
    image: "/images/projects/an-backoffice-showcase.png",
    description:
      "Een geavanceerd intern beheersysteem voor het beheren van vastgoedportefeuilles, huurdersdossiers, automatische facturatie en communicatiestromen.",
    technologies: ["Eigen SCSS libraries", "Vanilla JS", "jQuery", "Chart.js", "Leaflet", "C#", "Umbraco"],
    year: "2023",
    githubUrl: "https://github.com/zharlesdarwin-eng/anvastgoed-clickabledemo",
    features: [
      "Centraal beheer van duizenden vastgoedobjecten",
      "Geautomatiseerde huurfacturatie en betalingsherinneringen",
      "Dossierbeheer en contractgeneratie",
      "Rollen- en rechtensysteem voor medewerkers"
    ]
  },
  {
    slug: "vanbavel",
    badgeTop: "CLICKABLE DEMO",
    badgeBottom: "VAN BAVEL ADVOCATEN",
    title: "Interactive Prototype & Concept",
    client: "Van Bavel Advocaten",
    category: "UI/UX Prototype",
    image: "/images/projects/vanbavel-showcase.png",
    description:
      "Een hoogwaardige interactieve klikbare demo voor een modern advocatenkantoor, ontworpen om de juridische diensten en expertise helder en professioneel te presenteren.",
    technologies: ["Interactive Prototyping", "UI/UX Design", "Figma", "HTML5/SCSS"],
    year: "2022",
    features: [
      "Modern en betrouwbaar typografisch ontwerpsysteem",
      "Interactieve casus- en specialistenselectie",
      "Kennisbank met term-verklaringen en juridische updates",
      "Gestroomlijnd contact- en intakeflow voor cliënten"
    ]
  },
  {
    slug: "jrproductions",
    badgeTop: "CMS WEBSITE",
    badgeBottom: "JR PRODUCTIONS",
    title: "Media Productie Showcase Website",
    client: "JR Productions",
    category: "Content Management Systeem",
    image: "/images/projects/jrproductions-showcase.png",
    description:
      "Een dynamische website met een op maat ingericht CMS voor mediaproductiebedrijf JR Productions, waarin videoprojecten en showreels centraal staan.",
    technologies: ["Wordpress", "Elementor", "Video Integration"],
    year: "2022",
    features: [
      "Geïntegreerde videospelers met vloeiende preview-animaties",
      "Intuïtief CMS voor het snel toevoegen van producties",
      "Filterbare portfolio op categorie (commercial, video, audio)",
      "Snelle laadtijden dankzij moderne mediacompressie"
    ]
  },
  {
    slug: "an-clickabledemo",
    badgeTop: "CLICKABLE DEMO",
    badgeBottom: "A&N VASTGOED",
    title: "Website Demo & Flow Concept",
    client: "A&N Vastgoed",
    category: "Prototype & User Flow",
    image: "/images/projects/ANwebsite-showcase.png",
    description:
      "Klikbaar prototype van de vernieuwde publieke website van A&N Vastgoed, gericht op een soepele zoek- en vindervaring voor woningzoekenden.",
    technologies: ["Eigen SCSS libraries", "Vanilla JS", "jQuery", "Leaflet", "Three.js", "C#", "Umbraco"],
    year: "2022",
    githubUrl: "https://github.com/zharlesdarwin-eng/anvastgoed-clickabledemo",
    features: [
      "Interactieve woningzoekmachine met directe filters",
      "Duidelijke call-to-actions voor bezichtigingsaanvragen",
      "Volledig responsief ontwerp getest voor smartphones en tablets",
      "Heldere transitie-animaties tussen overzicht en detailpagina"
    ]
  },
  {
    slug: "an-infographics",
    badgeTop: "INFOGRAPHICS",
    badgeBottom: "A&N VASTGOED",
    title: "Interactieve SVG & Infographics",
    client: "A&N Vastgoed",
    category: "Vector Graphics & Data Visuals",
    image: "/images/projects/an-svg-showcase.png",
    description:
      "Op maat gemaakte vector illustraties en interactieve infographics om complexe verhuur- en beheerprocessen in één oogopslag inzichtelijk te maken.",
    technologies: ["SVG", "SCSS Animations", "Vector Design", "Responsive Layouts"],
    year: "2022",
    githubUrl: "https://github.com/zharlesdarwin-eng/anvastgoed-clickabledemo",
    features: [
      "Kwalitatief schaalbare illustraties voor alle schermresoluties",
      "Interactieve hover-states met contextuele toelichtingen",
      "Strakke kleurenafstemming op de huisstijl van A&N Vastgoed",
      "Geoptimaliseerde bestandsgroottes voor razendsnelle weergave"
    ]
  },
  {
    slug: "intune",
    badgeTop: "HTML & (S)CSS",
    badgeBottom: "INTUNE BACKOFFICE",
    title: "Component Library & Backoffice UI",
    client: "Intune Backoffice",
    category: "Frontend Architectuur",
    image: "/images/projects/IntuneBO-showcase.png",
    description:
      "Een modulaire HTML en (S)CSS componentenbibliotheek voor de Intune backoffice, met herbruikbare formulieren, datatabellen en statusindicatoren.",
    technologies: ["SCSS / SASS", "Modular SCSS", "jQuery", "HTML5 Semantics", "UI Components"],
    year: "2021",
    features: [
      "Strikte semantische HTML-structuur met hoge toegankelijkheid",
      "Modulaire SCSS-architectuur met duidelijke variabelen en mixins",
      "Consistente interactieve elementen (modals, dropdowns, inputs)",
      "Cross-browser geteste weergave op alle moderne platforms"
    ],
    caseStudy: {
      challenge:
        "Voor Intune Backoffice moest een overzichtelijke en gebruiksvriendelijke frontend architectuur worden gerealiseerd die aansluit op de dagelijkse praktijk.",
      approach:
        "Opgebouwd met SCSS / SASS, JQuery, HTML5 Semantics met focus op component-based development, responsiveness en onderhoudbare code.",
      result:
        "Een schaalbare en intuïtieve oplossing waarmee Intune Backoffice sneller en consistenter kan werken op zowel desktop als mobiel."
    }
  },
  {
    slug: "viaplaza",
    badgeTop: "CLICKABLE DEMO",
    badgeBottom: "VIAPLAZA",
    title: "E-Commerce & Marktplaats Demo",
    client: "Viaplaza",
    category: "Platform Concept",
    image: "/images/projects/viaplaza-showcase.png",
    description:
      "Een klikbare demonstratie van het Viaplaza marktplaatsconcept, met interactieve productfiltering, winkelmandflow en verkopersdashboards.",
    technologies: ["Interactive UI", "SCSS", "JavaScript", "User Journey Design"],
    year: "2021",
    githubUrl: "https://github.com/zharlesdarwin-eng/viaplaza",
    features: [
      "Dynamische productcatalogus met multi-tag filtering",
      "Gestroomlijnde checkout simulatie",
      "Profielpagina's voor aangesloten handelaren",
      "Aantrekkelijk minimalistisch design met sterke focus op producten"
    ],
    caseStudy: {
      challenge:
        "Voor Viaplaza moest een overzichtelijke en gebruiksvriendelijke platform concept worden gerealiseerd die aansluit op de dagelijkse praktijk.",
      approach:
        "Opgebouwd met interactive UI, SCSS, Javascript, user journey design met focus op component-based development, responsiveness en onderhoudbare code.",
      result:
        "Een schaalbare en intuïtieve oplossing waarmee Viaplaza sneller en consistenter kan werken op zowel desktop als mobiel."
    }
  }
];
