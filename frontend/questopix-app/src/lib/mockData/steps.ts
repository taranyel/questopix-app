import { Edit, Share2, MapPin, type LucideIcon } from 'lucide-react'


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
    step: 'KROK 1',
    title: 'Navrhni hru',
    description:
      'Přidej body na mapu, vytvoř úkoly, nastav pravidla. Všechno pomocí intuitivního drag- and-drop editoru.',
    tags: ['Mapa', 'Úkoly', 'Logika'],
  },
  {
    icon: Share2,
    step: 'KROK 2',
    title: 'Sdílej s hráči',
    description:
      'Publikuj na marketplace, pozvi kamarády nebo třídu. Tvoje hra bude přístupná všem.',
    tags: ['Marketplace', 'QR kód', 'Link'],
  },
  {
    icon: MapPin,
    step: 'KROK 3',
    title: 'Hraj venku',
    description:
      'Odemkni místa pomocí GPS, skenuj QR kódy, řeš hádanky. Venku je to mnohem zábavnější!',
    tags: ['GPS', 'Foto', 'Kvízy'],
  },
]
