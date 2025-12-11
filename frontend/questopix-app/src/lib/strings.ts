/**
 * Centralized strings for the Questopix application
 * All user-facing text should be defined here for easier maintenance
 */

export const STRINGS = {
  app: {
    name: 'Questopix.',
  },

  hero: {
    badge: 'No-code platforma pro GPS hry',
    title: {
      line1: 'Tvoř, hraj a sdílej',
      line2: 'venkovní GPS hry',
    },
    description:
      'S Questonix proměníš jakékoli místo na interaktivní dobrodružství. Bez kódu, bez složitostí. Zcela zdarma.',
    cta: {
      primary: 'Začni tvořit zdarma',
      secondary: 'Prozkoumej hry',
    },
  },

  editor: {
    title: 'Intuitivní editor & mobilní appka',
    subtitle: 'Navrhuj hry na počítači, hraj je v mobilu. Všechno spolu dokonale funguje.',
    features: [
      {
        title: 'Vizuální mapový editor',
        description: 'Přidávej body, kreslí zóny a nastavuj triggery přímo na interaktivní mapě.',
      },
      {
        title: 'Různorodé úkoly',
        description:
          'Fotky, kvízy a GPS triggery. Kreativitě se meze nekladou.',
      },
      {
        title: 'Test v prohlížeči',
        description: 'Vyzkoušej svou hru ještě před publikací. Uvidíš přesně, jak bude u hráčů vypadat.',
      },
    ],
  },

  howItWorks: {
    title: 'Jak to funguje',
    subtitle: 'Vytvoř vlastní GPS hru ve třech jednoduchých krocích',
    cta: 'Zjistit víc o editoru',
    steps: [
      {
        label: 'KROK 1',
        title: 'Navrhni hru',
        description:
          'Přidej body na mapu, vytvoř úkoly, nastav pravidla. Všechno pomocí intuitivního drag‑and‑drop editoru.',
        tags: ['Mapa', 'Úkoly', 'Logika'],
      },
      {
        label: 'KROK 2',
        title: 'Sdílej s hráči',
        description:
          'Publikuj na marketplace, pozvi kamarády nebo třídu. Hra je přístupná pro všechny.',
        tags: ['Marketplace', 'QR kód', 'Link'],
      },
      {
        label: 'KROK 3',
        title: 'Hraj venku',
        description:
          'Odemkni místa pomocí GPS a řeš hádanky. Venku je to mnohem zábavnější!',
        tags: ['GPS', 'Foto', 'Kvízy'],
      },
    ],
  },

  games: {
    title: 'Objevuj hry z celého světa',
    subtitle: 'Komunitou vytvořené hry s hodnocením a recenzemi',
    cta: 'Prohlédnout všechny hry',
    mockGames: [
      {
        title: 'Pražské legendy',
        subtitle:
          'Prozkoumejte uličky Starého Města, odhalte dávné pražské pověsti a řešte hádanky inspirované skutečnými legendami o alchymistech, golemovi a tajemných místech Prahy.',
        durationMinutes: 75,
        mentalDifficulty: 3,
      },
      {
        title: 'Šumavský poklad',
        subtitle:
          'Vydejte se do hlubin šumavských lesů, sledujte stopy pašeráků, luštěte šifry v terénu a postupně skládejte indicie vedoucí k dávno ztracenému pokladu ukrytému v divoké přírodě.',
        durationMinutes: 60,
        mentalDifficulty: 5,

      },
      {
        title: 'Věda v parku',
        subtitle:
          'Interaktivní naučná hra v parku, kde pomocí jednoduchých pokusů a logických úloh objevujete fyzikální zákony, principy přírody a technologie zábavnou formou přímo venku.',
        durationMinutes: 45,
        mentalDifficulty: 7,

      },
    ],
  },

  forWhom: {
    title: 'Pro koho je Questopix',
    subtitle: 'Ideální nástroj pro učitele, průvodce i event organizátory',
    audiences: [
      {
        title: 'Učitele a školy',
        description:
          'Vytvářejte venkovní vzdělávací hry, které propojí teorii s praxí. Gamifikujte výuku a motivujte žáky k pohybu.',
        items: ['Zeměpis a historie', 'Přírodovědné vycházky', 'Týmové projekty'],
      },
      {
        title: 'Cestovní kanceláře',
        description:
          'Nabídněte turistům interaktivní prohlídky měst. Vytvořte unikátní zážitek, který si budou pamatovat.',
        items: ['Městské turistické okruhy', 'Příběhy z historie', 'Přírodní parky'],
      },
      {
        title: 'Event organizátoři',
        description:
          'Gamifikujte firemní akce, team buildingové aktivity nebo rodinné oslavy. Zábava je zaručená!',
        items: ['Firemní team building', 'Oslavy a párty', 'Sportovní soutěže'],
      },
    ],
  },

  cta: {
    title: 'Začni tvořit svůj svět her už dnes',
    subtitle: 'Připoj se a vytvoř první hru během pár minut.',
    buttons: {
      primary: 'Vytvoř hru zdarma',
      secondary: 'Připoj se ke komunitě',
    },
  },

  footer: {
    description: 'No-code platforma pro tvorbu venkovních GPS her.',
    columns: {
      product: {
        title: 'Produkt',
        links: ['Marketplace', 'Editor her', 'Mobilní appka'],
      },
      about: {
        title: 'O projektu',
        links: ['Přihlášení', 'Registrace', 'O nás'],
      },
    },
    copyright: '© 2025 Questonix – projekt realizovaný v rámci bakalářské práce a PM2',
  },
} as const
