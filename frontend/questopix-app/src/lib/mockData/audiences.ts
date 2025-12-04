import { GraduationCap, Plane, Users, type LucideIcon } from 'lucide-react'
import { STRINGS } from 'src/lib/strings'

export type MockAudience = {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
};

export const mockAudiences: MockAudience[] = [
  {
    icon: GraduationCap,
    title: STRINGS.forWhom.audiences[0].title,
    description: STRINGS.forWhom.audiences[0].description,
    items: [...STRINGS.forWhom.audiences[0].items],
  },
  {
    icon: Plane,
    title: STRINGS.forWhom.audiences[1].title,
    description: STRINGS.forWhom.audiences[1].description,
    items: [...STRINGS.forWhom.audiences[1].items],
  },
  {
    icon: Users,
    title: STRINGS.forWhom.audiences[2].title,
    description: STRINGS.forWhom.audiences[2].description,
    items: [...STRINGS.forWhom.audiences[2].items],
  },
]
