import { Edit, Share2, MapPin, type LucideIcon } from 'lucide-react'
import { STRINGS } from 'src/lib/strings'

export type MockStep = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
  tags: string[];
};

export const mockSteps: MockStep[] = [
  {
    icon: Edit,
    step: STRINGS.howItWorks.steps[0].label,
    title: STRINGS.howItWorks.steps[0].title,
    description: STRINGS.howItWorks.steps[0].description,
    tags: [...STRINGS.howItWorks.steps[0].tags],
  },
  {
    icon: Share2,
    step: STRINGS.howItWorks.steps[1].label,
    title: STRINGS.howItWorks.steps[1].title,
    description: STRINGS.howItWorks.steps[1].description,
    tags: [...STRINGS.howItWorks.steps[1].tags],
  },
  {
    icon: MapPin,
    step: STRINGS.howItWorks.steps[2].label,
    title: STRINGS.howItWorks.steps[2].title,
    description: STRINGS.howItWorks.steps[2].description,
    tags: [...STRINGS.howItWorks.steps[2].tags],
  },
]
