import { Map, CheckSquare, Eye, type LucideIcon } from 'lucide-react'
import { STRINGS } from 'src/lib/strings'

export type MockFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const mockFeatures: MockFeature[] = [
  {
    icon: Map,
    title: STRINGS.editor.features[0].title,
    description: STRINGS.editor.features[0].description,
  },
  {
    icon: CheckSquare,
    title: STRINGS.editor.features[1].title,
    description: STRINGS.editor.features[1].description,
  },
  {
    icon: Eye,
    title: STRINGS.editor.features[2].title,
    description: STRINGS.editor.features[2].description,
  },
]
