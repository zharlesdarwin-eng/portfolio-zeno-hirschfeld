import React from "react";
import Image from "next/image";

interface ProjectDetailImageProps {
  /** Bronlocatie van de projectafbeelding */
  image: string;
  /** Titeltag voor accessibility en SEO */
  title: string;
  /** Bovenste Didone-badge tekst */
  badgeTop: string;
  /** Onderste Didone-badge tekst */
  badgeBottom: string;
}

export default function ProjectDetailImage({
  image,
  title,
  badgeTop,
  badgeBottom,
}: ProjectDetailImageProps) {
  return (
    <div className="relative w-full aspect-[375/511] bg-slate-100 dark:bg-slate-800 overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 340px"
        className="object-cover"
        priority
      />
      <div className="sr-only">
        {badgeTop} — {badgeBottom}
      </div>
    </div>
  );
}
