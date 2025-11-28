import { Map, CheckSquare, GitBranch, Eye, type LucideIcon } from 'lucide-react'

export type MockFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const mockFeatures: MockFeature[] = [
  {
    icon: Map,
    title: 'Vizuální mapový editor',
    description:
      'Přidávej body, kreslí zóny a nastavuj triggery přímo na interaktivní mapě.',
  },
  {
    icon: CheckSquare,
    title: 'Různorodé úkoly',
    description:
      'Textové odpovědi, fotky, kvízy, QR kódy nebo GPS triggery. Kreativitě se meze nekladou.',
  },
  {
    icon: GitBranch,
    title: 'Logika a podmínky',
    description:
      'Vytvoř větvený příběh s podmínkami, akcemi a dynamickým odemykáním úkolů.',
  },
  {
    icon: Eye,
    title: 'Test v prohlížeči',
    description:
      'Vyzkoušej svou hru ještě před publikací. Uvidíš přesně, jak bude vypadat hráčům.',
  },
]
