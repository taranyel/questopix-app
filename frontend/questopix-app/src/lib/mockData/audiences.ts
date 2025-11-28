import { GraduationCap, Plane, Users, type LucideIcon } from 'lucide-react'

export type MockAudience = {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
};

export const mockAudiences: MockAudience[] = [
  {
    icon: GraduationCap,
    title: 'Učitele a školy',
    description:
      'Vytvářejte venkovní vzdělávací hry, které propojí teorii s praxí. Gamifikujte výuku a motivujte žáky k pohybu.',
    items: [
      'Zeměpis a historie na místě samém',
      'Přírodovědné vycházky',
      'Týmové projekty',
    ],
  },
  {
    icon: Plane,
    title: 'Cestovní kanceláře',
    description:
      'Nabídněte turistům interaktivní prohlídky měst. Vytvořte unikátní zážitek, který si budou pamatovat.',
    items: ['Městské turistické okruhy', 'Historické stopy', 'Přírodní parky'],
  },
  {
    icon: Users,
    title: 'Event organizátoři',
    description:
      'Gamifikujte firemní akce, team buildingové aktivity nebo rodinné oslavy. Zábava zaručena!',
    items: ['Firemní team building', 'Oslavy a párty', 'Sportovní soutěže'],
  },
]
