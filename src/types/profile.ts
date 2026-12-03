export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  type: "ervaring" | "opleiding";
  tags?: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  percentage: number;
  class: string;
}

export interface HighlightItem {
  value: string;
  label: string;
}
